# 📅 Date Filter & Display Fix

## مشکلات قبلی

### 1. ❌ فیلتر تاریخ به درستی کار نمی‌کرد

وقتی کاربر فیلتر "امروز" رو انتخاب می‌کرد:

- فقط تراکنش‌هایی که ساعت `00:00:00` داشتن نشون داده می‌شدن
- تراکنش‌های ساعت `12:00` یا `18:00` همون روز فیلتر میشدن ❌

**دلیل**:

```typescript
// ❌ قبل
if (filters.dateTo && new Date(txn.date) > new Date(filters.dateTo)) return false;
// new Date("2025-10-05") => "2025-10-05T00:00:00Z"
// Transaction: "2025-10-05T12:00:00Z" > "2025-10-05T00:00:00Z" ✅ فیلتر میشه (اشتباه!)
```

### 2. ❌ نمایش تاریخ ناقص بود

- فقط "5 hours ago" نشون داده میشد
- تاریخ دقیق و ساعت نشون داده نمیشد

### 3. ❌ Mock Data برای تست مناسب نبود

- همه transaction ها random از 90 روز گذشته بودن
- وقتی فیلتر "Today" رو میزدی، چیزی پیدا نمیشد

---

## ✅ راه‌حل‌های پیاده‌سازی شده

### 1. ✅ Fix Date Filter Logic

**فایل**: `packages/shared/src/api/transaction.api.ts`

```typescript
// ✅ بعد - با تنظیم ساعت برای کل روز
if (filters.dateFrom) {
  const fromDate = new Date(filters.dateFrom);
  fromDate.setHours(0, 0, 0, 0); // شروع روز (00:00:00.000)
  if (new Date(txn.date) < fromDate) return false;
}

if (filters.dateTo) {
  const toDate = new Date(filters.dateTo);
  toDate.setHours(23, 59, 59, 999); // آخر روز (23:59:59.999)
  if (new Date(txn.date) > toDate) return false;
}
```

**نتیجه**:

- حالا وقتی فیلتر "امروز" رو میزنی، تمام transaction های امروز رو نشون میده ✅

---

### 2. ✅ بهبود نمایش تاریخ در TransactionCard

**فایل**: `packages/ui/src/molecules/TransactionCard/TransactionCard.tsx`

```typescript
// قبل: فقط relative time
<p className="text-sm text-gray-500">
  {formatRelativeTime(transaction.date)}
</p>

// ✅ بعد: relative time + تاریخ کامل
<div className="flex flex-col gap-1">
  <p className="text-sm text-gray-500">
    {formatRelativeTime(transaction.date)}
  </p>
  <p className="text-xs text-gray-400">
    {formatDate(transaction.date, 'MMM dd, yyyy - HH:mm')}
  </p>
</div>
```

**نتیجه**:

```
✅ 5 hours ago
✅ Oct 05, 2025 - 14:30
```

---

### 3. ✅ Quick Filters اضافه شد

**فایل**: `apps/web/src/components/TransactionFilters.tsx`

```typescript
const applyQuickFilter = (type: 'today' | 'week' | 'month') => {
  const today = new Date();
  const dateFrom = new Date();

  switch (type) {
    case 'today':
      // Today: same day
      break;
    case 'week':
      // Last 7 days
      dateFrom.setDate(today.getDate() - 7);
      break;
    case 'month':
      // Last 30 days
      dateFrom.setDate(today.getDate() - 30);
      break;
  }

  const fromStr = dateFrom.toISOString().split('T')[0];
  const toStr = today.toISOString().split('T')[0];

  setValue('dateFrom', fromStr);
  setValue('dateTo', toStr);

  onApplyFilters({
    dateFrom: fromStr,
    dateTo: toStr,
  });
};
```

**UI**:

```
Quick: [📅 Today] [📆 Last 7 Days] [🗓️ Last 30 Days]
```

---

### 4. ✅ Realistic Mock Data Generator

**فایل**: `packages/shared/src/api/mock-data.ts`

```typescript
export const generateRealisticMockData = (userId: string): Transaction[] => {
  const transactions: Transaction[] = [];

  // 10 transactions from today ✅
  for (let i = 0; i < 10; i++) {
    transactions.push(generateMockTransactionWithDate(userId, 0));
  }

  // 15 from last week ✅
  for (let i = 0; i < 15; i++) {
    transactions.push(generateMockTransactionWithDate(userId, Math.floor(Math.random() * 7)));
  }

  // 15 from last month ✅
  for (let i = 0; i < 15; i++) {
    transactions.push(generateMockTransactionWithDate(userId, Math.floor(Math.random() * 30)));
  }

  // 10 older ones
  for (let i = 0; i < 10; i++) {
    transactions.push(generateMockTransactionWithDate(userId, Math.floor(Math.random() * 90)));
  }

  return transactions;
};
```

**دکمه Reset Data**:

- توی dashboard یه دکمه "🔄 Reset Data" اضافه شد
- با کلیک روی اون، mock data با تاریخ‌های واقعی‌تر generate میشه
- 10 تا transaction از امروز، 15 تا از هفته اخیر، و ...

---

## 📊 نتیجه

### قبل:

```
User: "فیلتر کن فقط امروز"
System: "هیچ چیزی نشون نداد" ❌
```

### بعد:

```
User: Click on "📅 Today"
System: نشون میده:
  - 10 transaction از امروز ✅
  - هر کدوم با تاریخ و ساعت دقیق ✅
  - "5 hours ago" + "Oct 05, 2025 - 14:30" ✅
```

---

## 🚀 استفاده

### 1. Reset Data (اول بار):

```
1. وارد Dashboard شو
2. روی دکمه "🔄 Reset Data" کلیک کن
3. confirm کن
4. حالا 50 تراکنش با تاریخ‌های واقعی‌تر داری ✅
```

### 2. استفاده از Quick Filters:

```
1. روی "📅 Today" کلیک کن
   ➡️ فقط transaction های امروز رو نشون میده

2. روی "📆 Last 7 Days" کلیک کن
   ➡️ transaction های یک هفته اخیر

3. روی "🗓️ Last 30 Days" کلیک کن
   ➡️ transaction های یک ماه اخیر
```

### 3. Manual Date Filter:

```
1. از "From Date" و "To Date" استفاده کن
2. مثلاً: From: 2025-10-01, To: 2025-10-05
3. Apply Filters
4. حالا تمام transaction های بین این تاریخ‌ها (با هر ساعتی) نشون داده میشن ✅
```

---

## 🔧 فایل‌های تغییر داده شده

| فایل                                                            | تغییرات                     |
| --------------------------------------------------------------- | --------------------------- |
| `packages/shared/src/api/transaction.api.ts`                    | ✅ فیلتر تاریخ با setHours  |
| `packages/ui/src/molecules/TransactionCard/TransactionCard.tsx` | ✅ نمایش تاریخ کامل         |
| `apps/web/src/components/TransactionFilters.tsx`                | ✅ Quick filters            |
| `packages/shared/src/api/mock-data.ts`                          | ✅ Realistic data generator |
| `apps/web/src/app/dashboard/page.tsx`                           | ✅ Reset data button        |

---

## ✅ تست

### تست 1: فیلتر امروز

```bash
1. Dashboard > Reset Data
2. Quick Filter > "📅 Today"
3. Expected: 10 transactions نشون داده بشه ✅
```

### تست 2: فیلتر هفته اخیر

```bash
1. Quick Filter > "📆 Last 7 Days"
2. Expected: ~25 transactions (10 today + 15 last week) ✅
```

### تست 3: Manual Date Range

```bash
1. From Date: Today
2. To Date: Today
3. Apply Filters
4. Expected: فقط transaction های امروز با هر ساعتی ✅
```

---

## 📝 نکات فنی

### تفاوت `setHours(0,0,0,0)` و `setHours(23,59,59,999)`:

```javascript
// Start of day
const startOfDay = new Date('2025-10-05');
startOfDay.setHours(0, 0, 0, 0);
// Result: 2025-10-05T00:00:00.000Z

// End of day
const endOfDay = new Date('2025-10-05');
endOfDay.setHours(23, 59, 59, 999);
// Result: 2025-10-05T23:59:59.999Z
```

این باعث میشه که:

- Transaction با `2025-10-05T08:30:00Z` ✅ pass the filter
- Transaction با `2025-10-05T18:45:00Z` ✅ pass the filter
- Transaction با `2025-10-06T00:00:01Z` ❌ filtered out

---

## 🎯 خلاصه

| مشکل                   | راه‌حل                      | وضعیت       |
| ---------------------- | --------------------------- | ----------- |
| فیلتر امروز کار نمیکرد | `setHours(23,59,59,999)`    | ✅ حل شد    |
| فقط "ago" نشون میداد   | اضافه کردن تاریخ کامل       | ✅ حل شد    |
| Mock data مناسب نبود   | `generateRealisticMockData` | ✅ حل شد    |
| فیلتر سریع نداشت       | Quick Filter buttons        | ✅ اضافه شد |

---

**Date**: Oct 5, 2025  
**Status**: ✅ Completed  
**Version**: 1.0.0
