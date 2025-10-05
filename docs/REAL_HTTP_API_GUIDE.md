# 🌐 Real HTTP API - راهنمای کامل

## ✅ الان چی داریم؟

**یک API Endpoint واقعی** که با HTTP Request کار میکنه!

```
Client (Browser)
     ↓
🌐 HTTP GET /api/transactions?page=2
     ↓
Next.js API Route (Server)
     ↓
Mock Data Processing
     ↓
🌐 HTTP Response (JSON)
     ↓
Client (Browser) - UI Update
```

---

## 📍 چطور ببینم که واقعاً Request میره؟

### روش 1: Network Tab (بهترین روش)

1. **باز کردن DevTools**:
   - Chrome/Edge: `F12` یا `Cmd+Option+I` (Mac)
   - Firefox: `F12` یا `Cmd+Option+K` (Mac)

2. **رفتن به Tab Network**:

   ```
   DevTools > Network Tab
   ```

3. **باز کردن Dashboard**:

   ```
   http://localhost:3000/dashboard
   ```

4. **کلیک روی Pagination**:
   - کلیک روی صفحه 2
   - کلیک روی صفحه 3

5. **می‌بینی** 👀:
   ```
   Name: transactions?page=2&pageSize=10&sortField=date&sortOrder=desc
   Type: fetch
   Status: 200
   Time: 300-500ms
   Size: 5-10 KB
   ```

---

## 👀 چی می‌بینی توی Network Tab؟

### هر صفحه = یک Request جدید!

```
📡 Request 1:
GET /api/transactions?page=1&pageSize=10&sortField=date&sortOrder=desc
Status: 200 OK
Time: 450ms
Response: { data: [...10 items], pagination: {...} }

📡 Request 2:
GET /api/transactions?page=2&pageSize=10&sortField=date&sortOrder=desc
Status: 200 OK
Time: 380ms
Response: { data: [...10 items], pagination: {...} }

📡 Request 3:
GET /api/transactions?page=3&pageSize=10&sortField=date&sortOrder=desc
Status: 200 OK
Time: 420ms
Response: { data: [...10 items], pagination: {...} }
```

---

## 🔍 جزئیات Request در Network Tab

### کلیک روی Request → Headers Tab:

```
General:
  Request URL: http://localhost:3000/api/transactions?page=2&pageSize=10...
  Request Method: GET
  Status Code: 200 OK

Request Headers:
  Accept: */*
  Content-Type: application/json
  ...

Query String Parameters:
  page: 2
  pageSize: 10
  sortField: date
  sortOrder: desc
```

### کلیک روی Request → Response Tab:

```json
{
  "success": true,
  "data": [
    {
      "id": "txn_123",
      "type": "deposit",
      "amount": 1500,
      "description": "Salary payment",
      ...
    },
    // ... 9 more items
  ],
  "pagination": {
    "page": 2,
    "pageSize": 10,
    "total": 50,
    "totalPages": 5
  },
  "message": "Page 2 fetched successfully"
}
```

---

## 📊 Screenshot Guide (برای Demo):

### 1. Network Tab Empty:

```
[قبل از کلیک]
Network Tab: (No requests)
```

### 2. Click Page 1:

```
[بعد از کلیک]
Network Tab:
  ↓ transactions?page=1... | fetch | 200 | 450ms | 8.2 KB
```

### 3. Click Page 2:

```
[بعد از کلیک]
Network Tab:
  ↓ transactions?page=1... | fetch | 200 | 450ms | 8.2 KB
  ↓ transactions?page=2... | fetch | 200 | 380ms | 8.1 KB  ← NEW!
```

### 4. Click Page 3:

```
[بعد از کلیک]
Network Tab:
  ↓ transactions?page=1... | fetch | 200 | 450ms | 8.2 KB
  ↓ transactions?page=2... | fetch | 200 | 380ms | 8.1 KB
  ↓ transactions?page=3... | fetch | 200 | 420ms | 8.3 KB  ← NEW!
```

---

## 🎬 Video Demo Steps:

### مرحله 1: Setup

```bash
# Terminal
cd "/Users/mehdimajedi/Desktop/project/Interview - Senior Front-End Developer - Task"
npm run dev
```

### مرحله 2: Open Browser

```
http://localhost:3000/dashboard
```

### مرحله 3: Open DevTools

```
F12 → Network Tab
```

### مرحله 4: Clear Network Log

```
کلیک روی 🚫 (Clear) button در Network Tab
```

### مرحله 5: Click Pagination

```
کلیک روی صفحه 2
→ ببین یک request جدید اضافه شد!

کلیک روی صفحه 3
→ ببین یک request دیگه اضافه شد!
```

---

## 💡 مقایسه با Mock API

### Mock API (قبل) ❌:

```javascript
// فقط یک Promise با delay
await delay(300);
return mockData;

// توی Network Tab: هیچی! 🚫
```

### Real HTTP API (الان) ✅:

```javascript
// HTTP Request واقعی
const response = await fetch('/api/transactions?page=2');
return response.json();

// توی Network Tab: می‌بینی Request! ✅
```

---

## 🔧 API Endpoint Details

### فایل: `apps/web/src/app/api/transactions/route.ts`

```typescript
// این یک Next.js API Route است
export async function GET(request: NextRequest) {
  // Parse query params
  const page = parseInt(searchParams.get('page') || '1');
  const pageSize = parseInt(searchParams.get('pageSize') || '10');

  // Simulate network delay
  await delay(300 + Math.random() * 200);

  // Filter, Sort, Paginate
  let transactions = getMockTransactions();
  transactions = filterTransactions(transactions, filters);
  transactions = sortTransactions(transactions, sortOptions);

  // Return ONLY requested page
  const paginatedData = transactions.slice(startIndex, endIndex);

  return NextResponse.json({
    success: true,
    data: paginatedData,
    pagination: { page, pageSize, total, totalPages },
  });
}
```

---

## 🌐 HTTP Client Details

### فایل: `packages/shared/src/api/transaction-http.api.ts`

```typescript
export const fetchTransactionsHTTP = async (...) => {
  // Build URL با query parameters
  const url = `/api/transactions?page=${page}&pageSize=${pageSize}...`;

  // REAL HTTP REQUEST
  const response = await fetch(url, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store', // برای دیدن توی Network Tab
  });

  const data = await response.json();
  return data;
};
```

---

## ✅ تست کامل

### 1. Start Server:

```bash
npm run dev
```

### 2. Open در یک Tab:

```
http://localhost:3000/dashboard
```

### 3. Open DevTools در همون Tab:

```
F12 → Network Tab
```

### 4. تست Pagination:

```
✅ Clear Network Tab
✅ کلیک صفحه 2 → ببین request
✅ کلیک صفحه 3 → ببین request جدید
✅ کلیک صفحه 1 → ببین request جدید
```

### 5. تست Filters:

```
✅ Set filter: Type = Deposit
✅ کلیک Apply
✅ ببین request با query param: type=deposit

✅ کلیک صفحه 2
✅ ببین request جدید با: page=2&type=deposit
```

---

## 📱 Console Logs هم هست!

### Browser Console:

```
🌐 [HTTP REQUEST] Fetching: /api/transactions?page=2...
   ⏱️ Timestamp: 2025-10-05T12:30:45.123Z
✅ [HTTP RESPONSE] Success: {items: 10, page: 2, totalPages: 5}
```

### Server Console (Terminal):

```
🚀 [API ENDPOINT] GET /api/transactions
   📄 Page: 2, PageSize: 10
   🔍 Filters: {type: undefined, status: undefined}
   📊 Sort: {field: 'date', order: 'desc'}
   ✅ After filters: 50/50 transactions
   📦 Returning 10 items for page 2/5
```

---

## 🎯 نتیجه

**الان یک API واقعی داری!**

- ✅ HTTP GET Request واقعی
- ✅ Next.js API Route
- ✅ ببینی توی Network Tab
- ✅ هر صفحه = یک request جدید
- ✅ Query parameters کامل
- ✅ Response JSON
- ✅ Loading indicator
- ✅ Error handling
- ✅ Network delay (300-500ms)

**دقیقاً مثل یک پروژه Real!** 🚀

---

## 🚀 Quick Start

```bash
# 1. Run
npm run dev

# 2. Open
http://localhost:3000/dashboard

# 3. DevTools
F12 → Network Tab

# 4. Click Pagination
ببین request ها! 👀
```

---

**این دیگه واقعاً Real API است!** ✅
