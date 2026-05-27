export interface CrossAppNavigationConfig {
  admincBaseUrl: string;
  adminsBaseUrl: string;
  defaultPort?: number;
}

export const DEFAULT_NAV_CONFIG: CrossAppNavigationConfig = {
  admincBaseUrl: '/',
  adminsBaseUrl: '/admins',
  defaultPort: 3000
};

export function getAdminUrl(tenantId?: string): string {
  if (tenantId) {
    return `${DEFAULT_NAV_CONFIG.adminsBaseUrl}?tenant=${tenantId}`;
  }
  return DEFAULT_NAV_CONFIG.adminsBaseUrl;
}

export function getPlatformUrl(): string {
  return DEFAULT_NAV_CONFIG.admincBaseUrl;
}

export function navigateToPlatform(newTab: boolean = false) {
  const url = getPlatformUrl();
  if (newTab) {
    window.open(url, '_blank', 'noopener,noreferrer');
  } else {
    window.location.href = url;
  }
}

export function navigateToAdmins(tenantId?: string, newTab: boolean = true) {
  const url = getAdminUrl(tenantId);
  if (newTab) {
    window.open(url, '_blank', 'noopener,noreferrer');
  } else {
    window.location.href = url;
  }
}

export function getTenantFromUrl(): string | null {
  const params = new URLSearchParams(window.location.search);
  return params.get('tenant');
}

export function formatTenantId(tenantId: string): string {
  if (!tenantId) return '';
  return tenantId.toUpperCase();
}
