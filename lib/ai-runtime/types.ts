/**
 * AI Runtime 抽象层 - 核心类型定义
 * 
 * 设计原则：Provider-agnostic（提供商无关）
 */

export type MessageRole = 'user' | 'assistant' | 'system' | 'tool';

export interface ChatMessage {
  role: MessageRole;
  content: string;
  timestamp?: Date;
  name?: string;
}

export interface ToolCall {
  id: string;
  name: string;
  args: Record<string, any>;
}

export interface ToolResult {
  id: string;
  name: string;
  result: any;
}

export interface GenerateOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
  stream?: boolean;
  tools?: any[];
}

export interface GenerateResponse {
  text: string;
  toolCalls?: ToolCall[];
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  raw?: any;
}

export interface StreamChunk {
  text: string;
  done: boolean;
}

/**
 * AI Provider 接口
 * 所有 Provider 必须实现这个接口
 */
export interface AIProvider {
  readonly id: string;
  readonly name: string;
  readonly available: boolean;

  generate(
    messages: ChatMessage[],
    options?: GenerateOptions
  ): Promise<GenerateResponse>;

  generateStream?(
    messages: ChatMessage[],
    options?: GenerateOptions
  ): AsyncGenerator<StreamChunk>;

  checkConnection?(): Promise<boolean>;
}

/**
 * Provider 配置
 */
export interface ProviderConfig {
  enabled: boolean;
  priority: number;
  [key: string]: any;
}

/**
 * AI Runtime 配置
 */
export interface AIRuntimeConfig {
  defaultProvider: string;
  fallbackProviders: string[];
  providers: Record<string, ProviderConfig>;
}
