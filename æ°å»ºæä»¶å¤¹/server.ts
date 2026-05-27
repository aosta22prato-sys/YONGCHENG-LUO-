import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

// Master memory database acting as dynamic RAM storage
let merchants = [
  {
    id: 'MRCH-901',
    name: '极简极客科技智能店 (一句话生成)',
    merchantName: 'Aero Labs Inc.',
    plan: 'Enterprise',
    aiUsage: '3.4M tokens / 5M limit',
    limitPattern: '80% consumed',
    subscriptionStatus: 'active',
    tokenCost: 142.20
  },
  {
    id: 'MRCH-902',
    name: '曜石黑金機能潮牌店 (一句话生成)',
    merchantName: 'Zane Parker',
    plan: 'Pro',
    aiUsage: '1.8M tokens / 2M limit',
    limitPattern: '90% consumed',
    subscriptionStatus: 'active',
    tokenCost: 64.12
  },
  {
    id: 'MRCH-903',
    name: '雨林鼠尾草极简家具 (一句话生成)',
    merchantName: 'Sarah K.',
    plan: 'Starter',
    aiUsage: '450k tokens / 500k limit',
    limitPattern: '90% consumed',
    subscriptionStatus: 'active',
    tokenCost: 18.00
  },
  {
    id: 'MRCH-904',
    name: '赛博朋克穿戴数码店 (一句话生成)',
    merchantName: 'Takashi N.',
    plan: 'Pro',
    aiUsage: '1.2M tokens / 2M limit',
    limitPattern: '60% consumed',
    subscriptionStatus: 'active',
    tokenCost: 48.00
  },
  {
    id: 'MRCH-905',
    name: '北欧雪国时尚户外店 (一句话生成)',
    merchantName: 'Elena Rostova',
    plan: 'Starter',
    aiUsage: '520k tokens / 500k limit',
    limitPattern: 'OVER LIMIT',
    subscriptionStatus: 'suspended',
    tokenCost: 24.50
  }
];

let logs = [
  {
    id: 'log-1',
    timestamp: '12:01:42',
    action: 'tool-call',
    payload: '{"tool": "detect-user-destination", "args": {"input": "查看订单"}}',
    merchantId: 'MRCH-902',
    status: 'success',
    executor: 'Navigation Agent'
  },
  {
    id: 'log-2',
    timestamp: '12:01:25',
    action: 'navigate',
    payload: '{"target": "orders", "message": "User requested navigation view"}',
    merchantId: 'MRCH-902',
    status: 'success',
    executor: 'Manager Agent'
  },
  {
    id: 'log-3',
    timestamp: '12:01:10',
    action: 'bulk-edit',
    payload: '{"target": "prices", "deduct": "20%"}',
    merchantId: 'MRCH-901',
    status: 'executing',
    executor: 'Merchant Agent'
  },
  {
    id: 'log-4',
    timestamp: '12:00:45',
    action: 'generate-theme',
    payload: '{"accent": "#7CFFF6", "intensity": "high"}',
    merchantId: 'MRCH-903',
    status: 'success',
    executor: 'Theme Agent'
  },
  {
    id: 'log-5',
    timestamp: '11:58:12',
    action: 'create-product',
    payload: '{"title": "Futurism Platinum Watch", "price": 1499}',
    merchantId: 'MRCH-901',
    status: 'failed',
    executor: 'Product Agent'
  }
];

let approvals = [
  { id: 'APP-101', type: 'bulk_delete', target: '自动清除 142 个无数据过期商品标签 (SKU Clean)', status: 'pending', requestedBy: '商品编排管理代理 (Product Agent)', severity: 'High', timestamp: '12:05:01', payload: { targetCount: 142 }, limits: '防误删高危熔断规则' },
  { id: 'APP-102', type: 'refund', target: '曜石黑金 London 店急速退款申请 ($1,499.00)', status: 'pending', requestedBy: '财务核算结算代理 (Finance Agent)', severity: 'Critical', timestamp: '12:08:15', payload: { refundAmount: 1499, orderId: 'O-1892' }, limits: '退款单笔限额 1,000 美元规则' },
  { id: 'APP-103', type: 'price_change', target: '极简极客定制连帽衫 - 主动提价 65%', status: 'approved', requestedBy: '商品编排管理代理 (Product Agent)', severity: 'Medium', timestamp: '11:50:00', payload: { priceIncreasePercent: 65, productId: 'P-988' }, limits: '最高允许涨幅 50% 浮动指标' }
];

let currentTheme = 'ceramic_white';
let safetyRules = {
  maxRefund: 1000,
  maxPriceChangePct: 50,
  allowDangerousBulkDelete: false,
  requireAdminForPayouts: true
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Standard middleware
  app.use(express.json());

  // Allow simple CORS for easy development connection from outside if needed
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    if (req.method === "OPTIONS") {
      return res.sendStatus(200);
    }
    next();
  });

  // ============================================
  // REST API ENDPOINTS
  // ============================================

  // 1. Health & Ping
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: Date.now(), system: "AI Runtime OS Scheduler" });
  });

  // 2. Merchants / Connected Storefronts List
  app.get("/api/merchants", (req, res) => {
    res.json(merchants);
  });

  // 3. Register a brand-new store (Called by the outer "一句话开店" storefront creation client!)
  app.post("/api/merchants", (req, res) => {
    const { name, merchantName, plan, limitQuota } = req.body;
    
    if (!name) {
      return res.status(400).json({ error: "店铺名称 (store/brand name) 为必填项！" });
    }

    const randomId = `MRCH-${Math.floor(Math.random() * 900) + 100}`;
    const newMerchant = {
      id: randomId,
      name: name,
      merchantName: merchantName || '智能生成前端',
      plan: plan || 'Pro',
      aiUsage: `0 tokens / ${limitQuota || '2.0M tokens'}`,
      limitPattern: '0% consumed',
      subscriptionStatus: 'active' as const,
      tokenCost: 0
    };

    merchants.push(newMerchant);

    // Record system trace log
    logs.unshift({
      id: `API-${Math.floor(Math.random() * 90000) + 10000}`,
      timestamp: new Date().toLocaleTimeString(),
      action: 'connect-new-storefront',
      payload: JSON.stringify({ storeName: name, generatedId: randomId }),
      merchantId: randomId,
      status: 'success',
      executor: 'System Handshake Broker'
    });

    res.status(201).json({
      message: "一句话开店成果已同步到中央管理总控制台！",
      store: newMerchant
    });
  });

  // 4. Update Merchant Info / SLA plan limit / toggle status
  app.put("/api/merchants/:id", (req, res) => {
    const { id } = req.params;
    const { plan, aiUsage, limitPattern, subscriptionStatus, tokenCost } = req.body;
    
    const index = merchants.findIndex(m => m.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "未找到指定的商户节点实例。" });
    }

    merchants[index] = {
      ...merchants[index],
      ...req.body
    };

    res.json({ success: true, updatedMerchant: merchants[index] });
  });

  // 5. Get Runtime System action logs
  app.get("/api/logs", (req, res) => {
    res.json(logs);
  });

  // 6. Push a storefront log or action audit (Called by storefront clients to record their events!)
  app.post("/api/logs", (req, res) => {
    const { action, payload, merchantId, status, executor } = req.body;
    
    const newLog = {
      id: `API-${Math.floor(Math.random() * 90000) + 10000}`,
      timestamp: new Date().toLocaleTimeString(),
      action: action || "client-action",
      payload: payload || "{}",
      merchantId: merchantId || "",
      status: status || "success",
      executor: executor || "External Client"
    };

    logs.unshift(newLog);
    res.status(201).json({ success: true, log: newLog });
  });

  // 7. Get high risk approvals list
  app.get("/api/approvals", (req, res) => {
    res.json(approvals);
  });

  // 8. Submit an approval request
  app.post("/api/approvals", (req, res) => {
    const { type, target, requestedBy, severity, payload, limits } = req.body;
    const newApproval = {
      id: `APP-${Date.now().toString().slice(-3)}`,
      type: type || 'refund',
      target: target || '未命名自动审查请求',
      status: 'pending',
      requestedBy: requestedBy || 'AI Storefront Proxy',
      severity: severity || 'Medium',
      timestamp: new Date().toLocaleTimeString(),
      payload: payload || {},
      limits: limits || '默认风控阈值规则'
    };
    approvals.unshift(newApproval);
    res.status(201).json({ message: "高危行为风控拦截，已安全提交总后台二级核签：", approval: newApproval });
  });

  // 9. Process/Sign-off an approval (Approve or Reject)
  app.put("/api/approvals/:id", (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // 'approved' or 'rejected'

    const target = approvals.find(a => a.id === id);
    if (!target) {
      return res.status(404).json({ error: "找不到指定审批事件" });
    }

    target.status = status || 'approved';

    // Log the manual override
    logs.unshift({
      id: `HIST-${Math.floor(Math.random() * 900) + 100}`,
      timestamp: new Date().toLocaleTimeString(),
      action: `human-override-${status}`,
      payload: JSON.stringify({ item: target.target, decider: 'Super Admin Key' }),
      merchantId: '',
      status: status === 'approved' ? 'success' : 'failed',
      executor: 'Central Scheduler Admin'
    });

    res.json({ success: true, approval: target });
  });

  // 10. System Safety Rules
  app.get("/api/safety-rules", (req, res) => {
    res.json(safetyRules);
  });

  app.put("/api/safety-rules", (req, res) => {
    safetyRules = {
      ...safetyRules,
      ...req.body
    };
    res.json({ success: true, updatedRules: safetyRules });
  });

  // 11. Theme style synchronized
  app.get("/api/theme", (req, res) => {
    res.json({ theme: currentTheme });
  });

  app.put("/api/theme", (req, res) => {
    const { theme } = req.body;
    if (theme) {
      currentTheme = theme;
    }
    res.json({ success: true, theme: currentTheme });
  });

  // 12. Integration tutorial block for developers to connect other frontends
  app.get("/api/integration-guide", (req, res) => {
    const protocol = req.headers["x-forwarded-proto"] || "http";
    const host = req.headers.host || "localhost:3000";
    const baseUrl = `${protocol}://${host}`;

    res.json({
      title: "一句话开店系统 - 店铺总后台真实连接指南",
      introduction: "本中央商业操作系统 (Central Command OS Hub) 提供了标准的 RESTful APIs，支持任何独立前端、客运端或 '一句话一键开店' 发起服务将店铺数据实时推送和同步。",
      endpoints: [
        {
          method: "POST",
          path: "/api/merchants",
          description: "当您的 '一句话开店' 客户端生成了一个新的店铺时，调用此 API 向总管理后台注册，使其出现在管理员监视面板中。",
          payload_example: {
            name: "您店的名字 (例如: 曜石黑金機能潮牌店)",
            merchantName: "店主名字 / 运营域名 (例如: Sarah K.)",
            plan: "三种档位可选：'Starter' / 'Pro' / 'Enterprise'",
            limitQuota: "最高Token配额额度 (例如: '2.0M tokens')"
          },
          curl_example: `curl -X POST ${baseUrl}/api/merchants -H "Content-Type: application/json" -d '{"name": "极速新开智能百货店", "merchantName": "李经理", "plan": "Pro", "limitQuota": "1.5M tokens"}'`
        },
        {
          method: "POST",
          path: "/api/logs",
          description: "当外部店铺内发生重要动作 (如AI模型调用、商品变更、下单异常、攻击拦截等)，向总控制台实时投递痕迹日志。",
          payload_example: {
            action: "操作名称 (例如: 'create-product')",
            payload: "详细JSON (例如: '{\"sku\": \"Limited\"}')",
            merchantId: "商户分配的编码 (例如: 'MRCH-902')",
            status: "状态 (例如: 'success' / 'failed' / 'rollback')",
            executor: "谁执行的 (例如: '一句话机器智能代购')"
          },
          curl_example: `curl -X POST ${baseUrl}/api/logs -H "Content-Type: application/json" -d '{"action": "ai-optimize-catalog", "payload": "{\\"optimizedCount\\": 42}", "merchantId": "MRCH-902", "status": "success", "executor": "商品编排管理代理"}'`
        },
        {
          method: "POST",
          path: "/api/approvals",
          description: "若外部店铺内的消费者行为触发了高危高偏差风控拦截 (例如退款单笔超 1000 美元)，可调用此 API 挂单，使管理员在总控制台通过‘物理智签’人工按键放行。",
          payload_example: {
            type: "类型 (例如: 'refund' / 'bulk_delete' / 'payout')",
            target: "事件描述 (例如: '大额紧急资金分账')",
            requestedBy: "谁申请的",
            severity: "级别 ('High' | 'Critical')",
            payload: {},
            limits: "触发熔断的硬上限规则 text"
          },
          curl_example: `curl -X POST ${baseUrl}/api/approvals -H "Content-Type: application/json" -d '{"type": "refund", "target": "退款请求 ($1,200)", "requestedBy": "AI Storefront Client", "severity": "Critical", "limits": "Max refund $1,000"}'`
        }
      ]
    });
  });

  // Vite middleware for development or full-stack static page render
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
    console.log(`Handshake APIs successfully mounted. Try browsing http://localhost:${PORT}/api/integration-guide`);
  });
}

startServer().catch((err) => {
  console.error("Critical server crash on initialization:", err);
});
