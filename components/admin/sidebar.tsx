'use client';

import { 
  LayoutDashboard, 
  Users, 
  Store, 
  Bot, 
  FileText, 
  CreditCard, 
  BarChart3, 
  Settings,
  ChevronDown,
  ListTodo,
  Cpu,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import type { ActiveTab } from '@/lib/types';
import { SyncStatusIndicator } from '@/components/ui/sync-status-indicator';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

const menuItems = [
  { id: 'dashboard' as ActiveTab, label: '概览', icon: LayoutDashboard },
  { id: 'merchants' as ActiveTab, label: '商户', icon: Users },
  { id: 'stores' as ActiveTab, label: '店铺', icon: Store },
  { id: 'agents' as ActiveTab, label: '助理', icon: Bot },
  { id: 'queues' as ActiveTab, label: '队列', icon: ListTodo },
  { id: 'templates' as ActiveTab, label: '模板库', icon: Layers },
  { id: 'logs' as ActiveTab, label: '日志', icon: FileText },
  { id: 'runtime' as ActiveTab, label: 'Runtime', icon: Cpu },
  { id: 'billing' as ActiveTab, label: '账单', icon: CreditCard },
  { id: 'analytics' as ActiveTab, label: '分析', icon: BarChart3 },
  { id: 'settings' as ActiveTab, label: '设置', icon: Settings },
];

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside className="w-[240px] h-screen flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border shrink-0">
      <div className="h-14 flex items-center px-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-white text-sidebar flex items-center justify-center font-bold text-sm">
            S
          </div>
          <div>
            <h1 className="text-sm font-semibold text-white">Studio</h1>
            <p className="text-[10px] text-sidebar-foreground/60">管理后台</p>
          </div>
        </div>
      </div>

      <div className="px-3 py-3">
        <button className="w-full flex items-center justify-between px-3 py-2 rounded-md bg-sidebar-accent text-sm text-sidebar-foreground hover:bg-sidebar-accent/80 transition-colors">
          <span className="truncate">默认工作区</span>
          <ChevronDown className="h-4 w-4 shrink-0 opacity-60" />
        </button>
      </div>

      {/* 快捷跨端导航 */}
      <div className="px-3 pb-3 pt-1 border-b border-sidebar-border/10 space-y-2">
        <p className="px-3 text-[10px] font-bold text-gray-400/50 uppercase tracking-widest">环境通道 (内置沙箱)</p>
        <div className="grid grid-cols-2 gap-2 px-1">
          <div 
            id="sidebar-jump-admins-btn"
            onClick={() => setActiveTab('merchant_live')}
            className={`relative flex flex-col items-center justify-center p-2 rounded-lg border text-xs cursor-pointer transition-all ${
              activeTab === 'merchant_live'
                ? 'bg-green-500/25 border-green-500 text-green-300'
                : 'bg-green-500/10 border-green-500/20 text-green-400 hover:bg-green-500/20'
            }`}
          >
            <span className="font-semibold text-[11px] truncate">商家客户端</span>
            <span className="text-[9px] text-green-500/60 mt-0.5 truncate">Client Admin</span>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                window.open('/admins/index.html', '_blank', 'noopener,noreferrer');
              }}
              title="物理新窗口打开"
              className="absolute top-1 right-1 p-0.5 rounded hover:bg-white/10 text-green-400 cursor-pointer"
            >
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
          
          <div 
            id="sidebar-jump-storefront-btn"
            onClick={() => setActiveTab('storefront_live')}
            className={`relative flex flex-col items-center justify-center p-2 rounded-lg border text-xs cursor-pointer transition-all ${
              activeTab === 'storefront_live'
                ? 'bg-blue-500/25 border-blue-500 text-blue-300'
                : 'bg-blue-500/10 border-blue-500/20 text-blue-400 hover:bg-blue-500/20'
            }`}
          >
            <span className="font-semibold text-[11px] truncate">前端商城</span>
            <span className="text-[9px] text-blue-500/60 mt-0.5 truncate">Aesop Front</span>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                window.open('/admins/index.html?tab=home', '_blank', 'noopener,noreferrer');
              }}
              title="物理新窗口打开"
              className="absolute top-1 right-1 p-0.5 rounded hover:bg-white/10 text-blue-400 cursor-pointer"
            >
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-2 overflow-y-auto sidebar-scroll">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTab(item.id);
                  }}
                  className={`admin-action-btn pointer-events-auto z-50 w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                    isActive 
                      ? 'bg-white text-sidebar font-medium' 
                      : 'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="px-3 py-2 mt-auto border-t border-sidebar-border/10">
        <SyncStatusIndicator />
      </div>

      <div className="p-3 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="h-8 w-8 rounded-full bg-sidebar-accent flex items-center justify-center text-xs font-medium text-white">
            管
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">管理员</p>
            <p className="text-[10px] text-sidebar-foreground/60 truncate">admin@studio.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
