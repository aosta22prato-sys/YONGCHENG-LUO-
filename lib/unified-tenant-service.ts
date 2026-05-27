import { UnifiedTenant, convertMerchantStoreToUnified, convertTenantToUnified } from './shared-types';
import { MerchantStore } from './types';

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
  private config: TenantDataSyncConfig;
  private subscribers: Set<(tenants: UnifiedTenant[]) => void> = new Set();

  constructor(config: TenantDataSyncConfig = DEFAULT_CONFIG) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.syncFromApi();
    if (typeof window !== 'undefined') {
      setInterval(() => {
        this.syncFromApi();
      }, this.config.syncInterval || 30000);
    }
  }

  async syncFromApi(): Promise<void> {
    if (typeof window === 'undefined') return;
    try {
      const resp = await fetch('/api/tenants');
      const json = await resp.json();
      if (json.success && json.data) {
        this.tenants.clear();
        json.data.forEach((t: UnifiedTenant) => {
          this.tenants.set(t.id, t);
        });
        this.notifySubscribers();
      }
    } catch (e) {
      console.error('Failed to sync tenants from server API', e);
    }
  }

  private notifySubscribers() {
    const tenants = this.getAllTenants();
    this.subscribers.forEach(cb => {
      try {
        cb(tenants);
      } catch (err) {
        console.error('Subscriber callback error:', err);
      }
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
      body: JSON.stringify(tenant),
    })
    .then(r => r.json())
    .then(res => {
      if (res.success) this.syncFromApi();
    })
    .catch(e => console.error('Error adding tenant:', e));
  }

  updateTenant(id: string, updates: Partial<UnifiedTenant>): void {
    const existing = this.tenants.get(id);
    if (existing) {
      const updated = { ...existing, ...updates };
      this.tenants.set(id, updated);
      this.notifySubscribers();

      fetch('/api/tenants', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates }),
      })
      .then(r => r.json())
      .then(res => {
        if (res.success) this.syncFromApi();
      })
      .catch(e => console.error('Error updating tenant:', e));
    }
  }

  deleteTenant(id: string): void {
    this.tenants.delete(id);
    this.notifySubscribers();

    fetch(`/api/tenants?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
    .then(r => r.json())
    .then(res => {
      if (res.success) this.syncFromApi();
    })
    .catch(e => console.error('Error deleting tenant:', e));
  }

  importFromMerchantStores(merchants: MerchantStore[]): void {
    merchants.forEach(m => {
      const unified = convertMerchantStoreToUnified(m);
      this.tenants.set(unified.id, unified);
      fetch('/api/tenants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(unified),
      }).catch(e => console.error('Error auto-importing merchant to api', e));
    });
    this.notifySubscribers();
  }

  importFromAdminsTenants(tenants: any[]): void {
    tenants.forEach(t => {
      const unified = convertTenantToUnified(t);
      this.tenants.set(unified.id, unified);
      fetch('/api/tenants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(unified),
      }).catch(e => console.error('Error auto-importing tenant to api', e));
    });
    this.notifySubscribers();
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
