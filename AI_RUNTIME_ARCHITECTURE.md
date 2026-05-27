# 🎯 AI Runtime 企业级架构

## 架构设计（2026 最佳实践）

---

## 一、架构图

```
┌─────────────────────────────────────────────────────────────┐
│                         UI Layer                              │
│  (React / Next.js / Vite)                                    │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     AI Runtime Layer                          │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  aiRuntime.chat() / generate() / generateStream()    │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  Provider Registry Layer                      │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐                  │
│  │ Gemini  │  │ Ollama  │  │OpenAI   │ (Future)         │
│  │Provider │  │Provider │  │Provider │                  │
│  └─────────┘  └─────────┘  └─────────┘                  │
│         │           │           │                             │
│         └───────────┴───────────┘                             │
│                    Priority + Fallback                          │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│  Cloud        │    │  Local        │    │  Future       │
│  (Gemini)     │    │  (Ollama)     │    │  (OpenAI)     │
└───────────────┘    └───────────────┘    └───────────────┘
```

---

## 二、核心设计原则

### ✅ Provider-Agnostic（提供商无关）
不要：
```typescript
if (useLlama) {
  callOllama();
} else {
  callGemini();
}
```

应该：
```typescript
import { chat } from '@/lib/ai-runtime';

const response = await chat('你好');
```

---

## 三、快速开始

### 1. 最简单的用法

```typescript
import { chat } from '@/lib/ai-runtime';

const response = await chat('生成电商分析报告');
console.log(response);
```

### 2. 完整对话

```typescript
import { generate } from '@/lib/ai-runtime';
import type { ChatMessage } from '@/lib/ai-runtime';

const messages: ChatMessage[] = [
  { role: 'system', content: '你是一个电商专家' },
  { role: 'user', content: '分析一下上个月的销售数据' }
];

const response = await generate(messages);
console.log(response.text);
```

### 3. 流式响应

```typescript
import { generateStream } from '@/lib/ai-runtime';

for await (const chunk of generateStream(messages)) {
  process.stdout.write(chunk.text);
  if (chunk.done) break;
}
```

### 4. 指定 Provider

```typescript
import { generate } from '@/lib/ai-runtime';

// 强制用 Ollama
await generate(messages, { providerId: 'ollama' });

// 强制用 Gemini
await generate(messages, { providerId: 'gemini' });
```

---

## 四、文件结构

```
lib/ai-runtime/
├── index.ts                    # 统一入口
├── types.ts                    # 核心类型定义
├── ai-runtime.ts               # AI Runtime 核心
├── provider-registry.ts         # Provider 注册表
└── providers/
    ├── ollama-provider.ts       # Ollama Provider
    └── gemini-provider.ts      # Gemini Provider
```

---

## 五、环境变量配置

```env
# Gemini（云端）
GEMINI_API_KEY=your-key

# Ollama（本地）
USE_LOCAL_LLAMA=false
LOCAL_LLAMA_URL=http://localhost:11434
LOCAL_LLAMA_MODEL=llama3.1
```

---

## 六、本地 Llama 快速启动（Ollama）

```bash
# 1. 安装 Ollama
curl -fsSL https://ollama.com/install.sh | sh

# 2. 拉取模型
ollama pull llama3.1

# 3. 验证
curl http://localhost:11434/api/tags

# 4. 配置环境变量
USE_LOCAL_LLAMA=true
```

---

## 七、高级功能

### 1. 自动 Fallback Chain

```
本地 Llama 
  ↓ (失败)
Gemini 
  ↓ (失败)
OpenAI (未来)
```

### 2. Provider 优先级

在 `ProviderRegistry` 中配置：
```typescript
{
  providers: {
    gemini: { enabled: true, priority: 1 },
    ollama: { enabled: true, priority: 2 }
  }
}
```

### 3. 自定义 Provider

```typescript
import { AIProvider } from '@/lib/ai-runtime';

class MyProvider implements AIProvider {
  readonly id = 'my-provider';
  readonly name = 'My Provider';
  
  get available() { return true; }
  
  async generate(messages, options) {
    return { text: 'Hello' };
  }
}

// 注册
registry.register(new MyProvider());
```

---

## 八、推荐分工

| 模型 | 负责任务 |
|------|---------|
| **本地 Llama** | UI reasoning、simple chat、customer insights、persona analysis、draft generation |
| **云端 Gemini** | complex reasoning、large context、deep planning、tool orchestration |

---

## 九、这才是真正的 AI Native SaaS

- ✅ Provider 无关
- ✅ 自动 Fallback
- ✅ 可扩展架构
- ✅ 本地 + 云端混合
- ✅ 未来随时加新 Provider

---

**位置：`lib/ai-runtime/`** 🚀
