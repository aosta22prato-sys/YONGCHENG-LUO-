/**
 * Gemini Provider - 云端模型
 */

import { 
  AIProvider, 
  ChatMessage, 
  GenerateOptions, 
  GenerateResponse, 
  StreamChunk 
} from '../types';

export interface GeminiConfig {
  apiKey: string;
  model: string;
}

const DEFAULT_CONFIG: GeminiConfig = {
  apiKey: process.env.GEMINI_API_KEY || '',
  model: 'gemini-2.5-flash-latest'
};

export class GeminiProvider implements AIProvider {
  readonly id = 'gemini';
  readonly name = 'Gemini';
  
  private config: GeminiConfig;

  constructor(config?: Partial<GeminiConfig>) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  get available(): boolean {
    return !!this.config.apiKey;
  }

  async checkConnection(): Promise<boolean> {
    return !!this.config.apiKey;
  }

  async generate(
    messages: ChatMessage[],
    options?: GenerateOptions
  ): Promise<GenerateResponse> {
    if (!this.config.apiKey) {
      throw new Error('GEMINI_API_KEY not configured');
    }

    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: this.config.apiKey });

    const model = options?.model || this.config.model;
    
    const result = await ai.models.generateContent({
      model,
      contents: messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      })),
      config: {
        temperature: options?.temperature,
        maxOutputTokens: options?.maxTokens
      }
    });

    return {
      text: result.text || '',
      usage: {
        promptTokens: result.usageMetadata?.promptTokenCount || 0,
        completionTokens: result.usageMetadata?.candidatesTokenCount || 0,
        totalTokens: result.usageMetadata?.totalTokenCount || 0
      },
      raw: result
    };
  }

  async *generateStream?(
    messages: ChatMessage[],
    options?: GenerateOptions
  ): AsyncGenerator<StreamChunk> {
    if (!this.config.apiKey) {
      throw new Error('GEMINI_API_KEY not configured');
    }

    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: this.config.apiKey });

    const model = options?.model || this.config.model;

    const result = ai.models.generateContentStream({
      model,
      contents: messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      })),
      config: {
        temperature: options?.temperature,
        maxOutputTokens: options?.maxTokens
      }
    });

    for await (const chunk of result) {
      yield {
        text: chunk.text || '',
        done: false
      };
    }

    yield { text: '', done: true };
  }
}
