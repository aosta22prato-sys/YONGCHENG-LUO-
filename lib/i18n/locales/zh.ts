export default {
  common: {
    save: '保存',
    cancel: '取消',
    delete: '删除',
    edit: '编辑',
    create: '创建',
    search: '搜索',
    loading: '加载中...',
    submit: '提交',
    back: '返回',
    next: '下一步',
    previous: '上一步',
    yes: '是',
    no: '否',
    confirm: '确认',
    close: '关闭',
    refresh: '刷新',
    export: '导出',
    import: '导入',
    download: '下载',
    upload: '上传',
    view: '查看',
    more: '更多',
    all: '全部',
    none: '无',
    select: '选择',
    filter: '筛选',
    sort: '排序',
    clear: '清除',
    apply: '应用',
    reset: '重置',
    and: '和',
    or: '或',
    items: '{count, plural, one {# 个项目} other {# 个项目}}',
    results: '{count, plural, one {# 条结果} other {# 条结果}}'
  },
  nav: {
    dashboard: '概览',
    merchants: '商户',
    stores: '店铺',
    agents: '助理',
    queues: '队列',
    logs: '日志',
    billing: '账单',
    analytics: '分析',
    settings: '设置',
    runtime: 'Runtime',
    products: '商品',
    orders: '订单',
    customers: '客户',
    marketing: '营销',
    translations: '翻译',
    theme: '主题',
    platform: '平台管理'
  },
  dashboard: {
    title: '总览',
    subtitle: '查看您的业务概览和关键指标',
    welcome: '欢迎回来',
    recentActivity: '最近活动',
    quickActions: '快捷操作',
    stats: {
      totalMerchants: '商户总数',
      totalRevenue: '总收入',
      activeAgents: '活跃助理',
      pendingApprovals: '待审批'
    }
  },
  merchants: {
    title: '商户管理',
    subtitle: '管理所有入驻商户和配额',
    addMerchant: '添加商户',
    searchPlaceholder: '搜索商户名称...',
    table: {
      merchant: '商户',
      owner: '负责人',
      plan: '套餐',
      aiUsage: 'AI 用量',
      cost: '费用',
      status: '状态',
      actions: '操作'
    },
    status: {
      active: '正常',
      suspended: '暂停'
    },
    plans: {
      Starter: '入门版',
      Pro: '专业版',
      Enterprise: '企业版'
    },
    enterAdmin: '进入商户后台',
    noMerchants: '暂无商户',
    merchantCount: '{count, plural, one {# 个商户} other {# 个商户}}',
    resetData: '重置数据'
  },
  agents: {
    title: '智能助理',
    subtitle: '管理和监控AI智能体',
    status: {
      idle: '空闲',
      executing: '执行中',
      paused: '暂停',
      error: '错误'
    }
  },
  ai: {
    title: 'AI 助手',
    placeholder: '询问 AI... ⌘K',
    thinking: '正在思考...',
    howCanHelp: '有什么我可以帮助您的吗？',
    suggestions: [
      '查看订单',
      '创建商品',
      '生成报告'
    ]
  },
  time: {
    today: '今天',
    yesterday: '昨天',
    thisWeek: '本周',
    lastWeek: '上周',
    thisMonth: '本月',
    lastMonth: '上月',
    ago: '{value} {unit, select, second {秒} minute {分钟} hour {小时} day {天} week {周} month {个月} year {年}}前',
    in: '{value} {unit, select, second {秒} minute {分钟} hour {小时} day {天} week {周} month {个月} year {年}}后',
    justNow: '刚刚',
    now: '现在'
  },
  numbers: {
    currency: '{value, number, ::currency/CNY}',
    percentage: '{value, number, ::percent}',
    decimal: '{value, number, ::decimal}',
    thousand: '{value, number, ::thousand}'
  }
} as const;
