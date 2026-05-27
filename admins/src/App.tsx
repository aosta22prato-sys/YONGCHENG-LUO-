import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Database, 
  Users, 
  Tag, 
  Globe, 
  Palette, 
  BarChart3, 
  Settings, 
  Cpu,
  ArrowLeft,
  Search,
  Send,
  Bot,
  User,
  Plus,
  MoreHorizontal,
  Home,
  Layers
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from './lib/utils';
import { 
  sendMessageToAgentStream, 
  ChatMessage, 
  MOCK_DB, 
  AgentStep,
  subscribeToDbChanges,
  notifyDbChanged
} from './services/gemini';
import { Product, Order, Review, MarketingCampaign, StoreTheme, Customer, Tenant, AIRuntimeTask, PlatformEvent } from './types';

import HomeStorefrontView from './components/HomeStorefrontView';
import ProductsCatalogView from './components/ProductsCatalogView';
import OrdersRegistryView from './components/OrdersRegistryView';
import CustomersCoreView from './components/CustomersCoreView';
import MarketingCopyView from './components/MarketingCopyView';
import { TranslationsHub } from './components/TranslationsHub';
import ThemeCustomizerView from './components/ThemeCustomizerView';
import AnalyticsReportView from './components/AnalyticsReportView';
import { SuperAdminControlView } from './components/SuperAdminControlView';
import { navigateToPlatform } from './lib/cross-app-navigation';

function getInitialCustomers(orders: Order[]): Customer[] {
  const map = new Map<string, Customer>();
  orders.forEach(o => {
    if (!map.has(o.customer_id)) {
      map.set(o.customer_id, {
        id: o.customer_id,
        email: `${o.customer_id.substring(0, 8)}@store.com`,
        ordersCount: 0,
        totalSpent: 0,
        city: o.city,
        lastOrderDate: o.date,
        segment: 'Dormant'
      });
    }
    const c = map.get(o.customer_id)!;
    c.ordersCount += 1;
    c.totalSpent += Number(o.amount || 0);
    if (new Date(o.date) > new Date(c.lastOrderDate)) {
      c.lastOrderDate = o.date;
    }
  });

  return Array.from(map.values()).map(c => {
    let segment: 'High Value' | 'Active' | 'At Risk' | 'Dormant' = 'Dormant';
    if (c.totalSpent > 150) segment = 'High Value';
    else if (c.totalSpent > 80) segment = 'Active';
    else if (c.totalSpent > 30) segment = 'At Risk';
    return { ...c, segment };
  });
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [adminMode, setAdminMode] = useState<'merchant' | 'platform'>('merchant');
  const [impersonatingTenant, setImpersonatingTenant] = useState<string | null>(null);
  const [language, setLanguage] = useState<'CN' | 'EN'>('CN');
  const aiInputRef = useRef<HTMLTextAreaElement>(null);

  const tTab = (id: string, def: string) => {
    if (language === 'CN') {
      const cnMap: Record<string, string> = {
        'home': '概览',
        'products': '商品',
        'orders': '订单',
        'customers': '客户',
        'marketing': '营销',
        'translations': '翻译',
        'theme': '主题',
        'templates': '模板库',
        'analytics': '分析',
        'platform_control': '平台管理'
      };
      return cnMap[id] || def;
    }
    return def;
  };

  const [dbState, setDbState] = useState({
    products: [...MOCK_DB.products] as Product[],
    orders: [...MOCK_DB.orders] as Order[],
    campaigns: [...MOCK_DB.campaigns] as MarketingCampaign[],
    theme: { ...MOCK_DB.theme } as StoreTheme,
    reviews: [...MOCK_DB.reviews] as Review[],
    reports: [...MOCK_DB.reports],
    dashboards: [...MOCK_DB.dashboards],
    tenants: [...MOCK_DB.tenants] as Tenant[],
    tasks: [...MOCK_DB.tasks] as AIRuntimeTask[],
    events: [...MOCK_DB.events] as PlatformEvent[]
  });

  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [agentSteps, setAgentSteps] = useState<AgentStep[]>([]);
  const [streamingText, setStreamingText] = useState("");
  const [aiSidebarOpen, setAiSidebarOpen] = useState(true);
  const [chatInput, setChatInput] = useState("");
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = subscribeToDbChanges(() => {
      setDbState({
        products: [...MOCK_DB.products],
        orders: [...MOCK_DB.orders],
        campaigns: [...MOCK_DB.campaigns],
        theme: { ...MOCK_DB.theme },
        reviews: [...MOCK_DB.reviews],
        reports: [...MOCK_DB.reports],
        dashboards: [...MOCK_DB.dashboards],
        tenants: [...MOCK_DB.tenants],
        tasks: [...MOCK_DB.tasks],
        events: [...MOCK_DB.events]
      });
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, streamingText, isProcessing]);

  const handleSendMessage = async (msg: string) => {
    if (!msg.trim() || isProcessing) return;
    setAiSidebarOpen(true);
    setIsProcessing(true);
    setStreamingText("");
    setAgentSteps([]);
    try {
      await sendMessageToAgentStream(history, msg, (data) => {
        if (data.isDone) {
          setHistory(data.history);
          setIsProcessing(false);
          setStreamingText("");
        } else {
          setHistory(data.history);
          setAgentSteps(data.steps);
          setStreamingText(data.currentText);
        }
      });
    } catch (e) {
      console.error(e);
      setIsProcessing(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      aiInputRef.current?.focus();
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab');
      if (tabParam) {
        setActiveTab(tabParam);
        if (tabParam === 'platform_control') {
          setAdminMode('platform');
        } else {
          setAdminMode('merchant');
        }
      }
      const tenantParam = params.get('tenant') || params.get('tenantId');
      if (tenantParam) {
        setImpersonatingTenant(tenantParam);
      }
    }
  }, []);

  const getCurrencySymbol = () => {
    return language === 'CN' ? '¥' : '$';
  };

  const convert = (amountInUsd: number) => {
    const symbol = getCurrencySymbol();
    return `${symbol}${amountInUsd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const convertNoDecimals = (amountInUsd: number) => {
    const symbol = getCurrencySymbol();
    return `${symbol}${amountInUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
  };

  const customersList = useMemo(() => {
    return getInitialCustomers(dbState.orders);
  }, [dbState.orders]);

  const menuItems = [
    { id: 'home', label: '概览', icon: LayoutDashboard },
    { id: 'products', label: '商品', icon: ShoppingBag },
    { id: 'orders', label: '订单', icon: Database },
    { id: 'customers', label: '客户', icon: Users },
    { id: 'marketing', label: '营销', icon: Tag },
    { id: 'translations', label: '翻译', icon: Globe },
    { id: 'theme', label: '主题', icon: Palette },
    { id: 'templates', label: '模板库', icon: Layers },
    { id: 'analytics', label: '分析', icon: BarChart3 },
  ];

  const platformMenuItems = [
    { id: 'platform_control', label: '平台管理', icon: Cpu },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeStorefrontView 
            dbState={dbState} 
            handleAction={handleSendMessage} 
            setActiveTab={setActiveTab} 
            convert={convert}
            convertNoDecimals={convertNoDecimals}
            currencySymbol={getCurrencySymbol()}
            language={language}
            isLightMode={true}
          />
        );
      case 'products':
        return (
          <ProductsCatalogView 
            products={dbState.products} 
            onSendMessage={handleSendMessage}
            convert={convert}
            selectedCurrency={'USD'}
            currencySymbol={getCurrencySymbol()}
            translateText={() => ''}
            language={language}
          />
        );
      case 'orders':
        return (
          <OrdersRegistryView 
            orders={dbState.orders} 
            onSendMessage={handleSendMessage}
            convert={convert}
            language={language}
            selectedCurrency={'USD'}
            setSelectedCurrency={() => {}}
          />
        );
      case 'customers':
        return (
          <CustomersCoreView 
            customers={customersList} 
            onSendMessage={handleSendMessage}
            convert={convert}
            segmentsList={[]}
            setSegmentsList={() => {}}
            companiesList={[]}
            setCompaniesList={() => {}}
            language={language}
          />
        );
      case 'marketing':
        return (
          <MarketingCopyView 
            campaigns={dbState.campaigns} 
            onSendMessage={handleSendMessage}
            products={dbState.products}
            convert={convert}
            convertNoDecimals={convertNoDecimals}
            currencySymbol="$"
            language={language}
          />
        );
      case 'translations':
        return (
          <TranslationsHub 
            products={dbState.products}
            campaigns={dbState.campaigns}
            onSendMessage={handleSendMessage}
            translateText={() => ''}
            language={language}
          />
        );
      case 'theme':
        return (
          <ThemeCustomizerView 
            theme={dbState.theme} 
            onSendMessage={handleSendMessage}
            language={language}
          />
        );
      case 'templates':
        return (
          <div className="p-6 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-foreground">
                {language === 'CN' ? '模板库' : 'Template Library'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'CN' ? '选择和管理各种业务模板' : 'Select and manage various business templates'}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { id: 'product', name: '商品模板', desc: '快速创建商品的预设模板', icon: '📦' },
                { id: 'marketing', name: '营销文案', desc: '营销活动和广告文案模板', icon: '📢' },
                { id: 'email', name: '邮件模板', desc: '客户沟通邮件模板', icon: '📧' },
                { id: 'report', name: '报表模板', desc: '数据分析和报表模板', icon: '📊' },
                { id: 'landing', name: '落地页模板', desc: '店铺首页和落地页模板', icon: '🎨' },
                { id: 'invoice', name: '发票模板', desc: '财务和发票单据模板', icon: '📄' }
              ].map((template) => (
                <div 
                  key={template.id}
                  className="p-4 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors cursor-pointer"
                  onClick={() => handleSendMessage(`使用${template.name}`)}
                >
                  <div className="text-3xl mb-2">{template.icon}</div>
                  <h3 className="font-medium text-foreground">{template.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{template.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'analytics':
        return (
          <AnalyticsReportView 
            orders={dbState.orders} 
            products={dbState.products}
            reviews={dbState.reviews}
            reports={dbState.reports}
            dashboards={dbState.dashboards}
            onSendMessage={handleSendMessage}
            convert={convert}
            convertNoDecimals={convertNoDecimals}
            language={language}
          />
        );
      case 'platform_control':
        return (
          <SuperAdminControlView 
            tenants={dbState.tenants}
            tasks={dbState.tasks}
            events={dbState.events}
            onSendMessage={handleSendMessage}
            onImpersonate={(tenantName) => {
              setImpersonatingTenant(tenantName);
            }}
            impersonatingTenant={impersonatingTenant}
            language={language}
          />
        );
      default:
        return <HomeStorefrontView dbState={dbState} handleAction={handleSendMessage} setActiveTab={setActiveTab} convert={convert} convertNoDecimals={convertNoDecimals} currencySymbol="$" language={language} isLightMode={true} />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <div className="flex-1 flex overflow-hidden">
        <aside className="w-[240px] h-screen flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border shrink-0">
          <div className="h-14 flex items-center px-4 border-b border-sidebar-border">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-sidebar-primary text-sidebar flex items-center justify-center font-bold text-sm">
                A
              </div>
              <div>
                <h1 className="text-sm font-semibold text-sidebar-foreground">Admin</h1>
                <p className="text-[10px] text-sidebar-foreground/60">商户后台</p>
              </div>
            </div>
          </div>

          <div className="px-3 py-3">
            <div className="flex bg-sidebar-accent p-1 rounded-md">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setAdminMode('merchant');
                  setActiveTab('home');
                }}
                className={cn(
                  "admin-action-btn pointer-events-auto z-50 flex-1 text-center py-1.5 text-[11px] font-medium rounded-md transition-all",
                  adminMode === 'merchant'
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/60 hover:text-sidebar-foreground"
                )}
              >
                {language === 'CN' ? '商户' : 'Merchant'}
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setAdminMode('platform');
                  setActiveTab('platform_control');
                }}
                className={cn(
                  "admin-action-btn pointer-events-auto z-50 flex-1 text-center py-1.5 text-[11px] font-medium rounded-md transition-all",
                  adminMode === 'platform'
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/60 hover:text-sidebar-foreground"
                )}
              >
                {language === 'CN' ? '平台' : 'Platform'}
              </button>
            </div>
          </div>

          <nav className="flex-1 px-3 py-2 overflow-y-auto sidebar-scroll">
            <ul className="space-y-1">
              {(adminMode === 'merchant' ? menuItems : platformMenuItems).map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                
                return (
                  <li key={item.id}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveTab(item.id);
                      }}
                      className={cn(
                        "admin-action-btn pointer-events-auto z-50 w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                        isActive 
                          ? 'bg-sidebar-primary text-sidebar-primary-foreground font-medium' 
                          : 'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground'
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{tTab(item.id, item.label)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="p-3 border-t border-sidebar-border">
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="h-8 w-8 rounded-full bg-sidebar-accent flex items-center justify-center text-xs font-medium text-sidebar-foreground">
                商
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">商户用户</p>
                <p className="text-[10px] text-sidebar-foreground/60 truncate">merchant@store.com</p>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto bg-muted/30">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => navigateToPlatform(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-md bg-secondary text-secondary-foreground text-sm hover:bg-secondary/80 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{language === 'CN' ? '返回平台' : 'Back to Platform'}</span>
                </button>
                <div>
                  <h1 className="text-lg font-semibold text-foreground">{tTab(activeTab, activeTab)}</h1>
                  <p className="text-sm text-muted-foreground mt-1">
                    {activeTab === 'home' ? (language === 'CN' ? '查看您的店铺概览' : 'View your store overview') :
                     activeTab === 'products' ? (language === 'CN' ? '管理您的商品和库存' : 'Manage your products and inventory') :
                     activeTab === 'orders' ? (language === 'CN' ? '查看和处理订单' : 'View and process orders') :
                     activeTab === 'customers' ? (language === 'CN' ? '管理客户信息' : 'Manage customer information') :
                     activeTab === 'marketing' ? (language === 'CN' ? '创建营销活动' : 'Create marketing campaigns') :
                     activeTab === 'translations' ? (language === 'CN' ? '多语言翻译管理' : 'Multilingual translation management') :
                     activeTab === 'theme' ? (language === 'CN' ? '定制店铺外观' : 'Customize store appearance') :
                     activeTab === 'analytics' ? (language === 'CN' ? '查看业务数据' : 'View business analytics') :
                     activeTab === 'platform_control' ? (language === 'CN' ? '平台级管理' : 'Platform-level management') :
                     ''}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-3 py-2 rounded-md bg-foreground text-background text-sm hover:bg-foreground/90 transition-colors">
                  <Plus className="h-4 w-4" />
                  <span>{language === 'CN' ? '新建' : 'New'}</span>
                </button>
              </div>
            </div>

            {renderContent()}
          </div>
        </main>

        {aiSidebarOpen && (
          <aside className="w-80 border-l border-border bg-card flex flex-col shrink-0">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-foreground" />
                  <h3 className="font-semibold text-foreground">{language === 'CN' ? 'AI 助手' : 'AI Assistant'}</h3>
                </div>
                <button
                  onClick={() => setAiSidebarOpen(false)}
                  className="p-1 rounded-md hover:bg-muted transition-colors"
                >
                  <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {history.length === 0 ? (
                <div className="text-center py-12">
                  <Bot className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground">
                    {language === 'CN' ? '有什么我可以帮助您的吗？' : 'How can I help you today?'}
                  </p>
                </div>
              ) : (
                history.map((msg, idx) => (
                  <div key={idx} className={cn(
                    "flex gap-3",
                    msg.sender === 'user' ? "justify-end" : "justify-start"
                  )}>
                    {msg.sender === 'ai' && (
                      <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                        <Bot className="h-4 w-4 text-foreground" />
                      </div>
                    )}
                    <div className={cn(
                      "max-w-[85%] rounded-lg px-4 py-3",
                      msg.sender === 'user' 
                        ? "bg-foreground text-background" 
                        : "bg-muted text-foreground"
                    )}>
                      <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                    </div>
                    {msg.sender === 'user' && (
                      <div className="h-8 w-8 rounded-full bg-foreground flex items-center justify-center shrink-0">
                        <User className="h-4 w-4 text-background" />
                      </div>
                    )}
                  </div>
                ))
              )}
              {isProcessing && (
                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <Bot className="h-4 w-4 text-foreground" />
                  </div>
                  <div className="bg-muted text-foreground rounded-lg px-4 py-3">
                    <p className="text-sm">{streamingText || (language === 'CN' ? '正在思考...' : 'Thinking...')}</p>
                  </div>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            <div className="p-4 border-t border-border">
              <div className="relative">
                <textarea
                  ref={aiInputRef}
                  data-ai-input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage(chatInput);
                      setChatInput('');
                    }
                  }}
                  placeholder={language === 'CN' ? '询问 AI... ⌘K' : 'Ask AI... ⌘K'}
                  className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  rows={1}
                  style={{ minHeight: '44px', maxHeight: '120px' }}
                />
                <button
                  onClick={() => {
                    handleSendMessage(chatInput);
                    setChatInput('');
                  }}
                  disabled={!chatInput.trim() || isProcessing}
                  className="absolute right-2 bottom-2 p-2 rounded-md bg-foreground text-background hover:bg-foreground/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </aside>
        )}

        {!aiSidebarOpen && (
          <button
            onClick={() => setAiSidebarOpen(true)}
            className="absolute right-4 top-4 z-10 p-2 rounded-lg bg-card border border-border shadow-sm hover:bg-muted transition-colors"
          >
            <Bot className="h-5 w-5 text-foreground" />
          </button>
        )}
      </div>
    </div>
  );
}
