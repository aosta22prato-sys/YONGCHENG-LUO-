# 🚀 多租户 SaaS 系统 - 正规化架构方案

## 📋 当前状态总结

### ✅ 已启动
- **项目已启动：** http://localhost:3003
- **npm install：** 成功
- **Next.js：** 运行中

### ✅ 做得好的
- UI 组件库完整
- Design System 统一
- 国际化系统完整
- 假数据已清空

---

## 🚨 发现的核心问题

### 问题 1：没有真正的路由系统
**现状：** 只有一个 `/app/page.tsx`，所有视图在单页面切换

**问题：**
- ❌ 无法通过 URL 直接访问某个页面
- ❌ 没有书签功能
- ❌ 刷新页面会重置状态
- ❌ SEO 无法索引

**正规化方案：**
```
app/
├── layout.tsx
├── page.tsx                              (重定向到 /dashboard)
├── login/
│   └── page.tsx
├── (platform)/                           (总控后台 - 路由组)
│   ├── layout.tsx
│   ├── dashboard/
│   │   └── page.tsx
│   ├── merchants/
│   │   ├── page.tsx
│   │   └── [id]/
│   │       └── page.tsx
│   ├── agents/
│   │   └── page.tsx
│   ├── queues/
│   │   └── page.tsx
│   ├── logs/
│   │   └── page.tsx
│   ├── billing/
│   │   └── page.tsx
│   ├── analytics/
│   │   └── page.tsx
│   ├── settings/
│   │   └── page.tsx
│   └── runtime/
│       └── page.tsx
└── (merchant)/                          (商户后台 - 路由组)
    ├── layout.tsx
    └── [tenantId]/
        ├── dashboard/
        │   └── page.tsx
        ├── products/
        │   └── page.tsx
        ├── orders/
        │   └── page.tsx
        ├── customers/
        │   └── page.tsx
        ├── marketing/
        │   └── page.tsx
        └── settings/
            └── page.tsx
```

---

### 问题 2：缺少认证和授权
**现状：** 没有登录，没有权限控制

**需要添加：**
```
lib/
├── auth/
│   ├── index.ts
│   ├── session.ts
│   └── permissions.ts
└── middleware.ts                    (关键！)
```

**middleware.ts 示例：**
```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // 1. 检查登录状态
  const session = request.cookies.get('session');
  if (!session && !path.startsWith('/login')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // 2. 租户隔离（商户后台）
  if (path.startsWith('/app/')) {
    const tenantId = path.split('/')[2];
    // 检查当前用户是否有权限访问该租户
  }
  
  // 3. 角色权限检查
  const role = request.cookies.get('role');
  if (path.startsWith('/platform') && role !== 'super_admin') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  
  return NextResponse.next();
}
```

---

### 问题 3：文件夹结构不规范
**现状：**
```
adminc/
├── admins/              (混在里面，不合理)
├── app/
├── components/
└── ...
```

**正规化方案 1：重命名文件夹（最简单）**
```
modaui/                    (项目根目录重命名)
├── platform/              (原 adminc - 总控后台)
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── package.json
└── merchant/              (原 admins - 商户后台)
    ├── app/
    ├── components/
    ├── lib/
    └── package.json
```

**正规化方案 2：Monorepo（推荐长期）**
```
modaui/
├── apps/
│   ├── platform/
│   │   └── (Next.js)
│   └── merchant/
│       └── (Next.js)
├── packages/
│   ├── ui/
│   ├── db/
│   ├── auth/
│   └── utils/
├── package.json
├── turbo.json
└── pnpm-workspace.yaml
```

---

### 问题 4：缺少 API 路由
**现状：** 没有 `/api/` 目录

**需要添加：**
```
app/
└── api/
    ├── auth/
    │   └── [...nextauth]/
    │       └── route.ts
    ├── tenants/
    │   ├── route.ts
    │   └── [id]/
    │       └── route.ts
    ├── merchants/
    │   └── route.ts
    ├── products/
    │   └── route.ts
    └── orders/
        └── route.ts
```

---

## 🎯 分阶段实施计划

### 阶段 1：快速修复（本周）
**目标：** 让项目可以正常使用，有基本的路由

1. ✅ **重命名文件夹**
   - `adminc/` → `platform/`（或保持）
   - `admins/` → `merchant/`

2. ✅ **创建 Next.js App Router 路由**
   - 把现在的单页面拆分成多个路由
   - 创建 `(platform)/` 和 `(merchant)/` 路由组

3. ✅ **添加 middleware.ts**
   - 基础的路径处理
   - 为后续认证预留

### 阶段 2：认证和租户（下周）
1. 添加 Auth.js (NextAuth)
2. 创建登录页面
3. 实现租户隔离中间件
4. 角色权限控制

### 阶段 3：数据库和 API（第3周）
1. Prisma ORM 集成
2. 创建 API 路由
3. 数据迁移

### 阶段 4：Monorepo（第4周）
1. Turborepo 搭建
2. 共享包提取
3. CI/CD 配置

---

## 📁 建议的文件结构（阶段 1 完成后）

```
/www/wwwroot/modaui/          (根目录重命名)
├── platform/                  (原 adminc - 总控后台)
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── (platform)/
│   │   │   ├── layout.tsx
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── merchants/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx
│   │   │   ├── agents/
│   │   │   │   └── page.tsx
│   │   │   └── ...
│   │   └── api/
│   │       └── ...
│   ├── components/
│   ├── lib/
│   ├── middleware.ts
│   └── package.json
│
└── merchant/                  (原 admins - 商户后台)
    ├── app/
    │   ├── layout.tsx
    │   ├── [tenantId]/
    │   │   ├── dashboard/
    │   │   │   └── page.tsx
    │   │   ├── products/
    │   │   │   └── page.tsx
    │   │   └── ...
    │   └── api/
    │       └── ...
    ├── components/
    ├── lib/
    ├── middleware.ts
    └── package.json
```

---

## 🎉 总结

### 当前已完成
- ✅ 项目已启动：http://localhost:3003
- ✅ 架构审查报告：`SAAS_ARCHITECTURE_REVIEW.md`
- ✅ 正规化方案：本文档

### 下一步
1. 按阶段 1 快速修复路由
2. 然后逐步完善认证、数据库等

**就从阶段 1 开始吧！** 🚀
