# 🦙 本地 Llama 集成完整指南

## 支持的本地 Llama 方案：Ollama、llama.cpp、LocalAI

---

## 🚀 方案一：Ollama（最简单推荐）

### 1. 安装 Ollama

**Linux / macOS:**
```bash
curl -fsSL https://ollama.com/install.sh | sh
```

**Windows:**
下载：https://ollama.com/download

### 2. 拉取模型

```bash
# Llama 3.1 (推荐)
ollama pull llama3.1

# 或者 Llama 3
ollama pull llama3

# 或者更小的模型
ollama pull qwen2.5:0.5b
```

### 3. 配置项目

**编辑环境变量**

```bash
cd /www/wwwroot/adminc
```

**admins/.env.local:
```env
GEMINI_API_KEY=AIzaSyBsX5NKPt3lRU-ItxNqT9yoGMPikvjJnTY

# 启用本地 Llama
USE_LOCAL_LLAMA=true
LOCAL_LLAMA_URL=http://localhost:11434
LOCAL_LLAMA_MODEL=llama3.1
```

### 4. 验证安装

```bash
# 检查 Ollama 是否运行
curl http://localhost:11434/api/tags

# 应该返回可用模型列表
```

### 5. 启动项目

```bash
# 终端1: 总控后台
cd /www/wwwroot/adminc
npm run dev

# 终端2: 商户后台
cd /www/wwwroot/adminc/admins
npm run dev
```

---

## 📦 方案二：llama.cpp（高性能，无依赖）

### 1. 克隆并编译

```bash
cd ~
git clone https://github.com/ggerganov/llama.cpp
cd llama.cpp
make
```

### 2. 下载模型

从 Hugging Face 下载：
- Llama 3.1: https://huggingface.co/meta-llama

或者用 GGUF 版本：
- https://huggingface.co/TheBloke/Llama-3.1-8B-Instruct-GGUF

### 3. 启动服务

```bash
# 启动 llama.cpp server
./server -m ./models/llama-3.1-8b-instruct.gguf -c 8192 --host 0.0.0.0 --port 8080
```

### 4. 配置项目

```env
USE_LOCAL_LLAMA=true
LOCAL_LLAMA_URL=http://localhost:8080
LOCAL_LLAMA_MODEL=llama3.1
```

---

## 🔄 方案三：LocalAI（OpenAI API 兼容）

### 1. 安装 LocalAI

```bash
# Docker（推荐）
docker run -p 8080:8080 localai/localai:latest
```

或参考：https://localai.io/basics/getting_started/

### 2. 配置项目

```env
USE_LOCAL_LLAMA=true
LOCAL_LLAMA_URL=http://localhost:8080
LOCAL_LLAMA_MODEL=gpt4all-j
```

---

## 🎨 统一 AI 后端使用

### 代码示例

```typescript
import { 
  chat, 
  chatStream, 
  setAIConfig, 
  getAIConfig,
  checkLlamaConnection 
} from './services/unified-ai';

// 切换后端
setAIConfig({ backend: 'llama' });
setAIConfig({ backend: 'gemini' });

// 检查连接
const isLlamaOk = await checkLlamaConnection();

// 普通对话
const response = await chat([
  { role: 'user', content: '你好' }
]);
console.log(response.text);

// 流式对话
for await (const chunk of chatStream([
  { role: 'user', content: '你好' }
])) {
  process.stdout.write(chunk.text);
}
```

---

## 📊 方案对比

| 方案 | 易用性 | 性能 | 安装复杂度 | 推荐度 |
|------|--------|------|-----------|--------|
| **Ollama** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | 低 | ⭐⭐⭐⭐⭐ |
| **llama.cpp** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 中 | ⭐⭐⭐⭐ |
| **LocalAI** | ⭐⭐⭐⭐ | ⭐⭐⭐ | 中 | ⭐⭐⭐⭐ |

---

## 🔧 快速开始（最简单：Ollama）

```bash
# 1. 安装 Ollama
curl -fsSL https://ollama.com/install.sh | sh

# 2. 拉取 Llama 3.1
ollama pull llama3.1

# 3. 配置环境变量
# 编辑 .env.local 加入：
# USE_LOCAL_LLAMA=true

# 4. 检查
curl http://localhost:11434/api/tags

# 5. 启动项目
cd /www/wwwroot/adminc && npm run dev
```

---

## 📝 默认配置

| 配置项 | 默认值 | 说明 |
|--------|--------|------|
| USE_LOCAL_LLAMA | false | 使用本地 Llama |
| LOCAL_LLAMA_URL | http://localhost:11434 | Ollama 地址 |
| LOCAL_LLAMA_MODEL | llama3.1 | 模型名称 |

---

**文档完成！按上面步骤安装 Ollama 就能用本地 Llama 了！🦙
