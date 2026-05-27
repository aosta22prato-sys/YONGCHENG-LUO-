#!/bin/bash
# 统一启动脚本 - 启动 adminc、admins 和统一 API 服务

echo "
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🚀 ModaUI 一体化平台 - 统一启动脚本                    ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
"

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 检查端口占用
echo -e "${YELLOW}📋 检查端口占用...${NC}"
for port in 3000 3001 4000 5173; do
  if lsof -ti:$port > /dev/null; then
    echo -e "${RED}⚠️  端口 $port 被占用，正在终止进程...${NC}"
    lsof -ti:$port | xargs -r kill -9
    sleep 1
  fi
done

# 安装依赖（如果需要）
echo -e "${YELLOW}📦 检查依赖...${NC}"
if [ ! -d "node_modules" ]; then
  echo -e "${BLUE}Installing adminc dependencies...${NC}"
  pnpm install
fi

if [ ! -d "admins/node_modules" ]; then
  echo -e "${BLUE}Installing admins dependencies...${NC}"
  cd admins && npm install && cd ..
fi

# 创建日志目录
mkdir -p logs

echo -e "${GREEN}✅ 准备就绪！${NC}"
echo ""
echo "选择启动模式："
echo "  1) 开发模式（分开终端）"
echo "  2) 后台模式（所有服务）"
echo "  3) 只启动 adminc（总控后台）"
echo "  4) 只启动 admins（商户客户端）"
echo "  5) 只启动 Unified API"
echo ""
read -p "请选择 [1-5]: " choice

case $choice in
  1)
    echo -e "${GREEN}🚀 启动开发模式...${NC}"
    echo "请分别在三个终端运行："
    echo ""
    echo "终端 1 - Unified API:"
    echo "  cd /www/wwwroot/adminc"
    echo "  npx tsx unified-api-server.ts"
    echo ""
    echo "终端 2 - adminc (总控):"
    echo "  cd /www/wwwroot/adminc"
    echo "  pnpm dev"
    echo ""
    echo "终端 3 - admins (商户):"
    echo "  cd /www/wwwroot/adminc/admins"
    echo "  npm run dev"
    echo ""
    ;;

  2)
    echo -e "${GREEN}🚀 启动后台模式...${NC}"
    
    # 启动 Unified API
    echo "  → 启动 Unified API (端口 4000)..."
    nohup npx tsx unified-api-server.ts > logs/unified-api.log 2>&1 &
    PID_API=$!
    echo "    PID: $PID_API"
    
    # 等待 API 启动
    sleep 2
    
    # 启动 adminc
    echo "  → 启动 adminc (端口 3000)..."
    nohup pnpm dev > logs/adminc.log 2>&1 &
    PID_ADMINC=$!
    echo "    PID: $PID_ADMINC"
    
    # 启动 admins
    echo "  → 启动 admins (端口 3001)..."
    cd admins
    nohup npm run dev > ../logs/admins.log 2>&1 &
    PID_ADMINS=$!
    echo "    PID: $PID_ADMINS"
    cd ..
    
    sleep 3
    
    echo ""
    echo -e "${GREEN}✅ 所有服务已启动！${NC}"
    echo ""
    echo "访问地址："
    echo "  🔗 总控后台: http://localhost:3000"
    echo "  🔗 商户客户端: http://localhost:3001"
    echo "  🔗 Unified API: http://localhost:4000"
    echo ""
    echo "日志文件："
    echo "  📄 Unified API: logs/unified-api.log"
    echo "  📄 adminc: logs/adminc.log"
    echo "  📄 admins: logs/admins.log"
    echo ""
    echo "停止服务："
    echo "  kill $PID_API $PID_ADMINC $PID_ADMINS"
    echo "  或者运行: ./stop-all.sh"
    echo ""
    ;;

  3)
    echo -e "${GREEN}🚀 只启动 adminc...${NC}"
    pnpm dev
    ;;

  4)
    echo -e "${GREEN}🚀 只启动 admins...${NC}"
    cd admins
    npm run dev
    ;;

  5)
    echo -e "${GREEN}🚀 只启动 Unified API...${NC}"
    npx tsx unified-api-server.ts
    ;;

  *)
    echo -e "${RED}❌ 无效选择${NC}"
    exit 1
    ;;
esac
