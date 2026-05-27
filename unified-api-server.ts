#!/usr/bin/env tsx
/**
 * Unified API Server - 让 adminc 和 admins 共享同一个数据库
 * 
 * 提供完整的 CRUD REST API，可对 merchants, products, orders, tenants 进行读写。
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.UNIFIED_API_PORT || 4000;

interface Database {
  merchants: any[];
  products: any[];
  orders: any[];
  agents: any[];
  tenants: any[];
  tasks: any[];
  events: any[];
}

let db: Database = {
  merchants: [],
  products: [],
  orders: [],
  agents: [],
  tenants: [],
  tasks: [],
  events: []
};

// Seeding standard initial dataset for consistent experience
function seedDatabase() {
  const initialMerchants = [
    {
      id: 'MRCH-901',
      name: '极简科技旗舰店',
      merchantName: 'Aero Labs Inc.',
      plan: 'Enterprise',
      aiUsage: '3.4M / 5M',
      aiUsageNumeric: 68.0,
      limitPattern: '68%',
      status: 'active',
      tokenCost: 142.20,
      createdAt: new Date('2026-05-10T12:00:00Z').toISOString(),
      updatedAt: new Date('2026-05-20T12:00:00Z').toISOString()
    },
    {
      id: 'MRCH-902',
      name: '潮流服饰专营店',
      merchantName: 'Zane Parker',
      plan: 'Pro',
      aiUsage: '1.8M / 2M',
      aiUsageNumeric: 90.0,
      limitPattern: '90%',
      status: 'active',
      tokenCost: 64.12,
      createdAt: new Date('2026-05-11T12:00:00Z').toISOString(),
      updatedAt: new Date('2026-05-21T12:00:00Z').toISOString()
    },
    {
      id: 'MRCH-903',
      name: '简约家居生活馆',
      merchantName: 'Sarah K.',
      plan: 'Starter',
      aiUsage: '450K / 500K',
      aiUsageNumeric: 90.0,
      limitPattern: '90%',
      status: 'active',
      tokenCost: 18.00,
      createdAt: new Date('2026-05-12T12:00:00Z').toISOString(),
      updatedAt: new Date('2026-05-22T12:00:00Z').toISOString()
    },
    {
      id: 'MRCH-904',
      name: '数码配件专卖店',
      merchantName: 'Takashi N.',
      plan: 'Pro',
      aiUsage: '1.2M / 2M',
      aiUsageNumeric: 60.0,
      limitPattern: '60%',
      status: 'active',
      tokenCost: 48.00,
      createdAt: new Date('2026-05-13T12:00:00Z').toISOString(),
      updatedAt: new Date('2026-05-23T12:00:00Z').toISOString()
    },
    {
      id: 'MRCH-905',
      name: '户外运动装备店',
      merchantName: 'Elena Rostova',
      plan: 'Starter',
      aiUsage: '520K / 500K',
      aiUsageNumeric: 104.0,
      limitPattern: '超限',
      status: 'suspended',
      tokenCost: 24.50,
      createdAt: new Date('2026-05-14T12:00:00Z').toISOString(),
      updatedAt: new Date('2026-05-24T12:00:00Z').toISOString()
    }
  ];

  const initialProducts = [
    {
      id: 'prod_1',
      title: 'Minimalist Oak Lamp',
      description: 'Soft ambient tabletop glow matching modern workspaces.',
      price: 129.00,
      sku: 'COZY-LAMP-01',
      category: 'Lighting',
      stock: 45,
      sales: 5,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80',
      merchantId: 'MRCH-903',
      createdAt: new Date('2026-05-15T12:00:00Z').toISOString(),
      updatedAt: new Date('2026-05-25T12:00:00Z').toISOString()
    },
    {
      id: 'prod_2',
      title: 'Sandalwood Organics Soy Candle',
      description: 'Rich woody aromatic wax hand-poured with real sandalwood oil.',
      price: 24.00,
      sku: 'SND-CNDLE-09',
      category: 'Accessories',
      stock: 120,
      sales: 42,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1603006905393-0d5651bfef25?w=600&auto=format&fit=crop&q=80',
      merchantId: 'MRCH-903',
      createdAt: new Date('2026-05-15T13:00:00Z').toISOString(),
      updatedAt: new Date('2026-05-25T13:00:00Z').toISOString()
    },
    {
      id: 'prod_3',
      title: 'Ergonomic Tension Core Mesh Chair',
      description: 'Full comfort backrest with precision lumbar pressure adjustments.',
      price: 349.00,
      sku: 'ERG-CHAIR-88',
      category: 'Office',
      stock: 18,
      sales: 12,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=80',
      merchantId: 'MRCH-901',
      createdAt: new Date('2026-05-16T12:00:00Z').toISOString(),
      updatedAt: new Date('2026-05-26T12:00:00Z').toISOString()
    }
  ];

  const initialOrders = [
    {
      id: 'ord_1',
      orderId: 'ORD-2018-8001',
      customerId: 'cust_901',
      status: 'Delivered',
      amount: 153.00,
      date: '2018-11-20T14:30:00Z',
      city: 'Vianopolis',
      merchantId: 'MRCH-903',
      createdAt: '2018-11-20T14:30:00Z'
    },
    {
      id: 'ord_2',
      orderId: 'ORD-2018-8002',
      customerId: 'cust_902',
      status: 'Processing',
      amount: 129.00,
      date: '2018-12-05T09:15:00Z',
      city: 'Vianopolis',
      merchantId: 'MRCH-903',
      createdAt: '2018-12-05T09:15:00Z'
    },
    {
      id: 'ord_3',
      orderId: 'ORD-2017-7001',
      customerId: 'cust_903',
      status: 'Delivered',
      amount: 349.00,
      date: '2017-06-15T18:00:00Z',
      city: 'Anapolis',
      merchantId: 'MRCH-901',
      createdAt: '2017-06-15T18:00:00Z'
    },
    {
      id: 'ord_4',
      orderId: 'ORD-2018-9004',
      customerId: 'cust_904',
      status: 'Delayed',
      amount: 48.00,
      date: '2018-10-10T11:45:00Z',
      city: 'São Paulo',
      merchantId: 'MRCH-903',
      createdAt: '2018-10-10T11:45:00Z'
    }
  ];

  const initialAgents = [
    {
      id: 'marketing-agent',
      name: 'marketing',
      displayName: '营销助理',
      status: 'idle',
      model: 'gemini-2.5-flash',
      taskCount: 142,
      memory: '14.2 MB',
      tools: ['create-discount-code', 'generate-copywriting', 'simulate-ctr', 'send-newsletter'],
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
    },
    {
      id: 'product-agent',
      name: 'product',
      displayName: '商品助理',
      status: 'idle',
      model: 'gemini-2.5-flash',
      taskCount: 94,
      memory: '42.1 MB',
      tools: ['scrape-supplier-catalog', 'auto-generate-tags', 'optimize-images', 'sync-inventory'],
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
    }
  ];

  const initialTenants = initialMerchants.map(m => ({
    id: m.id,
    name: m.name,
    merchantName: m.merchantName,
    plan: m.plan,
    aiUsage: m.aiUsageNumeric,
    aiUsageDisplay: m.aiUsage,
    limitPattern: m.limitPattern,
    status: m.status,
    tokenCost: m.tokenCost,
    lastActivity: new Date().toISOString()
  }));

  db = {
    merchants: initialMerchants,
    products: initialProducts,
    orders: initialOrders,
    agents: initialAgents,
    tenants: initialTenants,
    tasks: [],
    events: []
  };
}

// Seed on server boot
seedDatabase();

// 中间件
app.use(cors());
app.use(express.json());

// ==================== 统一 API 路由 ====================

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', unified: true, port: PORT });
});

// 获取完整数据库状态
app.get('/api/db', (req, res) => {
  res.json(db);
});

// Sync complete MOCK_DB from clients
app.post('/api/db/sync', (req, res) => {
  const { merchants, products, orders, agents, tenants } = req.body;
  if (Array.isArray(merchants)) db.merchants = merchants;
  if (Array.isArray(products)) db.products = products;
  if (Array.isArray(orders)) db.orders = orders;
  if (Array.isArray(agents)) db.agents = agents;
  if (Array.isArray(tenants)) db.tenants = tenants;
  res.json({ success: true, db });
});

// 重置数据库
app.post('/api/db/reset', (req, res) => {
  seedDatabase();
  res.json({ success: true, db });
});

// ==================== Merchants (商户平台) ====================
app.get('/api/merchants', (req, res) => {
  res.json(db.merchants);
});

app.post('/api/merchants', (req, res) => {
  const item = {
    ...req.body,
    id: req.body.id || `MRCH-${Date.now()}`,
    createdAt: req.body.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  db.merchants.push(item);
  res.json(item);
});

app.put('/api/merchants/:id', (req, res) => {
  const index = db.merchants.findIndex(m => m.id === req.params.id);
  if (index !== -1) {
    db.merchants[index] = {
      ...db.merchants[index],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    res.json(db.merchants[index]);
  } else {
    res.status(404).json({ error: 'Merchant not found' });
  }
});

app.delete('/api/merchants/:id', (req, res) => {
  const index = db.merchants.findIndex(m => m.id === req.params.id);
  if (index !== -1) {
    const deleted = db.merchants.splice(index, 1);
    res.json({ success: true, deleted: deleted[0] });
  } else {
    res.status(404).json({ error: 'Merchant not found' });
  }
});

// ==================== Products (商品管理) ====================
app.get('/api/products', (req, res) => {
  const merchantId = req.query.merchantId as string;
  if (merchantId) {
    res.json(db.products.filter(p => p.merchantId === merchantId));
  } else {
    res.json(db.products);
  }
});

app.post('/api/products', (req, res) => {
  const product = {
    ...req.body,
    id: req.body.id || `PROD-${Date.now()}`,
    createdAt: req.body.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  db.products.push(product);
  res.json(product);
});

app.put('/api/products/:id', (req, res) => {
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index !== -1) {
    db.products[index] = {
      ...db.products[index],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    res.json(db.products[index]);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.delete('/api/products/:id', (req, res) => {
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index !== -1) {
    db.products.splice(index, 1);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// ==================== Orders (订单运作) ====================
app.get('/api/orders', (req, res) => {
  const merchantId = req.query.merchantId as string;
  if (merchantId) {
    res.json(db.orders.filter(o => o.merchantId === merchantId));
  } else {
    res.json(db.orders);
  }
});

app.post('/api/orders', (req, res) => {
  const order = {
    ...req.body,
    id: req.body.id || `ORD-${Date.now()}`,
    createdAt: req.body.createdAt || new Date().toISOString(),
    date: req.body.date || new Date().toISOString()
  };
  db.orders.push(order);
  res.json(order);
});

app.put('/api/orders/:id', (req, res) => {
  const index = db.orders.findIndex(o => o.id === req.params.id);
  if (index !== -1) {
    db.orders[index] = {
      ...db.orders[index],
      ...req.body
    };
    res.json(db.orders[index]);
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});

app.delete('/api/orders/:id', (req, res) => {
  const index = db.orders.findIndex(o => o.id === req.params.id);
  if (index !== -1) {
    db.orders.splice(index, 1);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});

// ==================== Tenants (平台多租户) ====================
app.get('/api/tenants', (req, res) => {
  res.json(db.tenants);
});

app.post('/api/tenants', (req, res) => {
  const tenant = {
    ...req.body,
    id: req.body.id || `TENANT-${Date.now()}`,
    lastActivity: new Date().toISOString()
  };
  db.tenants.push(tenant);
  
  // Keep merchants list synced with tenants is a smart fallback
  const merchantExists = db.merchants.some(m => m.id === tenant.id);
  if (!merchantExists) {
    db.merchants.push({
      id: tenant.id,
      name: tenant.name,
      merchantName: tenant.merchantName,
      plan: tenant.plan,
      aiUsage: tenant.aiUsageDisplay || `${tenant.aiUsage}M`,
      aiUsageNumeric: tenant.aiUsage,
      limitPattern: tenant.limitPattern,
      status: tenant.status === 'suspended' || tenant.status === 'Suspended' ? 'suspended' : 'active',
      tokenCost: tenant.tokenCost || 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }

  res.json(tenant);
});

app.put('/api/tenants/:id', (req, res) => {
  const index = db.tenants.findIndex(t => t.id === req.params.id);
  if (index !== -1) {
    db.tenants[index] = {
      ...db.tenants[index],
      ...req.body,
      lastActivity: new Date().toISOString()
    };

    // Sync to merchants as well
    const mIndex = db.merchants.findIndex(m => m.id === req.params.id);
    if (mIndex !== -1) {
      db.merchants[mIndex] = {
        ...db.merchants[mIndex],
        name: req.body.name !== undefined ? req.body.name : db.merchants[mIndex].name,
        merchantName: req.body.merchantName !== undefined ? req.body.merchantName : db.merchants[mIndex].merchantName,
        plan: req.body.plan !== undefined ? req.body.plan : db.merchants[mIndex].plan,
        aiUsageNumeric: req.body.aiUsage !== undefined ? req.body.aiUsage : db.merchants[mIndex].aiUsageNumeric,
        aiUsage: req.body.aiUsageDisplay !== undefined ? req.body.aiUsageDisplay : db.merchants[mIndex].aiUsage,
        limitPattern: req.body.limitPattern !== undefined ? req.body.limitPattern : db.merchants[mIndex].limitPattern,
        status: req.body.status !== undefined ? (req.body.status === 'Suspended' || req.body.status === 'suspended' ? 'suspended' : 'active') : db.merchants[mIndex].status,
        tokenCost: req.body.tokenCost !== undefined ? req.body.tokenCost : db.merchants[mIndex].tokenCost,
        updatedAt: new Date().toISOString()
      };
    }

    res.json(db.tenants[index]);
  } else {
    res.status(404).json({ error: 'Tenant not found' });
  }
});

app.delete('/api/tenants/:id', (req, res) => {
  const index = db.tenants.findIndex(t => t.id === req.params.id);
  if (index !== -1) {
    db.tenants.splice(index, 1);
    
    // Delete from merchants too
    const mIndex = db.merchants.findIndex(m => m.id === req.params.id);
    if (mIndex !== -1) {
      db.merchants.splice(mIndex, 1);
    }

    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Tenant not found' });
  }
});

// ==================== 启动服务器 ====================
app.listen(PORT, () => {
  console.log(`🚀 Unified API Server up and seeded on port ${PORT}`);
});
