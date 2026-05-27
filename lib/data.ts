import type { 
  AgentInfo, 
  BullQueue, 
  MerchantStore, 
  RuntimeLog, 
  ApprovalItem, 
  Notification,
  TimelineEvent,
  BillingStats,
  SafetyRules 
} from './types';

// 初始智能体数据
export const INITIAL_AGENTS: AgentInfo[] = [
  {
    id: 'marketing-agent',
    name: 'marketing',
    displayName: '营销助理',
    status: 'idle',
    model: 'gemini-2.5-flash',
    taskCount: 142,
    memory: '14.2 MB',
    tools: ['create-discount-code', 'generate-copywriting', 'simulate-ctr', 'send-newsletter'],
    logs: [
      '[12:00:10] 已加载营销活动模板结构',
      '[11:45:22] 触发批量邮件任务路由',
      '[10:30:15] 完成批量通讯处理 (230 订阅者)'
    ]
  },
  {
    id: 'support-agent',
    name: 'support',
    displayName: '客服助理',
    status: 'executing',
    model: 'gemini-2.5-pro',
    taskCount: 389,
    memory: '28.9 MB',
    tools: ['retrieve-tickets', 'analyze-sentiment', 'draft-response', 'escalate-to-human'],
    logs: [
      '[12:01:40] 活跃用户会话请求结账支持',
      '[12:01:41] 调用工单检索搜索',
      '[12:01:42] 已发送个性化回复草稿'
    ]
  },
  {
    id: 'product-agent',
    name: 'product',
    displayName: '商品助理',
    status: 'idle',
    model: 'gemini-2.8-ultra',
    taskCount: 94,
    memory: '42.1 MB',
    tools: ['scrape-supplier-catalog', 'auto-generate-tags', 'optimize-images', 'sync-inventory'],
    logs: [
      '[11:15:30] 完成15个SKU目录的批量导入',
      '[11:15:35] 已入队商品生成任务'
    ]
  },
  {
    id: 'finance-agent',
    name: 'finance',
    displayName: '财务助理',
    status: 'idle',
    model: 'gemini-1.5-pro',
    taskCount: 221,
    memory: '8.4 MB',
    tools: ['reconcile-payouts', 'forecast-burn-rate', 'export-pdf-invoice'],
    logs: [
      '[09:00:00] 启动每周结算余额审计',
      '[09:05:12] 检测到商户 MRCH-902 异常交易'
    ]
  },
  {
    id: 'analytics-agent',
    name: 'analytics',
    displayName: '数据助理',
    status: 'idle',
    model: 'gemini-2.5-flash',
    taskCount: 1045,
    memory: '12.8 MB',
    tools: ['aggregate-metrics', 'forecast-token-spikes', 'compute-retries-ratio', 'generate-telemetry-digest'],
    logs: [
      '[12:01:10] 聚合6个活跃节点的多智能体令牌指标',
      '[11:45:00] 计算每小时队列延迟峰值'
    ]
  }
];

// 初始队列数据
export const INITIAL_QUEUES: BullQueue[] = [
  {
    name: 'product-generation',
    displayName: '商品生成',
    waiting: 2,
    active: 1,
    completed: 421,
    failed: 12,
    jobs: [
      { id: 'job-p1', name: '生成商品描述', status: 'active', payload: '{"skuCount": 5}', timestamp: '12:00:55' },
      { id: 'job-p2', name: '图片优化处理', status: 'waiting', payload: '{"resolutions": ["1080p", "4k"]}', timestamp: '12:01:22' },
      { id: 'job-p3', name: '索引搜索模型', status: 'completed', payload: '{"indexes": ["prod-vector-db"]}', timestamp: '11:58:34' }
    ]
  },
  {
    name: 'email-campaign',
    displayName: '邮件营销',
    waiting: 0,
    active: 0,
    completed: 1845,
    failed: 3,
    jobs: [
      { id: 'job-e1', name: '触发购物车召回流程', status: 'completed', payload: '{"audienceSize": 89}', timestamp: '11:45:00' },
      { id: 'job-e2', name: '预热邮件服务器', status: 'completed', payload: '{"nodes": ["sg-ap-east"]}', timestamp: '11:30:11' }
    ]
  },
  {
    name: 'bulk-edit',
    displayName: '批量编辑',
    waiting: 5,
    active: 1,
    completed: 822,
    failed: 41,
    jobs: [
      { id: 'job-b1', name: '全店促销折扣', status: 'active', payload: '{"stores": ["all"], "discount": "20%"}', timestamp: '12:01:10' },
      { id: 'job-b2', name: '重算区域税率', status: 'waiting', payload: '{"regions": ["EU-West", "APAC"]}', timestamp: '12:01:35' }
    ]
  },
  {
    name: 'analytics',
    displayName: '数据分析',
    waiting: 0,
    active: 0,
    completed: 24042,
    failed: 15,
    jobs: [
      { id: 'job-a1', name: '聚合AI令牌指标', status: 'completed', payload: '{"period": "hour-24"}', timestamp: '12:00:00' }
    ]
  }
];

// 初始商户数据
export const INITIAL_MERCHANTS: MerchantStore[] = [
  {
    id: 'MRCH-901',
    name: '极简科技旗舰店',
    merchantName: 'Aero Labs Inc.',
    plan: 'Enterprise',
    aiUsage: '3.4M / 5M',
    limitPattern: '68%',
    status: 'active',
    tokenCost: 142.20
  },
  {
    id: 'MRCH-902',
    name: '潮流服饰专营店',
    merchantName: 'Zane Parker',
    plan: 'Pro',
    aiUsage: '1.8M / 2M',
    limitPattern: '90%',
    status: 'active',
    tokenCost: 64.12
  },
  {
    id: 'MRCH-903',
    name: '简约家居生活馆',
    merchantName: 'Sarah K.',
    plan: 'Starter',
    aiUsage: '450K / 500K',
    limitPattern: '90%',
    status: 'active',
    tokenCost: 18.00
  },
  {
    id: 'MRCH-904',
    name: '数码配件专卖店',
    merchantName: 'Takashi N.',
    plan: 'Pro',
    aiUsage: '1.2M / 2M',
    limitPattern: '60%',
    status: 'active',
    tokenCost: 48.00
  },
  {
    id: 'MRCH-905',
    name: '户外运动装备店',
    merchantName: 'Elena Rostova',
    plan: 'Starter',
    aiUsage: '520K / 500K',
    limitPattern: '超限',
    status: 'suspended',
    tokenCost: 24.50
  }
];

// 初始日志数据
export const INITIAL_LOGS: RuntimeLog[] = [
  {
    id: 'log-1',
    timestamp: '12:01:42',
    action: '工具调用',
    payload: '{"tool": "detect-user-destination", "args": {"input": "查看订单"}}',
    merchantId: 'MRCH-902',
    status: 'success',
    executor: '导航助理'
  },
  {
    id: 'log-2',
    timestamp: '12:01:25',
    action: '页面导航',
    payload: '{"target": "orders", "message": "用户请求导航"}',
    merchantId: 'MRCH-902',
    status: 'success',
    executor: '管理助理'
  },
  {
    id: 'log-3',
    timestamp: '12:01:10',
    action: '批量编辑',
    payload: '{"target": "prices", "deduct": "20%"}',
    merchantId: 'MRCH-901',
    status: 'executing',
    executor: '商户助理'
  },
  {
    id: 'log-4',
    timestamp: '12:00:45',
    action: '主题生成',
    payload: '{"accent": "#7CFFF6", "intensity": "high"}',
    merchantId: 'MRCH-903',
    status: 'success',
    executor: '主题助理'
  },
  {
    id: 'log-5',
    timestamp: '11:58:12',
    action: '创建商品',
    payload: '{"title": "新品上架", "price": 1499}',
    merchantId: 'MRCH-901',
    status: 'failed',
    executor: '商品助理'
  },
  {
    id: 'log-6',
    timestamp: '11:58:13',
    action: '回滚操作',
    payload: '{"revert_sku": "SKU_001"}',
    merchantId: 'MRCH-901',
    status: 'rollback',
    executor: '任务路由'
  }
];

// 初始审批数据
export const INITIAL_APPROVALS: ApprovalItem[] = [];

// 初始通知数据
export const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 'N-1', type: 'quota', title: '配额预警', text: '户外运动装备店已超出 Starter 套餐配额限制', timestamp: '12:01:00', read: false },
  { id: 'N-2', type: 'failure', title: '任务失败', text: '图片优化服务容器重启失败', timestamp: '11:58:00', read: false },
  { id: 'N-3', type: 'warning', title: '延迟警告', text: '检测到网关延迟峰值: 2.8ms', timestamp: '11:45:00', read: true }
];

// 初始时间线事件
export const INITIAL_TIMELINE: TimelineEvent[] = [
  { time: '12:15', author: '运营专员', type: 'marketing', text: '已发布促销活动文案' },
  { time: '12:11', author: '客服助理', type: 'staff', text: '已处理争议申诉' },
  { time: '11:55', author: '设计专员', type: 'theme', text: '优化店铺配色对比度' },
  { time: '11:43', author: '财务专员', type: 'order', text: '已完成结算汇款' }
];

// 初始账单统计
export const INITIAL_BILLING: BillingStats = {
  aiQuotaUsed: 0.0416,
  agentNodeCost: 0.0240,
  apiSurcharges: 0.0112,
  databaseVCPUHours: 0.0064
};

// 初始安全规则
export const INITIAL_SAFETY_RULES: SafetyRules = {
  maxRefund: 1000,
  maxPriceChangePct: 50,
  allowDangerousBulkDelete: false,
  requireAdminForPayouts: true
};
