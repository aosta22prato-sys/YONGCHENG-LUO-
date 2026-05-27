#!/bin/bash

# 部署脚本 - modaui.com
# 使用方法: bash deploy.sh

echo "==================================="
echo "  开始部署 modaui.com"
echo "==================================="

# 配置
SOURCE_DIR="/www/wwwroot/adminc"
TARGET_DIR="/www/wwwroot/modaui.com"

echo ""
echo "📁 源目录: $SOURCE_DIR"
echo "🎯 目标目录: $TARGET_DIR"
echo ""

# 检查源目录
if [ ! -d "$SOURCE_DIR" ]; then
    echo "❌ 错误: 源目录不存在"
    exit 1
fi

# 检查目标目录
if [ ! -d "$TARGET_DIR" ]; then
    echo "⚠️  目标目录不存在，正在创建..."
    mkdir -p "$TARGET_DIR"
fi

echo "🚀 开始复制文件..."
echo ""

# 复制文件（排除不必要的文件）
cd "$SOURCE_DIR" || exit 1

# 使用 cp 复制
cp -r \
    app/ \
    components/ \
    hooks/ \
    lib/ \
    public/ \
    styles/ \
    prisma/ \
    admins/ \
    .env.local \
    next.config.mjs \
    next-env.d.ts \
    package.json \
    pnpm-lock.yaml \
    postcss.config.mjs \
    tsconfig.json \
    components.json \
    nginx.conf \
    docker-compose.yml \
    Dockerfile.adminc \
    DEPLOYMENT.md \
    "$TARGET_DIR/" 2>/dev/null

echo ""
echo "✅ 文件复制完成！"
echo ""

# 显示结果
echo "📂 目标目录内容:"
ls -la "$TARGET_DIR"

echo ""
echo "==================================="
echo "  部署完成！"
echo "==================================="
echo ""
echo "下一步:"
echo "1. cd $TARGET_DIR"
echo "2. 安装依赖: pnpm install"
echo "3. 启动开发服务器: pnpm dev"
echo ""
echo "或者使用 Docker:"
echo "docker-compose up -d"
echo ""
