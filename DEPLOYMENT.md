# 部署指南

## 项目结构

```
adminc/
├── app/                    # Next.js 总控后台
├── components/             # UI 组件
├── lib/                   # 工具库和Design System
├── admins/                # 商户客户端 (Vite + React)
├── docker-compose.yml     # Docker 编排文件
└── package.json          # 依赖配置
```

## 开发环境运行

### 总控后台 (adminc)
```bash
cd /www/wwwroot/adminc
npm install
npm run dev
```
访问: http://localhost:3000

### 商户客户端 (admins)
```bash
cd /www/wwwroot/adminc/admins
npm install
npm run dev
```
访问: http://localhost:5173

## 生产环境部署

### 方式一: Docker Compose (推荐)

```bash
cd /www/wwwroot/adminc
docker-compose up -d
```

服务端口:
- 总控后台: http://localhost:3000
- 商户客户端: http://localhost:3001

### 方式二: 单独构建

#### 构建 adminc
```bash
cd /www/wwwroot/adminc
npm run build
npm start
```

#### 构建 admins
```bash
cd /www/wwwroot/adminc/admins
npm run build
npm start
```

## Design System 使用

### 核心组件
```tsx
import { 
  Button, 
  Input, 
  Card,
  UnifiedAIPanel,
  UnifiedCommandBar
} from '@/lib/design-system';
```

### 统一 AI Panel (全系统复用)
```tsx
<UnifiedAIPanel
  messages={chatMessages}
  onSendMessage={handleSendMessage}
  isProcessing={isLoading}
  isOpen={aiPanelOpen}
  onToggle={() => setAiPanelOpen(!aiPanelOpen)}
/>
```

### 统一 Command Bar
```tsx
<UnifiedCommandBar
  onCommand={handleCommand}
  suggestions={['查看订单', '创建商品', '生成报告']}
/>
```

## 本地化 (i18n)

```tsx
import { useI18n, I18nProvider } from '@/hooks/use-i18n';

function App() {
  return (
    <I18nProvider>
      <YourComponent />
    </I18nProvider>
  );
}

function YourComponent() {
  const { t, locale, setLocale } = useI18n();
  return (
    <div>
      <h1>{t('nav.dashboard')}</h1>
      <button onClick={() => setLocale(locale === 'zh' ? 'en' : 'zh')}>
        切换语言
      </button>
    </div>
  );
}
```

## 跨应用导航

```tsx
import { navigateToAdmins, navigateToPlatform } from '@/lib/shared-types';

// 从总控跳转到商户后台
navigateToAdmins(tenantId, true); // true = 新标签页

// 从商户后台返回总控
navigateToPlatform(false); // false = 当前页面
```

## 环境变量

### adminc (.env)
```
NODE_ENV=production
PORT=3000
```

### admins (.env)
```
NODE_ENV=production
PORT=3001
VITE_ADMINC_URL=http://localhost:3000
```

## 健康检查

```bash
# 检查总控后台
curl http://localhost:3000

# 检查商户客户端
curl http://localhost:3001
```

## 日志查看

```bash
# Docker Compose
docker-compose logs -f adminc
docker-compose logs -f admins

# 查看所有服务
docker-compose logs -f
```
