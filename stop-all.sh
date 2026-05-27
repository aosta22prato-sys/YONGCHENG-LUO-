#!/bin/bash
# 停止所有服务

echo "
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🛑 停止 ModaUI 所有服务                                ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
"

# 杀掉占用端口的进程
echo "📋 终止占用端口的进程..."
for port in 3000 3001 4000 5173; do
  if lsof -ti:$port > /dev/null; then
    echo "  → 终止端口 $port 的进程..."
    lsof -ti:$port | xargs -r kill -9
  fi
done

# 清理 nohup 进程
echo "📋 清理 nohup 进程..."
pkill -f "unified-api-server.ts" 2>/dev/null || true
pkill -f "pnpm dev" 2>/dev/null || true
pkill -f "npm run dev" 2>/dev/null || true

echo ""
echo "✅ 所有服务已停止！"
echo ""
