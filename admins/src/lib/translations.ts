import { useMemo } from 'react';

// Unified translation dictionary
export const TRANSLATIONS: Record<string, Record<string, string>> = {
  CN: {
    // Nav / Tabs
    "nav.home": "店铺首页控制台",
    "nav.products": "商品与礼品卡管理",
    "nav.orders": "订单账簿登记",
    "nav.customers": "客户关系与B2B账户",
    "nav.marketing": "AI 智能化文案营销",
    "nav.translations": "AI 多语言智译中心",
    "nav.theme": "橱窗品牌视觉装修",
    "nav.template_editor": "前端模板代码编辑器",
    "nav.analytics": "多维数据历史报表",
    "nav.platform_control": "超级智能平台综合治理",

    // Common UI buttons and tags
    "common.save": "保存更改",
    "common.cancel": "取消",
    "common.confirm": "确认",
    "common.search": "搜索...",
    "common.loading": "加载中...",
    "common.actions": "操作",
    "common.status": "状态",
    "common.all": "全部",
    "common.back": "返回",
    "common.delete": "删除",
    "common.edit": "编辑",
    "common.create": "新建",
    "common.active": "运行中",
    "common.completed": "已完成",
    "common.failed": "失败",
    "common.queued": "排队中",
    "common.total": "总计",
    "common.currency": "计价币种:",

    // Metric cards & dashboard
    "metric.score": "满意度星评",
    "metric.conversion_volume": "全店成交总额 (GMV)",
    "metric.customer_basket_aov": "笔客单成交价 (AOV)",
    "metric.total_orders": "总订单数",
    "metric.active_carts": "活跃加购量",
    "metric.merchant_reviews": "商户好评数",

    // Home view specific
    "home.title": "数智品牌综合看板 (Commerce Hub)",
    "home.desc": "融合 AI 主理端、实时交付链及全店沙箱数据，高仿真度还原 SAAS 闭环。",
    "home.voiceCommand": "模拟语音指令",
    "home.cameraCapture": "实物镜头",
    "home.uploadExcel": "对账单导入",
    "home.quickShortcuts": "一键智探方案",
    "home.systemStatus": "系统引擎状态",
    "home.copilotTitle": "AI 商业智能副官",
    "home.copilotDesc": "谷歌 GEMINI 大模型智核驱动",
    "home.copilotActive": "实时运行中",
    "home.ssoTitle": "多端共享登录与账号互联",
    "home.ssoDesc": "授权您的账户，自动同步和保存配置。",
    "home.ssoGoogle": "谷歌一键登录",
    "home.ssoWechat": "微信扫一扫登录/共享",
    "home.ssoWechatSim": "一键模拟微信登陆",

    // Products view specific
    "products.title": "极简美学商品档案目录",
    "products.desc": "配置产品 SKU、详情说明与定价体系，支持高精静物背景消除、图库精准匹配上架。",
    "products.addBtn": "＋ 上架发布新设计档案",
    "products.bulkSync": "🌍 全球化智能批量翻译商品目录",
    "products.noImage": "暂无主图",
    "products.price": "计价价格",
    "products.inventory": "可用库存",
    "products.category": "适用分类",
    "products.newProduct": "发布新品 SKU 档案",
    "products.titleLabel": "商品设计标题名称",
    "products.skuLabel": "SKU 编码",
    "products.skuPlaceholder": "留空则自动生成",
    "products.descLabel": "商品主图与详情文案",
    "products.descPlaceholder": "描述该商品美学特色、用料及设计灵感...",
    "products.createBtn": "上架发布",

    // Orders view specific
    "orders.title": "商品账簿登记记账流水",
    "orders.desc": "追踪在售商品的实物流水及履约延迟分析。",
    "orders.orderId": "订单号",
    "orders.amount": "计费总额",
    "orders.delayed": "延迟警告",
    "orders.delayCount": "单时延警告",
    "orders.dispatchDelay": "物流分发中继响应缓慢",
    "orders.refundBtn": "一键全额退款",
    "orders.refunded": "已退款 (100% Cash)",
    "orders.refundSuccess": "已模拟触发退款操作！",

    // CRM / Customers view specific
    "customers.title": "CRM 智能细分组群与 B2B 数据面板",
    "customers.desc": "对店铺消费群落实施聚类细分，监控复购指标，支持 AI 智能生成高亲和度致歉或关怀信。",
    "customers.segment": "核心成交买家城市分布：",
    "customers.email": "买家联络信箱",
    "customers.ordersCount": "累计成交",
    "customers.spent": "累计消费总额",
    "customers.b2bCompanies": "B2B 协议采购商账户",
    "customers.sentimentBtn": "🔮 一键分析买家情感",
    "customers.sentimentDesc": "一键分析买家满意度情感分布",

    // Marketing view specific
    "marketing.title": "AI 创生式品牌文案与海报中心",
    "marketing.desc": "利用 Gemini 智核在沙箱环境一键创生奢华家居、极简主义风格文案与定制品牌营销方案。",
    "marketing.generateBtn": "🪄 创生一套全新营销方案",
    "marketing.campaignTheme": "营销主题方案",
    "marketing.copy": "文案模板内容",

    // Translations specific
    "translations.title": "AI Automated Global Translator (自动化翻译组件)",
    "translations.desc": "A native translation automation model integrated directly into the dashboard. Localize title texts, packaging copy, and marketing campaign drafts on-the-fly to foreign markets. Perfect for multi-currency international operations.",
    "translations.single": "Single Segment Translation",
    "translations.singleDesc": "Quickly translate single values or custom copy inputs.",
    "translations.bulk": "Bulk Translate Entire Catalog",
    "translations.bulkDesc": "Translate all your catalog products and descriptions into all enabled regional markets with one click.",
    "translations.stream": "Translation Event Stream",

    // Theme Customizer specific
    "theme.title": "Store Theme Customizer (品牌自定义)",
    "theme.desc": "在实时交互框架中实时调整并同步线上店铺的视觉主题参数与核心页面文案。",
    "theme.presets": "推荐模板",
    "theme.presetVibe": "Preset Style Vibe",
    "theme.accentColor": "Accent Primary Color",
    "theme.headerLayout": "Header Layout",
    "theme.displayHeadline": "Primary Display Headline",
    "theme.subHeadline": "Sub-headline Copy",
    "theme.allocator": "系统色彩黄金配比控制台",
    "theme.allocatorDesc": "根据设计规范细化各色系分布比例（总计权重精度须刚好满足 100%）。",
    "theme.lockRatio": "一键锁定 60:9:9:4:4:4:10 黄金配比",
    "theme.syncBtn": "保存并同步当前视觉与比例配色 →",
    "theme.standardAlert": "已成功恢复并锁定企业标准黄金色彩配比 (60:9:9:4:4:4:10)！",

    // Template Editor specific
    "editor.title": "前端模板代码编辑器 (Lego Core Sandbox View)",
    "editor.desc": "在线修改渲染细节，微调圆角、字体与间距。",

    // Analytics specific
    "analytics.title": "多维历史经营分析报表",
    "analytics.desc": "此面板展示由底层数智中枢、对账沙箱自动归集生成的整体业绩指标。",
    "analytics.intelReport": "智能生成专业商业汇报 PDF",
    "analytics.liveActivity": "全店实时动态大盘",
    "analytics.cities": "核心成交买家城市分布：",
    "analytics.reviews": "买家声音与服务评价流水",

    // Super Admin specific
    "admin.title": "超级平台治理中心",
    "admin.desc": "在这里监视租户限流、多商户系统事件并查看运行中的底层任务列表。"
  },
  EN: {
    // Nav / Tabs
    "nav.home": "Dashboard Storefront",
    "nav.products": "Products & Gift Cards",
    "nav.orders": "Orders Registries",
    "nav.customers": "CRM / B2B Accounts",
    "nav.marketing": "Marketing Copy UTM",
    "nav.translations": "AI Localization Hub",
    "nav.theme": "Brand Styling",
    "nav.template_editor": "Frontend Template Editor",
    "nav.analytics": "Historical Reports",
    "nav.platform_control": "Platform AI Controller",

    // Common UI buttons and tags
    "common.save": "Save Changes",
    "common.cancel": "Cancel",
    "common.confirm": "Confirm",
    "common.search": "Search...",
    "common.loading": "Loading...",
    "common.actions": "Actions",
    "common.status": "Status",
    "common.all": "All",
    "common.back": "Back",
    "common.delete": "Delete",
    "common.edit": "Edit",
    "common.create": "Create",
    "common.active": "Active",
    "common.completed": "Completed",
    "common.failed": "Failed",
    "common.queued": "Queued",
    "common.total": "Total",
    "common.currency": "Currency:",

    // Metric cards & dashboard
    "metric.score": "Rating Score",
    "metric.conversion_volume": "Conversion Volume (GMV)",
    "metric.customer_basket_aov": "Customer Basket AOV",
    "metric.total_orders": "Total Orders",
    "metric.active_carts": "Active Carts",
    "metric.merchant_reviews": "Merchant Reviews",

    // Home view specific
    "home.title": "Commerce Intelligent Board (Commerce Hub)",
    "home.desc": "Integrated AI supervisor model, real-time fulfillment track & storefront sandbox.",
    "home.voiceCommand": "Voice Command",
    "home.cameraCapture": "Lens Capture",
    "home.uploadExcel": "Import Ledger",
    "home.quickShortcuts": "Quick Actions Menu",
    "home.systemStatus": "System Engines Status",
    "home.copilotTitle": "Operations Co-Op",
    "home.copilotDesc": "Powered by Gemini Smart Hub",
    "home.copilotActive": "ACTIVE",
    "home.ssoTitle": "SSO Login & Account Merges",
    "home.ssoDesc": "Authorize your credentials to store configuration.",
    "home.ssoGoogle": "Google Sign-In",
    "home.ssoWechat": "WeChat Shared Authentication",
    "home.ssoWechatSim": "Simulate WeChat Login",

    // Products view specific
    "products.title": "Aesthetic Product SKU Catalog",
    "products.desc": "Lists active design assets, SKU catalogs, precise prices & automated studio photo backdrops.",
    "products.addBtn": "＋ List New SKU Asset",
    "products.bulkSync": "🌍 Sync Bulk Global Store Translations",
    "products.noImage": "No Artwork",
    "products.price": "MSRP Price",
    "products.inventory": "Stock Available",
    "products.category": "Product Category",
    "products.newProduct": "Publish New Product SKU",
    "products.titleLabel": "Product Aesthetic Title",
    "products.skuLabel": "SKU Identifier",
    "products.skuPlaceholder": "Leave blank to auto-generate",
    "products.descLabel": "Description Copy text",
    "products.descPlaceholder": "Describe design inspirations, dimensions, or sustainable sourcing...",
    "products.createBtn": "Create Product",

    // Orders view specific
    "orders.title": "Ledger Activity Registries",
    "orders.desc": "Track real-time orders and trace delivery congestion metrics.",
    "orders.orderId": "Bill ID",
    "orders.amount": "Total Revenue",
    "orders.delayed": "Congestion Flag",
    "orders.delayCount": "dispatch warning",
    "orders.dispatchDelay": "Fulfillment station response delay",
    "orders.refundBtn": "Refund Bill",
    "orders.refunded": "Refunded (100% Cash)",
    "orders.refundSuccess": "Triggered mock refund action!",

    // CRM / Customers view specific
    "customers.title": "CRM Shopper Audiences & Business Directory",
    "customers.desc": "Perform analytics over your consumer base, slice active buyers, and draft high-empathy apologies.",
    "customers.segment": "Customer Segment Grouping",
    "customers.email": "Contact Email Ledger",
    "customers.ordersCount": "Bills Count",
    "customers.spent": "Cumulative Cash Spent",
    "customers.b2bCompanies": "B2B Procurement Accounts",
    "customers.sentimentBtn": "🔮 Analyze Sentiment",
    "customers.sentimentDesc": "Evaluate shopper rating distributions",

    // Marketing view specific
    "marketing.title": "AI Generative Copywriting & Campaigns",
    "marketing.desc": "Deploy Gemini models to draft luxury styling descriptions, promotional ads, and social campaigns.",
    "marketing.generateBtn": "🪄 Craft New Campaign Theme",
    "marketing.campaignTheme": "Marketing Campaign Scope",
    "marketing.copy": "Copywriting Copy",

    // Translations specific
    "translations.title": "AI Automated Global Translator (自动化翻译组件)",
    "translations.desc": "A native translation automation model integrated directly into the dashboard. Localize title texts, packaging copy, and marketing campaign drafts on-the-fly to foreign markets. Perfect for multi-currency international operations.",
    "translations.single": "Single Segment Translation",
    "translations.singleDesc": "Quickly translate single values or custom copy inputs.",
    "translations.bulk": "Bulk Translate Entire Catalog",
    "translations.bulkDesc": "Translate all your catalog products and descriptions into all enabled regional markets with one click.",
    "translations.stream": "Translation Event Stream",

    // Theme Customizer specific
    "theme.title": "Store Theme Customizer (品牌自定义)",
    "theme.desc": "Tweak parameters on-the-fly to dress your online retail storefront in custom styles.",
    "theme.presets": "Recommended Presets",
    "theme.presetVibe": "Preset Style Vibe",
    "theme.accentColor": "Accent Primary Color",
    "theme.headerLayout": "Header Layout",
    "theme.displayHeadline": "Primary Display Headline",
    "theme.subHeadline": "Sub-headline Copy",
    "theme.allocator": "Design System Color Allocator",
    "theme.allocatorDesc": "Balance design weights across base categories (sum must hit 100%).",
    "theme.lockRatio": "Lock Corporate 60:9:9:4:4:4:10 Ratio",
    "theme.syncBtn": "Sync Customized Style & Ratios →",
    "theme.standardAlert": "Corporate standard ratio preset (60:9:9:4:4:4:10) strictly applied and locked!",

    // Template Editor specific
    "editor.title": "Frontend Template Code Editor (Lego Core Sandbox View)",
    "editor.desc": "Hack code variables directly to alter border radius, styling themes, and margins.",

    // Analytics specific
    "analytics.title": "Historical Analytics Records",
    "analytics.desc": "Performance diagnostics generated autonomously by the sandbox scheduler.",
    "analytics.intelReport": "GENERATE INTEL REPORT",
    "analytics.liveActivity": "Gross Live Activity",
    "analytics.cities": "Top conversion cities:",
    "analytics.reviews": "Customer Feedback Reviews Feed",

    // Super Admin specific
    "admin.title": "Super Platform AI Controller",
    "admin.desc": "Manage multi-tenant sandbox instances, list processes, and inspect system telemetry."
  }
};

export function useTranslation(language: 'CN' | 'EN' = 'CN') {
  const t = useMemo(() => {
    return (key: string, defaultEnVal?: string, defaultCnVal?: string) => {
      const transDict = TRANSLATIONS[language];
      if (transDict && key in transDict) {
        return transDict[key];
      }
      // If we provided custom fallback inline arguments
      if (language === 'CN' && defaultCnVal !== undefined) {
        return defaultCnVal;
      }
      if (language === 'EN' && defaultEnVal !== undefined) {
        return defaultEnVal;
      }
      return defaultEnVal || key;
    };
  }, [language]);

  return { t };
}
