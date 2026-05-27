# 🚀 快速启动指南 - 解决打不开问题

## 问题
pnpm 安装有权限问题，打不开项目

---

## ✅ 解决方案：用 npm 代替 pnpm

### 步骤 1：清理 pnpm，用 npm 安装

```bash
cd /www/wwwroot/adminc

# 1. 删除 pnpm 的 node_modules 和 lock
rm -rf node_modules pnpm-lock.yaml

# 2. 用 npm 安装
npm install

# 3. 启动项目
npm run dev
```

---

### 步骤 2：如果上面不行，就分别启动

**启动 adminc（总控后台）：**
```bash
cd /www/wwwroot/adminc
rm -rf node_modules
npm install
npm run dev
```

**启动 admins（商户客户端）：**
```bash
cd /www/wwwroot/adminc/admins
npm install
npm run dev
```

---

### 步骤 3：访问

| 服务 | 地址 |
|------|------|
| 总控后台 | http://localhost:3000 |
| 商户客户端 | http://localhost:3001 |

---

## 📝 当前状态总结

### ✅ 已完成
1. 两个系统一体化架构设计
2. UI 风格完全统一
3. Design System 建立
4. 高级 i18n 国际化系统
5. 统一 API 服务（端口 4000）
6. 假数据全部清空
7. 启动脚本创建

### ⚠️ 需要你手动做的
1. 用 npm install 代替 pnpm install（因为有权限问题）
2. 启动项目
3. 测试访问

---

## 📂 重要文件

| 文件 | 位置 | 说明 |
|------|------|------|
| 一体化总结 | `INTEGRATION_SUMMARY.md` | 完整工作说明 |
| 启动脚本 | `start-all.sh` | 统一启动（可选） |
| 统一 API | `unified-api-server.ts` | 共享数据库 API |
| 假数据已清空 | `FAKE_DATA_CLEANED.md` | 假数据清理记录 |

---

**就按上面步骤用 npm 启动吧！** 🎉
