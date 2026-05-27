# 部署安装指南

## 📋 项目概述

这是一个完整的企业级全租户 SaaS 平台，包含：
- **总控后台 (adminc)** - Next.js + React
- **商户客户端 (admins)** - Vite + React
- **统一 Design System** - 企业级黑白风格
- **数据库系统** - 本地存储 + Prisma 支持
- **国际化 (i18n)** - 中文/英文双语
- **跨应用导航** - 两个系统无缝切换

---

## 🚀 快速部署

### 方式一：手动部署

```bash
# 1. 进入项目目录
cd /www/wwwroot/adminc

# 2. 复制到部署目录
cp -r * /www/wwwroot/modaui.com/

# 3. 进入部署目录
cd /www/wwwroot/modaui.com

# 4. 安装依赖
pnpm install

# 5. 启动开发服务器
pnpm dev
```

### 方式二：使用部署脚本

```bash
cd /www/wwwroot/adminc
bash deploy.sh
```

### 方式三：Docker 部署

```bash
cd /www/wwwroot/adminc
docker-compose up -d
```

---

## 🌐 域名配置

已配置的域名：

| 域名 | 端口 | 服务 |
|------|------|------|
| modaui.com | 3000 | 总控后台 |
| admin.modaui.com | 3001 | 商户客户端 |
| *.modaui.com | 3001 | 商户客户端 |

Nginx 配置文件：`/www/wwwroot/adminc/nginx.conf`

---

## 📁 项目结构

```
/www/wwwroot/modaui.com/
├── app/                    # Next.js 页面
├── components/            # UI 组件
│   ├── admin/            # 管理后台组件
│   └── ui/               # shadcn/ui 组件
├── hooks/                # React Hooks
│   ├── use-i18n.ts      # 国际化 Hook
│   └── use-toast.ts      # 提示 Hook
├── lib/                  # 工具库
│   ├── design-system/    # 统一 Design System
│   │   ├── ai-panel.tsx # ✅ 统一 AI Panel
│   │   ├── command-bar.tsx
│   │   ├── components.ts
│   │   ├── tokens.ts
│   │   └── index.ts
│   ├── db/               # 数据库系统
│   │   ├── connection.ts
│   │   ├── schema.ts
│   │   ├── seed.ts
│   │   └── index.ts
│   ├── i18n/             # 国际化
│   │   └── translations.ts
│   ├── shared-types.ts   # 共享类型
│   └── utils.ts
├── prisma/               # Prisma 配置
├── admins/               # 商户客户端
├── public/               # 静态资源
├── styles/               # 全局样式
├── nginx.conf            # Nginx 配置
├── docker-compose.yml     # Docker 编排
├── DEPLOYMENT.md         # 部署文档
└── package.json
```

---

## 🎨 Design System 使用

### 核心组件导入

```tsx
import { 
  Button, 
  Input, 
  Card,
  UnifiedAIPanel,      // ✅ 统一 AI Panel
  UnifiedCommandBar     // 统一 Command Bar
} from '@/lib/design-system';
```

### 统一 AI Panel（全系统复用）

```tsx
<UnifiedAIPanel
  messages={chatMessages}
  onSendMessage={handleSend}
  isProcessing={isLoading}
  isOpen={aiPanelOpen}
  onToggle={() => setAiPanelOpen(!aiPanelOpen)}
/>
```

### 国际化 (i18n)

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

### 跨应用导航

```tsx
import { navigateToAdmins, navigateToPlatform } from '@/lib/shared-types';

// 总控 → 商户后台
navigateToAdmins(tenantId, true); // true = 新标签页

// 商户后台 → 总控
navigateToPlatform(false); // false = 当前页面
```

---

## 🗄️ 数据库系统

### 本地存储数据库（开发模式）

```tsx
import { db } from '@/lib/db';

// 获取商户
const merchants = db.getMerchants();

// 获取单个商户
const merchant = db.getMerchantById('MRCH-901');

// 更新商户
db.updateMerchant('MRCH-901', { status: 'suspended' });

// 重置数据
db.reset();
```

### Prisma 生产级数据库

```bash
# 初始化 Prisma
npx prisma generate

# 运行迁移
npx prisma db push

# 打开 Prisma Studio
npx prisma studio
```

---

## 🔧 开发命令

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 启动生产服务器
pnpm start

# 代码检查
pnpm lint
```

---

## 🐳 Docker 命令

```bash
# 构建并启动所有服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down

# 重启服务
docker-compose restart
```

---

## 📊 健康检查

```bash
# 总控后台
curl http://localhost:3000

# 商户客户端
curl http://localhost:3001

# 健康检查 API
curl http://localhost:3000/api/health
```

---

## 🎯 下一步

1. ✅ 项目已部署到 `/www/wwwroot/modaui.com/`
2. 📦 安装依赖：`cd /www/wwwroot/modaui.com && pnpm install`
3. 🚀 启动服务：`pnpm dev`
4. 🌐 访问：http://modaui.com (需要配置 hosts 或 DNS)

---

## 📞 技术支持

- 部署文档：`DEPLOYMENT.md`
- 设计规范：本文档
- 代码库：`/www/wwwroot/modaui.com/`
