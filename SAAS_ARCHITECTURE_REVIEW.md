# 📊 多租户 SaaS 系统 - 架构审查报告

## 审查日期
2026-05-27

---

## 🚨 发现的主要问题

### 1. ❌ 缺少 Next.js App Router 路由结构
**当前问题：**
- 只有一个页面 `/app/page.tsx`
- 所有视图都在这个单页面里用 state 切换
- 没有真正的路由系统
- 无法通过 URL 直接访问某个页面

**应该有：**
```
app/
├── layout.tsx
├── page.tsx                    (首页/仪表板)
├── (platform)/                 (平台管理 - 总控)
│   ├── layout.tsx
│   ├── dashboard/
│   │   └── page.tsx
│   ├── merchants/
│   │   └── page.tsx
│   ├── merchants/
│   │   └── [id]/
│   │       └── page.tsx       (单个商户详情)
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
├── (merchant)/                 (商户后台)
│   ├── layout.tsx
│   ├── [tenantId]/
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── products/
│   │   │   └── page.tsx
│   │   ├── orders/
│   │   │   └── page.tsx
│   │   ├── customers/
│   │   │   └── page.tsx
│   │   ├── marketing/
│   │   │   └── page.tsx
│   │   └── settings/
│   │       └── page.tsx
├── api/                        (API 路由)
│   ├── auth/
│   │   └── [...nextauth]/
│   │       └── route.ts
│   ├── tenants/
│   │   ├── route.ts
│   │   └── [id]/
│   │       └── route.ts
│   ├── merchants/
│   │   └── route.ts
│   ├── products/
│   │   └── route.ts
│   └── orders/
│       └── route.ts
└── login/
    └── page.tsx
```

---

### 2. ❌ 缺少认证和授权系统
**当前问题：**
- 没有登录页面
- 没有用户认证
- 没有角色权限控制（super_admin, admin, merchant_user）
- 没有会话管理
- 没有租户隔离

**应该有：**
- Auth.js (NextAuth) 集成
- 登录/注册页面
- 角色权限中间件
- 租户隔离中间件
- JWT 或 Session 管理

---

### 3. ❌ 缺少多租户隔离逻辑
**当前问题：**
- 没有租户 ID 从 URL 提取
- 没有租户数据隔离
- 商户后台和总控后台混在一起

**应该有：**
- 子域名租户隔离：`tenant1.modaui.com`
- 或路径租户隔离：`/app/tenant1/dashboard`
- 中间件自动提取租户 ID
- 数据库查询自动过滤租户数据

---

### 4. ❌ 文件夹结构不规范
**当前问题：**
```
adminc/
├── admins/              (商户客户端 - 应该放在 apps/ 或 packages/)
├── app/                 (Next.js app)
├── components/
├── lib/
└── ...
```

**问题：**
- `admins/` 作为子目录不合理
- 两个项目混在一起
- 没有 monorepo 结构

---

### 5. ❌ 缺少 API 路由
**当前问题：**
- 没有 `/api/` 目录
- 所有数据都在前端 state 里
- 没有真正的后端 API

**应该有：**
- RESTful API 路由
- 或 tRPC 路由
- 数据库连接
- ORM 集成（Prisma）

---

### 6. ❌ 缺少中间件
**当前问题：**
- 没有 `middleware.ts`
- 没有认证检查
- 没有租户隔离
- 没有路径重写

---

### 7. ❌ admins 项目位置不合理
**当前问题：**
- `admins/` 在 `adminc/` 里面
- 两个项目耦合度太高
- 应该是独立的或 monorepo

---

## ✅ 做得好的地方

1. ✅ Design System 统一
2. ✅ UI 风格统一（黑白极简）
3. ✅ 国际化系统完整
4. ✅ 组件库完整
5. ✅ 假数据已清空

---

## 📋 正规化架构方案

### 方案一：Monorepo 结构（推荐）

```
modaui/
├── apps/
│   ├── platform/              (总控后台 - Next.js)
│   │   ├── app/
│   │   ├── components/
│   │   ├── lib/
│   │   └── package.json
│   └── merchant/              (商户后台 - Next.js)
│       ├── app/
│       ├── components/
│       ├── lib/
│       └── package.json
├── packages/
│   ├── ui/                    (共享 UI 组件)
│   ├── db/                    (数据库 Prisma Schema)
│   ├── auth/                  (认证逻辑)
│   └── utils/                 (共享工具)
├── services/
│   └── api/                   (统一 API 服务)
├── package.json
├── turbo.json
└── pnpm-workspace.yaml
```

### 方案二：独立项目 + 共享库（简化）

```
modaui/
├── platform/                  (总控后台 - adminc 重命名)
│   ├── app/
│   │   ├── (platform)/
│   │   ├── api/
│   │   ├── login/
│   │   └── ...
│   ├── components/
│   ├── lib/
│   ├── middleware.ts
│   └── package.json
├── merchant/                  (商户后台 - admins 重命名)
│   ├── app/
│   │   ├── [tenantId]/
│   │   ├── api/
│   │   └── ...
│   ├── components/
│   ├── lib/
│   ├── middleware.ts
│   └── package.json
└── shared/                    (共享库)
    ├── ui/
    ├── types/
    └── utils/
```

---

## 🎯 建议的下一步优先级

### P0 - 立即要做的
1. ✅ 把 `admins/` 移出来，重命名为 `merchant/`
2. ✅ 把 `adminc/` 重命名为 `platform/` 或保持 `adminc/`
3. ✅ 创建 Next.js App Router 路由结构
4. ✅ 添加 `middleware.ts`
5. ✅ 添加认证系统

### P1 - 重要的
1. 添加 Prisma ORM
2. 添加 API 路由
3. 实现租户隔离
4. 实现角色权限

### P2 - 可以稍后的
1. Monorepo 改造
2. Docker 完善
3. 测试
4. CI/CD

---

## 📝 总结

**当前状态：**
- ✅ UI/组件层做得很好
- ❌ 架构/路由/认证完全缺失

**最关键的问题：**
1. 没有路由系统（只有单页面）
2. 没有认证系统
3. 没有租户隔离
4. 文件夹结构不规范

**建议：**
按照上面的方案二先快速正规化，然后再逐步完善！
