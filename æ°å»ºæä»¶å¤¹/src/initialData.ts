import { AgentInfo, BullQueue, RuntimeActionLog, MerchantStore } from './types';

export const INITIAL_AGENTS: AgentInfo[] = [
  {
    id: 'marketing-agent',
    name: '营销推广智能代理',
    status: 'idle',
    model: 'gemini-2.5-flash',
    taskCount: 142,
    memory: '14.2 MB',
    tools: ['create-discount-code', 'generate-copywriting', 'simulate-ctr', 'send-newsletter'],
    logs: [
      '[12:00:10] Loaded campaign prompt structure ... READY',
      '[11:45:22] Triggered "bulk-email" task router with high response expectation',
      '[10:30:15] Completed bulk newsletter processing (230 subscribers)'
    ]
  },
  {
    id: 'support-agent',
    name: '客户服务专家代理',
    status: 'executing',
    model: 'gemini-2.5-pro',
    taskCount: 389,
    memory: '28.9 MB',
    tools: ['retrieve-tickets', 'analyze-sentiment', 'draft-response', 'escalate-to-human'],
    logs: [
      '[12:01:40] Active user socket #8401 requested checkout support',
      '[12:01:41] Invoking "retrieve-tickets" search payload on local SQL',
      '[12:01:42] Sent personalized draft reply; waiting for CRM webhook confirmation'
    ]
  },
  {
    id: 'product-agent',
    name: '商品编排管理代理',
    status: 'idle',
    model: 'gemini-2.8-ultra',
    taskCount: 94,
    memory: '42.1 MB',
    tools: ['scrape-supplier-catalog', 'auto-generate-tags', 'optimize-images', 'sync-shopify-inventory'],
    logs: [
      '[11:15:30] Finished massive bulk import process for 15 SKU catalog items',
      '[11:15:35] Enqueued "product-generation" into high-priority BullMQ'
    ]
  },
  {
    id: 'finance-agent',
    name: '财务核算结算代理',
    status: 'idle',
    model: 'gemini-1.5-pro',
    taskCount: 221,
    memory: '8.4 MB',
    tools: ['reconcile-stripe-payouts', 'forecast-burn-rate', 'export-pdf-invoice'],
    logs: [
      '[09:00:00] Initiated weekly settlement balance audit',
      '[09:05:12] Detected abnormal transaction variance at Merchant Store ID: MRCH-902'
    ]
  },
  {
    id: 'theme-agent',
    name: '视觉与多端主题代理',
    status: 'paused',
    model: 'gemini-2.5-flash',
    taskCount: 51,
    memory: '19.2 MB',
    tools: ['generate-custom-tailwind-json', 'inject-aesthetic-classes', 'switch-css-themes'],
    logs: [
      '[08:30:12] Paused: User switched environment settings to Dark Obsidian manual lock',
      '[08:30:10] Injected premium high-contrast glow themes to runtime context'
    ]
  },
  {
    id: 'analytics-agent',
    name: '业务统计遥测代理',
    status: 'idle',
    model: 'gemini-2.5-flash',
    taskCount: 1045,
    memory: '12.8 MB',
    tools: ['aggregate-metrics', 'forecast-token-spikes', 'compute-retries-ratio', 'generate-telemetry-digest'],
    logs: [
      '[12:01:10] Aggregating multi-agent token metrics across 6 active nodes',
      '[11:45:00] Calculated hourly queue latency spike: average deviation < 2.3%'
    ]
  }
];

export const INITIAL_QUEUES: BullQueue[] = [
  {
    name: 'product-generation',
    waiting: 2,
    active: 1,
    completed: 421,
    failed: 12,
    jobs: [
      { id: 'job-p1', name: 'Generate descriptions for luxury watch series', status: 'active', payload: '{"skuCount": 5, "variant": "platinum"}', timestamp: '12:00:55' },
      { id: 'job-p2', name: 'ImgOptim for 4K watch dials', status: 'waiting', payload: '{"resolutions": ["1080p", "4k"]}', timestamp: '12:01:22' },
      { id: 'job-p3', name: 'Index search models with semantic embeddings', status: 'completed', payload: '{"indexes": ["prod-vector-db"]}', timestamp: '11:58:34' }
    ]
  },
  {
    name: 'email-campaign',
    waiting: 0,
    active: 0,
    completed: 1845,
    failed: 3,
    jobs: [
      { id: 'job-e1', name: 'Trigger high-intent checkout recovery flow', status: 'completed', payload: '{"audienceSize": 89}', timestamp: '11:45:00' },
      { id: 'job-e2', name: 'Pre-warm Sendgrid server nodes', status: 'completed', payload: '{"nodes": ["sg-ap-east", "sg-us-east"]}', timestamp: '11:30:11' }
    ]
  },
  {
    name: 'theme-generation',
    waiting: 1,
    active: 0,
    completed: 195,
    failed: 8,
    jobs: [
      { id: 'job-t1', name: 'Rebuild client Tailwind config manifest', status: 'waiting', payload: '{"accent": "#7CFFF6", "mode": "dark"}', timestamp: '12:01:40' },
      { id: 'job-t2', name: 'Generate micro-animations for feedback button', status: 'completed', payload: '{"duration": 150}', timestamp: '11:40:15' }
    ]
  },
  {
    name: 'bulk-edit',
    waiting: 5,
    active: 1,
    completed: 822,
    failed: 41,
    jobs: [
      { id: 'job-b1', name: 'Deduct 20% promotional discount global stores', status: 'active', payload: '{"stores": ["all-starter-plans"], "cap": 10}', timestamp: '12:01:10' },
      { id: 'job-b2', name: 'Recalculate regional tax estimates', status: 'waiting', payload: '{"regions": ["EU-West", "APAC"]}', timestamp: '12:01:35' }
    ]
  },
  {
    name: 'analytics',
    waiting: 0,
    active: 0,
    completed: 24042,
    failed: 15,
    jobs: [
      { id: 'job-a1', name: 'Aggregate AI Token metrics hourly', status: 'completed', payload: '{"period": "hour-24"}', timestamp: '12:00:00' }
    ]
  }
];

export const INITIAL_MERCHANTS: MerchantStore[] = [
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

export const INITIAL_LOGS: RuntimeActionLog[] = [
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
  },
  {
    id: 'log-6',
    timestamp: '11:58:13',
    action: 'rollback',
    payload: '{"revert_sku": "FUTR_PLAT_WATCH_1"}',
    merchantId: 'MRCH-901',
    status: 'rollback',
    executor: 'Task Router'
  }
];
