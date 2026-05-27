/**
 * Ollama Provider - 本地模型
 */

import { 
  AIProvider, 
  ChatMessage, 
  GenerateOptions, 
  GenerateResponse, 
  StreamChunk 
} from '../types';

export interface OllamaConfig {
  baseUrl: string;
  model: string;
}

const DEFAULT_CONFIG: OllamaConfig = {
  baseUrl: process.env.LOCAL_LLAMA_URL || 'http://localhost:11434',
  model: process.env.LOCAL_LLAMA_MODEL || 'llama3.1'
};

export class OllamaProvider implements AIProvider {
  readonly id = 'ollama';
  readonly name = 'Ollama';
  
  private config: OllamaConfig;
  private _available: boolean = false;

  constructor(config?: Partial<OllamaConfig>) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  get available(): boolean {
    return this._available;
  }

  async checkConnection(): Promise<boolean> {
    try {
      const response = await fetch(`${this.config.baseUrl}/api/tags`);
      this._available = response.ok;
      return this._available;
    } catch {
      this._available = false;
      return false;
    }
  }

  async generate(
    messages: ChatMessage[],
    options?: GenerateOptions
  ): Promise<GenerateResponse> {
    const model = options?.model || this.config.model;
    
    const response = await fetch(`${this.config.baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages: messages.map(m => ({
          role: m.role === 'tool' ? 'user' : m.role,
          content: m.content
        })),
        stream: false,
        options: {
          temperature: options?.temperature,
          num_predict: options?.maxTokens
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.status}`);
    }

    const data = await response.json();
    
    return {
      text: data.message?.content || '',
      raw: data
    };
  }

  async *generateStream?(
    messages: ChatMessage[],
    options?: GenerateOptions
  ): AsyncGenerator<StreamChunk> {
    const model = options?.model || this.config.model;

    const response = await fetch(`${this.config.baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages: messages.map(m => ({
          role: m.role === 'tool' ? 'user' : m.role,
          content: m.content
        })),
        stream: true,
        options: {
          temperature: options?.temperature,
          num_predict: options?.maxTokens
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.status}`);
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
}
