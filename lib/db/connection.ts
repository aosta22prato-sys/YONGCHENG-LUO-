import { Database, Merchant, Product, Order, Agent } from './schema';

class DatabaseService {
  private db: Database = {
    merchants: [],
    products: [],
    orders: [],
    agents: [],
  };
  private subscribers: Set<() => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined') {
      this.syncFromApi().then(() => {
        if (!this.db.merchants.length) {
          this.reset();
        }
      });
    }
  }

  async syncFromApi(): Promise<void> {
    try {
      const resp = await fetch('/api/db');
      const json = await resp.json();
      if (json.success && json.data) {
        this.db = json.data;
        this.notifySubscribers();
      }
    } catch (e) {
      console.error('Failed to load database from Prisma API', e);
    }
  }

  private notifySubscribers(): void {
    this.subscribers.forEach(cb => {
      try { cb(); } catch(e) { console.error(e); }
    });
  }

  subscribe(callback: () => void): () => void {
    this.subscribers.add(callback);
    // Trigger callback immediately for initial sync hydration
    try { callback(); } catch(e) {}
    return () => { this.subscribers.delete(callback); };
  }

  getMerchants(): Merchant[] {
    return [...this.db.merchants];
  }

  getMerchantById(id: string): Merchant | undefined {
    return this.db.merchants.find(m => m.id === id);
  }

  addMerchant(merchant: Omit<Merchant, 'createdAt' | 'updatedAt'>): Merchant {
    const now = new Date().toISOString();
    const newMerchant: Merchant = {
      ...merchant,
      createdAt: now,
      updatedAt: now
    };
    
    // Optimistic local update
    this.db.merchants.push(newMerchant);
    this.notifySubscribers();

    // Persistent API call
    fetch('/api/merchants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newMerchant),
    })
    .then(r => r.json())
    .then(res => {
      if (res.success) this.syncFromApi();
    })
    .catch(e => console.error('Persist merchant error', e));

    return newMerchant;
  }

  updateMerchant(id: string, updates: Partial<Omit<Merchant, 'id' | 'createdAt'>>): Merchant | undefined {
    const index = this.db.merchants.findIndex(m => m.id === id);
    if (index !== -1) {
      const updatedMerchant = {
        ...this.db.merchants[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      
      // Optimistic local update
      this.db.merchants[index] = updatedMerchant;
      this.notifySubscribers();

      // Persistent API call
      fetch('/api/merchants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates }),
      })
      .then(r => r.json())
      .then(res => {
        if (res.success) this.syncFromApi();
      })
      .catch(e => console.error('Update merchant error', e));

      return updatedMerchant;
    }
    return undefined;
  }

  getProducts(merchantId?: string): Product[] {
    if (merchantId) {
      return this.db.products.filter(p => p.merchantId === merchantId);
    }
    return [...this.db.products];
  }

  getOrders(merchantId?: string): Order[] {
    if (merchantId) {
      return this.db.orders.filter(o => o.merchantId === merchantId);
    }
    return [...this.db.orders];
  }

  getAgents(merchantId?: string): Agent[] {
    if (merchantId) {
      return this.db.agents.filter(a => a.merchantId === merchantId || !a.merchantId);
    }
    return [...this.db.agents];
  }

  addProduct(product: Omit<Product, 'createdAt' | 'updatedAt'>): Product {
    const now = new Date().toISOString();
    const newProduct: Product = {
      ...product,
      createdAt: now,
      updatedAt: now
    };

    // Optimistic local update
    this.db.products.push(newProduct);
    this.notifySubscribers();

    // Persistent API call
    fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    })
    .then(r => r.json())
    .then(res => {
      if (res.success) this.syncFromApi();
    })
    .catch(e => console.error('Persist product error', e));

    return newProduct;
  }

  addOrder(order: Omit<Order, 'createdAt'>): Order {
    const now = new Date().toISOString();
    const newOrder: Order = {
      ...order,
      createdAt: now
    };

    // Optimistic local update
    this.db.orders.push(newOrder);
    this.notifySubscribers();

    // Persistent API call
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newOrder),
    })
    .then(r => r.json())
    .then(res => {
      if (res.success) this.syncFromApi();
    })
    .catch(e => console.error('Persist order error', e));

    return newOrder;
  }

  reset(): void {
    fetch('/api/db', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'reset' }),
    })
    .then(r => r.json())
    .then(res => {
      if (res.success) {
        this.syncFromApi();
      }
    })
    .catch(e => console.error('Reset seed database error', e));
  }

  export(): Database {
    return { ...this.db };
  }
}

export const db = new DatabaseService();
