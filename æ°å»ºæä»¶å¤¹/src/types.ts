export interface AgentInfo {
  id: string;
  name: string;
  status: 'idle' | 'executing' | 'paused' | 'error';
  model: string;
  taskCount: number;
  memory: string;
  tools: string[];
  logs: string[];
}

export interface BullQueue {
  name: string;
  waiting: number;
  active: number;
  completed: number;
  failed: number;
  jobs: BullJob[];
}

export interface BullJob {
  id: string;
  name: string;
  status: 'waiting' | 'active' | 'completed' | 'failed' | 'retrying';
  payload: string;
  timestamp: string;
}

export interface RuntimeActionLog {
  id: string;
  timestamp: string;
  action: string;
  payload: string;
  merchantId: string;
  status: 'success' | 'executing' | 'failed' | 'rollback';
  executor: string;
}

export interface MerchantStore {
  id: string;
  name: string;
  merchantName: string;
  plan: 'Starter' | 'Pro' | 'Enterprise';
  aiUsage: string;
  limitPattern: string;
  subscriptionStatus: 'active' | 'suspended';
  tokenCost: number;
}

export interface Product {
  id: string;
  name?: string;
  price?: number;
  description?: string;
  image?: string;
  category?: string;
  stock?: number;
  
  title?: string;
  subtitle?: string;
  handle?: string;
  inventory_quantity?: number;
  thumbnail?: string;
  created_at?: string;
}

export interface Category {
  id: string;
  name: string;
  slug?: string;
  handle?: string;
}

export interface Order {
  id: string;
  merchantId?: string;
  customerName?: string;
  total?: number;
  status?: string;
  date?: string;
  items?: any[];
  
  created_at?: string;
  customer_name?: string;
  customer_email?: string;
  address?: any;
}

export interface ApiLog {
  id: string;
  timestamp: string;
  method: string;
  path: string;
  status: number;
  latency: string;
  payload?: string;
  
  endpoint?: string;
  response?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  name: string;
  
  product?: Product;
}
