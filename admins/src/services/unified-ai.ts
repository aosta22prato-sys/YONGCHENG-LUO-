/**
 * 统一 AI 后端 - 支持 Gemini 和本地 Llama
 * 
 * 架构设计：
 * - 使用 USE_LOCAL_LLAMA 环境变量切换后端
 * - 本地 Llama 通过 Ollama (http://localhost:11434) 通信
 * - 兼容 OpenAI API 格式
 */

export type AIBackend = 'gemini' | 'llama' | 'openai';

export interface AIConfig {
  backend: AIBackend;
  geminiApiKey?: string;
  llamaUrl?: string;
  llamaModel?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: Date;
}

export interface StreamChunk {
  text: string;
  done: boolean;
}

export interface AIResponse {
  text: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

// 默认配置
const DEFAULT_CONFIG: AIConfig = {
  backend: (process.env.USE_LOCAL_LLAMA === 'true' ? 'llama' : 'gemini'),
  geminiApiKey: process.env.GEMINI_API_KEY,
  llamaUrl: process.env.LOCAL_LLAMA_URL || 'http://localhost:11434',
  llamaModel: process.env.LOCAL_LLAMA_MODEL || 'llama3.1'
};

let config: AIConfig = { ...DEFAULT_CONFIG };

export function setAIConfig(newConfig: Partial<AIConfig>) {
  config = { ...config, ...newConfig };
}

export function getAIConfig(): AIConfig {
  return { ...config };
}

// ==================== Gemini 后端 ====================

async function callGemini(messages: ChatMessage[]): Promise<AIResponse> {
  if (!config.geminiApiKey) {
    throw new Error('GEMINI_API_KEY not configured');
  }

  const { GoogleGenAI } = await import('@google/genai');
  const ai = new GoogleGenAI({ apiKey: config.geminiApiKey });

  const result = await ai.models.generateContent({
    model: 'gemini-2.5-flash-latest',
    contents: messages.map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    }))
  });

  return {
    text: result.text || '',
    usage: {
      promptTokens: result.usageMetadata?.promptTokenCount || 0,
      completionTokens: result.usageMetadata?.candidatesTokenCount || 0,
      totalTokens: result.usageMetadata?.totalTokenCount || 0
    }
  };
}

async function* streamGemini(messages: ChatMessage[]): AsyncGenerator<StreamChunk> {
  if (!config.geminiApiKey) {
    throw new Error('GEMINI_API_KEY not configured');
  }

  const { GoogleGenAI } = await import('@google/genai');
  const ai = new GoogleGenAI({ apiKey: config.geminiApiKey });

  const result = ai.models.generateContentStream({
    model: 'gemini-2.5-flash-latest',
    contents: messages.map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    }))
  });

  for await (const chunk of result) {
    yield {
      text: chunk.text || '',
      done: false
    };
  }

  yield { text: '', done: true };
}

// ==================== 本地 Llama 后端 (Ollama) ====================

async function callLlama(messages: ChatMessage[]): Promise<AIResponse> {
  if (!config.llamaUrl) {
    throw new Error('LOCAL_LLAMA_URL not configured');
  }

  const response = await fetch(`${config.llamaUrl}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: config.llamaModel,
      messages: messages,
      stream: false
    })
  });

  if (!response.ok) {
    throw new Error(`Llama API error: ${response.status}`);
  }

  const data = await response.json();
  return {
    text: data.message?.content || ''
  };
}

async function* streamLlama(messages: ChatMessage[]): AsyncGenerator<StreamChunk> {
  if (!config.llamaUrl) {
    throw new Error('LOCAL_LLAMA_URL not configured');
  }

  const response = await fetch(`${config.llamaUrl}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: config.llamaModel,
      messages: messages,
      stream: true
    })
  });

  if (!response.ok) {
    throw new Error(`Llama API error: ${response.status}`);
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error('No response body');
  }

  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      if (line.trim()) {
        try {
          const data = JSON.parse(line);
          if (data.message?.content) {
            yield {
              text: data.message.content,
              done: false
            };
          }
          if (data.done) {
            yield { text: '', done: true };
            return;
          }
        } catch {
          // 忽略解析错误
        }
      }
    }
  }

  yield { text: '', done: true };
}

// ==================== 统一 API ====================

export async function chat(messages: ChatMessage[]): Promise<AIResponse> {
  switch (config.backend) {
    case 'gemini':
      return await callGemini(messages);
    case 'llama':
      return await callLlama(messages);
    default:
      throw new Error(`Unknown AI backend: ${config.backend}`);
  }
}

export async function* chatStream(messages: ChatMessage[]): AsyncGenerator<StreamChunk> {
  switch (config.backend) {
    case 'gemini':
      yield* streamGemini(messages);
      break;
    case 'llama':
      yield* streamLlama(messages);
      break;
    default:
      throw new Error(`Unknown AI backend: ${config.backend}`);
  }
}

// ==================== 工具函数 ====================

export function isLlamaAvailable(): boolean {
  return config.backend === 'llama';
}

export function isGeminiAvailable(): boolean {
  return config.backend === 'gemini' && !!config.geminiApiKey;
}

export async function checkLlamaConnection(): Promise<boolean> {
  if (config.backend !== 'llama') return false;
  try {
    const response = await fetch(`${config.llamaUrl}/api/tags`, {
      method: 'GET'
    });
    return response.ok;
  } catch {
    return false;
  }
}

export { DEFAULT_CONFIG };
