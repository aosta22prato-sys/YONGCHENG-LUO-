/**
 * Provider Registry - 提供商注册表
 * 
 * 设计：
 * - 不写死 if/else
 * - 可动态注册
 * - 支持优先级和 fallback
 */

import { AIProvider, ProviderConfig, AIRuntimeConfig } from './types';
import { OllamaProvider } from './providers/ollama-provider';
import { GeminiProvider } from './providers/gemini-provider';

export class ProviderRegistry {
  private providers: Map<string, AIProvider> = new Map();
  private config: AIRuntimeConfig;

  constructor(config?: Partial<AIRuntimeConfig>) {
    this.config = {
      defaultProvider: 'gemini',
      fallbackProviders: ['ollama'],
      providers: {
        gemini: { enabled: true, priority: 1 },
        ollama: { enabled: true, priority: 2 }
      },
      ...config
    };
  }

  register(provider: AIProvider) {
    this.providers.set(provider.id, provider);
  }

  get(id: string): AIProvider | undefined {
    return this.providers.get(id);
  }

  getAll(): AIProvider[] {
    return Array.from(this.providers.values());
  }

  getAvailable(): AIProvider[] {
    return this.getAll().filter(p => p.available);
  }

  getByPriority(): AIProvider[] {
    const available = this.getAvailable();
    return available.sort((a, b) => {
      const configA = this.config.providers[a.id];
      const configB = this.config.providers[b.id];
      return (configA?.priority || 999) - (configB?.priority || 999);
    });
  }

  getDefault(): AIProvider | undefined {
    const defaultProvider = this.get(this.config.defaultProvider);
    if (defaultProvider?.available) {
      return defaultProvider;
    }
    
    // Fallback chain
    for (const fallbackId of this.config.fallbackProviders) {
      const provider = this.get(fallbackId);
      if (provider?.available) {
        return provider;
      }
    }
    
    return undefined;
  }

  setDefault(id: string) {
    this.config.defaultProvider = id;
  }

  updateConfig(id: string, config: Partial<ProviderConfig>) {
    if (this.config.providers[id]) {
      this.config.providers[id] = { ...this.config.providers[id], ...config };
    }
  }
}

// 默认初始化
export function createDefaultRegistry(): ProviderRegistry {
  const registry = new ProviderRegistry();
  
  registry.register(new GeminiProvider());
  registry.register(new OllamaProvider());
  
  return registry;
}

export const defaultRegistry = createDefaultRegistry();
