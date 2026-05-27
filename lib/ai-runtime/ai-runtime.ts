/**
 * AI Runtime - 核心运行时
 * 
 * 负责：
 * - Provider 选择和 fallback
 * - 消息处理
 * - 流式响应
 */

import { 
  AIProvider, 
  ChatMessage, 
  GenerateOptions, 
  GenerateResponse, 
  StreamChunk 
} from './types';
import { ProviderRegistry, defaultRegistry } from './provider-registry';

export class AIRuntime {
  private registry: ProviderRegistry;

  constructor(registry?: ProviderRegistry) {
    this.registry = registry || defaultRegistry;
  }

  getRegistry(): ProviderRegistry {
    return this.registry;
  }

  /**
   * 生成响应（自动 fallback）
   */
  async generate(
    messages: ChatMessage[],
    options?: GenerateOptions & { providerId?: string }
  ): Promise<GenerateResponse> {
    const providers = this.getProviderList(options?.providerId);
    
    let lastError: Error | null = null;
    
    for (const provider of providers) {
      try {
        console.log(`[AIRuntime] Using provider: ${provider.name}`);
        return await provider.generate(messages, options);
      } catch (error) {
        console.warn(`[AIRuntime] Provider ${provider.name} failed:`, error);
        lastError = error instanceof Error ? error : new Error(String(error));
      }
    }
    
    throw lastError || new Error('No available AI providers');
  }

  /**
   * 流式生成（自动 fallback）
   */
  async *generateStream(
    messages: ChatMessage[],
    options?: GenerateOptions & { providerId?: string }
  ): AsyncGenerator<StreamChunk> {
    const providers = this.getProviderList(options?.providerId);
    
    for (const provider of providers) {
      try {
        console.log(`[AIRuntime] Using provider (stream): ${provider.name}`);
        
        if (provider.generateStream) {
          yield* provider.generateStream(messages, options);
          return;
        } else {
          const response = await provider.generate(messages, options);
          yield { text: response.text, done: true };
          return;
        }
      } catch (error) {
        console.warn(`[AIRuntime] Provider ${provider.name} stream failed:`, error);
        // 继续尝试下一个 provider
      }
    }
    
    throw new Error('No available AI providers for streaming');
  }

  /**
   * 快捷方法：单条消息
   */
  async chat(
    prompt: string,
    options?: GenerateOptions & { providerId?: string }
  ): Promise<string> {
    const response = await this.generate(
      [{ role: 'user', content: prompt }],
      options
    );
    return response.text;
  }

  /**
   * 获取 Provider 列表
   */
  private getProviderList(preferredId?: string): AIProvider[] {
    if (preferredId) {
      const preferred = this.registry.get(preferredId);
      if (preferred?.available) {
        return [preferred, ...this.registry.getByPriority().filter(p => p.id !== preferredId)];
      }
    }
    
    return this.registry.getByPriority();
  }

  /**
   * 检查所有 Provider 状态
   */
  async checkAllConnections(): Promise<Record<string, boolean>> {
    const results: Record<string, boolean> = {};
    
    for (const provider of this.registry.getAll()) {
      if (provider.checkConnection) {
        results[provider.id] = await provider.checkConnection();
      } else {
        results[provider.id] = provider.available;
      }
    }
    
    return results;
  }
}

// 默认实例
export const aiRuntime = new AIRuntime();

// 快捷导出
export async function chat(prompt: string, options?: any) {
  return aiRuntime.chat(prompt, options);
}

export async function generate(messages: ChatMessage[], options?: any) {
  return aiRuntime.generate(messages, options);
}

export async function* generateStream(messages: ChatMessage[], options?: any) {
  yield* aiRuntime.generateStream(messages, options);
}
