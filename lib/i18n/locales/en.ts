export default {
  common: {
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    create: 'Create',
    search: 'Search',
    loading: 'Loading...',
    submit: 'Submit',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    yes: 'Yes',
    no: 'No',
    confirm: 'Confirm',
    close: 'Close',
    refresh: 'Refresh',
    export: 'Export',
    import: 'Import',
    download: 'Download',
    upload: 'Upload',
    view: 'View',
    more: 'More',
    all: 'All',
    none: 'None',
    select: 'Select',
    filter: 'Filter',
    sort: 'Sort',
    clear: 'Clear',
    apply: 'Apply',
    reset: 'Reset',
    and: 'and',
    or: 'or',
    items: '{count, plural, one {# item} other {# items}}',
    results: '{count, plural, one {# result} other {# results}}'
  },
  nav: {
    dashboard: 'Dashboard',
    merchants: 'Merchants',
    stores: 'Stores',
    agents: 'Agents',
    queues: 'Queues',
    logs: 'Logs',
    billing: 'Billing',
    analytics: 'Analytics',
    settings: 'Settings',
    runtime: 'Runtime',
    products: 'Products',
    orders: 'Orders',
    customers: 'Customers',
    marketing: 'Marketing',
    translations: 'Translations',
    theme: 'Theme',
    platform: 'Platform Management'
  },
  dashboard: {
    title: 'Overview',
    subtitle: 'View your business overview and key metrics',
    welcome: 'Welcome back',
    recentActivity: 'Recent Activity',
    quickActions: 'Quick Actions',
    stats: {
      totalMerchants: 'Total Merchants',
      totalRevenue: 'Total Revenue',
      activeAgents: 'Active Agents',
      pendingApprovals: 'Pending Approvals'
    }
  },
  merchants: {
    title: 'Merchant Management',
    subtitle: 'Manage all merchants and quotas',
    addMerchant: 'Add Merchant',
    searchPlaceholder: 'Search merchant name...',
    table: {
      merchant: 'Merchant',
      owner: 'Owner',
      plan: 'Plan',
      aiUsage: 'AI Usage',
      cost: 'Cost',
      status: 'Status',
      actions: 'Actions'
    },
    status: {
      active: 'Active',
      suspended: 'Suspended'
    },
    plans: {
      Starter: 'Starter',
      Pro: 'Pro',
      Enterprise: 'Enterprise'
    },
    enterAdmin: 'Enter Admin',
    noMerchants: 'No merchants yet',
    merchantCount: '{count, plural, one {# merchant} other {# merchants}}',
    resetData: 'Reset Data'
  },
  agents: {
    title: 'AI Agents',
    subtitle: 'Manage and monitor AI agents',
    status: {
      idle: 'Idle',
      executing: 'Executing',
      paused: 'Paused',
      error: 'Error'
    }
  },
  ai: {
    title: 'AI Assistant',
    placeholder: 'Ask AI... ⌘K',
    thinking: 'Thinking...',
    howCanHelp: 'How can I help you today?',
    suggestions: [
      'View orders',
      'Create product',
      'Generate report'
    ]
  },
  time: {
    today: 'Today',
    yesterday: 'Yesterday',
    thisWeek: 'This Week',
    lastWeek: 'Last Week',
    thisMonth: 'This Month',
    lastMonth: 'Last Month',
    ago: '{value} {unit, select, second {seconds} minute {minutes} hour {hours} day {days} week {weeks} month {months} year {years}} ago',
    in: 'in {value} {unit, select, second {seconds} minute {minutes} hour {hours} day {days} week {weeks} month {months} year {years}}',
    justNow: 'Just now',
    now: 'Now'
  },
  numbers: {
    currency: '{value, number, ::currency/USD}',
    percentage: '{value, number, ::percent}',
    decimal: '{value, number, ::decimal}',
    thousand: '{value, number, ::thousand}'
  }
} as const;
