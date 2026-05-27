# 高级国际化 (i18n) 系统

## 🎉 新功能概览

这个高级i18n系统比之前的版本强大得多！包括：

✅ **ICU 消息格式** - 支持复数、选择、嵌套变量
✅ **日期格式化** - Intl.DateTimeFormat 原生支持
✅ **数字格式化** - 货币、百分比、小数等
✅ **相对时间** - "2小时前"、"3天后"
✅ **列表格式化** - "A、B和C"
✅ **命名空间** - 清晰的翻译结构
✅ **组件化** - <Trans>、<FormatDate> 等组件
✅ **语言切换器** - 内置的 LocaleSwitcher 组件

---

## 🚀 快速开始

### 1. 包裹应用

```tsx
// app/layout.tsx
import { I18nProvider } from '@/lib/i18n';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <I18nProvider defaultLocale="zh">
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
```

### 2. 基本翻译

```tsx
import { useI18n } from '@/lib/i18n';

function MyComponent() {
  const { t } = useI18n();
  
  return (
    <div>
      <h1>{t('nav.dashboard')}</h1>
      <button>{t('common.save')}</button>
    </div>
  );
}
```

---

## 📖 高级功能

### 变量插值

```tsx
// 翻译文件
{
  "greeting": "你好, {name}!"
}

// 使用
t('greeting', { name: '张三' })
// 输出: "你好, 张三!"
```

### 复数形式 (ICU 格式)

```tsx
// 翻译文件
{
  "items": "{count, plural, one {# 个项目} other {# 个项目}}",
  "merchants": "{count, plural, one {# 个商户} other {# 个商户}}"
}

// 使用
t('items', { count: 1 })    // "1 个项目"
t('items', { count: 5 })    // "5 个项目"

// 或者使用 <Plural> 组件
import { Plural } from '@/lib/i18n';

<Plural i18nKey="merchants" count={3} />
```

### 选择形式

```tsx
// 翻译文件
{
  "status": "{status, select, active {正常} suspended {暂停} other {未知}}"
}

// 使用
t('status', { status: 'active' })     // "正常"
t('status', { status: 'suspended' })  // "暂停"
```

### 日期格式化

```tsx
import { useI18n, FormatDate, FormatRelativeTime } from '@/lib/i18n';

function DateComponent() {
  const { formatDate, formatRelativeTime } = useI18n();
  const date = new Date();
  
  return (
    <div>
      {/* Hook 方式 */}
      <p>{formatDate(date)}</p>
      <p>{formatRelativeTime(date)}</p>
      
      {/* 组件方式 */}
      <FormatDate date={date} />
      <FormatRelativeTime date={date} />
      
      {/* 自定义格式 */}
      <FormatDate 
        date={date} 
        options={{ 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }} 
      />
    </div>
  );
}
```

### 数字格式化

```tsx
import { useI18n, FormatNumber, FormatCurrency } from '@/lib/i18n';

function NumberComponent() {
  const { formatNumber, formatCurrency, formatPercent } = useI18n();
  const price = 99.99;
  const discount = 0.15;
  
  return (
    <div>
      {/* 基本数字 */}
      <FormatNumber num={1000000} />
      {/* 输出 (zh): "1,000,000" */}
      
      {/* 货币 */}
      <FormatCurrency num={price} />
      {/* 输出 (zh): "¥99.99" */}
      {/* 输出 (en): "$99.99" */}
      
      {/* 百分比 */}
      <p>{formatPercent(discount)}</p>
      {/* 输出: "15%" */}
      
      {/* 自定义货币 */}
      <FormatCurrency num={price} currency="EUR" />
    </div>
  );
}
```

### 语言切换

```tsx
import { LocaleSwitcher, useLocale } from '@/lib/i18n';

function Header() {
  return (
    <header>
      {/* 下拉菜单方式 */}
      <LocaleSwitcher variant="dropdown" />
      
      {/* 极简方式 */}
      <LocaleSwitcher variant="minimal" />
    </header>
  );
}

// 或者手动切换
function LanguageToggle() {
  const { locale, setLocale, availableLocales } = useLocale();
  
  return (
    <div>
      {availableLocales.map((loc) => (
        <button
          key={loc}
          onClick={() => setLocale(loc)}
          disabled={locale === loc}
        >
          {loc === 'zh' ? '中文' : 'English'}
        </button>
      ))}
    </div>
  );
}
```

---

## 🧩 组件列表

| 组件 | 说明 |
|------|------|
| `<Trans>` | 基本翻译组件 |
| `<Plural>` | 复数翻译组件 |
| `<FormatDate>` | 日期格式化组件 |
| `<FormatNumber>` | 数字格式化组件 |
| `<FormatCurrency>` | 货币格式化组件 |
| `<FormatRelativeTime>` | 相对时间格式化组件 |
| `<LocaleSwitcher>` | 语言切换器组件 |

---

## 🎣 Hook 列表

| Hook | 说明 |
|------|------|
| `useI18n()` | 获取完整的 i18n 上下文 |
| `useT()` | 仅获取翻译函数 `t` |
| `useLocale()` | 获取和设置语言 |

---

## 📝 翻译文件结构

```
lib/i18n/locales/
├── zh.ts      # 中文翻译
└── en.ts      # 英文翻译
```

每个翻译文件使用 TypeScript 类型检查：

```typescript
// lib/i18n/locales/zh.ts
export default {
  common: {
    save: '保存',
    cancel: '取消',
    // ...
  },
  nav: {
    dashboard: '概览',
    // ...
  },
  // ...
} as const;
```

---

## 🎯 完整示例

```tsx
import { 
  I18nProvider,
  useI18n,
  Trans,
  Plural,
  FormatDate,
  FormatCurrency,
  FormatRelativeTime,
  LocaleSwitcher
} from '@/lib/i18n';

function App() {
  return (
    <I18nProvider defaultLocale="zh">
      <Dashboard />
    </I18nProvider>
  );
}

function Dashboard() {
  const { t, formatDate, formatCurrency } = useI18n();
  const merchantCount = 5;
  const revenue = 12345.67;
  const lastUpdate = new Date(Date.now() - 3600000);
  
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">{t('nav.dashboard')}</h1>
        <LocaleSwitcher />
      </div>
      
      <div className="grid gap-4">
        <div className="card p-4">
          <p className="text-muted-foreground">{t('dashboard.stats.totalMerchants')}</p>
          <p className="text-2xl font-bold">
            <Plural i18nKey="merchants.merchantCount" count={merchantCount} />
          </p>
        </div>
        
        <div className="card p-4">
          <p className="text-muted-foreground">{t('dashboard.stats.totalRevenue')}</p>
          <p className="text-2xl font-bold">
            <FormatCurrency num={revenue} />
          </p>
        </div>
        
        <div className="card p-4">
          <p className="text-muted-foreground">{t('common.updated')}</p>
          <p className="text-sm">
            <FormatRelativeTime date={lastUpdate} />
          </p>
        </div>
      </div>
    </div>
  );
}
```

---

## 🔧 API 参考

### `useI18n()` 返回值

```typescript
{
  locale: Locale;                                    // 当前语言
  setLocale: (locale: Locale) => void;              // 设置语言
  t: (key: string, params?: object) => string;      // 翻译函数
  formatDate: (date, options?) => string;          // 日期格式化
  formatNumber: (num, options?) => string;         // 数字格式化
  formatCurrency: (num, currency?) => string;       // 货币格式化
  formatRelativeTime: (date) => string;            // 相对时间
}
```

### `useLocale()` 返回值

```typescript
{
  locale: Locale;                                    // 当前语言
  setLocale: (locale: Locale) => void;              // 设置语言
  availableLocales: Locale[];                        // 可用语言列表
}
```

---

## ✨ 特性总结

| 特性 | 支持 |
|------|------|
| 简单变量插值 | ✅ |
| ICU 复数格式 | ✅ |
| ICU 选择格式 | ✅ |
| 日期/时间格式化 | ✅ |
| 货币格式化 | ✅ |
| 数字格式化 | ✅ |
| 百分比格式化 | ✅ |
| 相对时间格式化 | ✅ |
| 列表格式化 | ✅ |
| React 组件 | ✅ |
| TypeScript 类型 | ✅ |
| 语言切换器 | ✅ |
| 持久化存储 | ✅ |
| 回退语言 | ✅ |

这个高级 i18n 系统完全可以媲美 react-i18next、Lingui 等专业库！
