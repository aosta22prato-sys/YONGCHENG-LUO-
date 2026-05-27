export interface UnifiedTenant {
  id: string;
  name: string;
  merchantName: string;
  plan: 'Starter' | 'Pro' | 'Enterprise' | 'Growth' | 'Free';
  aiUsage: number;
  aiUsageDisplay?: string;
  limitPattern: string;
  status: 'active' | 'suspended' | 'Healthy' | 'Degraded';
  tokenCost: number;
  gmv?: number;
  orderCount?: number;
  runtimeStatus?: 'Healthy' | 'Suspended' | 'Degraded';
  riskStatus?: 'Safe' | 'Warning' | 'High Risk';
  lastActivity?: string;
}

export interface TenantDataSyncConfig {
  syncInterval?: number;
  enableLocalStorage?: boolean;
  localStorageKey?: string;
}

const DEFAULT_CONFIG: TenantDataSyncConfig = {
  syncInterval: 30000,
  enableLocalStorage: true,
  localStorageKey: 'unified_tenants_cache'
};

class UnifiedTenantService {
  private tenants: Map<string, UnifiedTenant> = new Map();
  private subscribers: Set<(tenants: UnifiedTenant[]) => void> = new Set();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    if (typeof window !== 'undefined') {
      fetch('/api/tenants')
        .then(r => r.json())
        .then(res => {
          if (res.success && Array.isArray(res.data)) {
            this.tenants.clear();
            res.data.forEach((t: any) => {
              const unified: UnifiedTenant = {
                id: t.id,
                name: t.name,
                merchantName: t.merchantName,
                plan: t.plan,
                aiUsage: t.aiUsage || 0,
                aiUsageDisplay: t.aiUsageDisplay,
                limitPattern: t.limitPattern,
                status: t.status === 'suspended' ? 'Suspended' : 'Healthy',
                tokenCost: t.tokenCost,
              };
              this.tenants.set(t.id, unified);
            });
            this.notifySubscribers();
          }
        })
        .catch(e => console.error('Failed to load tenants from Prisma /api/tenants', e));
    }
  }

  private notifySubscribers() {
    const tenants = this.getAllTenants();
    this.subscribers.forEach(cb => {
      try { cb(tenants); } catch(err) { console.error('Subscription callback error:', err); }
    });
  }

  subscribe(callback: (tenants: UnifiedTenant[]) => void): () => void {
    this.subscribers.add(callback);
    callback(this.getAllTenants());
    return () => this.subscribers.delete(callback);
  }

  getAllTenants(): UnifiedTenant[] {
    return Array.from(this.tenants.values());
  }

  getTenantById(id: string): UnifiedTenant | undefined {
    return this.tenants.get(id);
  }

  addTenant(tenant: UnifiedTenant): void {
    this.tenants.set(tenant.id, tenant);
    this.notifySubscribers();

    fetch('/api/tenants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: tenant.id,
        name: tenant.name,
        merchantName: tenant.merchantName,
        plan: tenant.plan,
        aiUsageDisplay: tenant.aiUsageDisplay || `${tenant.aiUsage}M`,
        aiUsage: tenant.aiUsage,
        limitPattern: tenant.limitPattern,
        status: tenant.status === 'Suspended' ? 'suspended' : 'active',
        tokenCost: tenant.tokenCost,
      }),
    })
    .catch(e => console.error('Add tenant error', e));
  }

  updateTenant(id: string, updates: Partial<UnifiedTenant>): void {
    const existing = this.tenants.get(id);
    if (existing) {
      const updated = { ...existing, ...updates };
      this.tenants.set(id, updated);
      this.notifySubscribers();

      const payload: any = { id };
      if (updates.name !== undefined) payload.name = updates.name;
      if (updates.merchantName !== undefined) payload.merchantName = updates.merchantName;
      if (updates.plan !== undefined) payload.plan = updates.plan;
      if (updates.aiUsageDisplay !== undefined) payload.aiUsageDisplay = updates.aiUsageDisplay;
      if (updates.aiUsage !== undefined) payload.aiUsage = updates.aiUsage;
      if (updates.limitPattern !== undefined) payload.limitPattern = updates.limitPattern;
      if (updates.status !== undefined) {
        payload.status = updates.status === 'Suspended' ? 'suspended' : 'active';
      }
      if (updates.tokenCost !== undefined) payload.tokenCost = updates.tokenCost;

      fetch('/api/tenants', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      .catch(e => console.error('Update tenant error', e));
    }
  }

  deleteTenant(id: string): void {
    this.tenants.delete(id);
    this.notifySubscribers();
    
    fetch(`/api/tenants?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
    .catch(e => console.error('Delete tenant error', e));
  }

  clearAll(): void {
    this.tenants.clear();
    this.notifySubscribers();
  }
}

export const tenantService = new UnifiedTenantService();

export function useTenantService() {
  return tenantService;
}
