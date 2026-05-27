/**
 * AI Runtime - 统一入口
 * 
 * 这是企业级的 AI Runtime 抽象层！
 * 
 * 架构：
 * UI
 *  ↓
 * AI Runtime
 *  ↓
 * Provider Registry
 *  ↓
 * Ollama / Gemini / OpenAI (未来)
 * 
 * 特点：
 * - Provider-agnostic（提供商无关）
 * - 自动 fallback
 * - 可扩展架构
 */

// 类型
export * from './types';

// Providers
export * from './providers/ollama-provider';
export * from './providers/gemini-provider';

// Registry
export * from './provider-registry';

// Runtime
export * from './ai-runtime';

// 快捷导入
import { aiRuntime, chat, generate, generateStream } from './ai-runtime';
import { defaultRegistry } from './provider-registry';
import { OllamaProvider } from './providers/ollama-provider';
import { GeminiProvider } from './providers/gemini-provider';

export {
  aiRuntime,
  chat,
  generate,
  generateStream,
  defaultRegistry,
  OllamaProvider,
  GeminiProvider
};
