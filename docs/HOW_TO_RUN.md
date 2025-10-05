# 🚀 راهنمای کامل اجرای پروژه

## 📋 فهرست

1. [پیش‌نیازها](#پیش‌نیازها)
2. [نصب](#نصب)
3. [روش 1: Run ساده (فقط HTTP API)](#روش-1-run-ساده-فقط-http-api)
4. [روش 2: Run کامل (با WebSocket)](#روش-2-run-کامل-با-websocket)
5. [تست کردن](#تست-کردن)
6. [مشکلات رایج و راه‌حل](#مشکلات-رایج-و-راه‌حل)

---

## پیش‌نیازها

قبل از شروع، مطمئن شو که این‌ها نصب هستن:

```bash
# Node.js (نسخه 18 یا بالاتر)
node --version
# باید چیزی شبیه v18.x.x یا v20.x.x ببینی

# npm (معمولاً با Node.js نصب میشه)
npm --version
# باید چیزی شبیه 9.x.x یا 10.x.x ببینی
```

اگر نصب نیستن:

- Mac: `brew install node`
- Windows: دانلود از [nodejs.org](https://nodejs.org)
- Linux: `sudo apt install nodejs npm`

---

## نصب

### مرحله 1: رفتن به پوشه پروژه

```bash
cd "/Users/mehdimajedi/Desktop/project/Interview - Senior Front-End Developer - Task"
```

### مرحله 2: نصب Dependencies (کل پروژه)

```bash
# این command همه dependencies رو برای همه packages نصب میکنه
npm install
```

**⏱️ زمان**: حدود 2-3 دقیقه (بستگی به سرعت اینترنت)

**چی نصب میشه**:

- Next.js و React
- Zustand (state management)
- Emotion (styling)
- TypeScript
- Testing libraries
- و خیلی چیزهای دیگه...

---

## روش 1: Run ساده (فقط HTTP API)

این روش **ساده‌ترین** روش است و برای اکثر موارد کافیه!

### مرحله 1: Start کردن پروژه

```bash
npm run dev
```

**چی میشه**:

```
✓ Ready in 2s
- Local: http://localhost:3000
```

### مرحله 2: باز کردن مرورگر

```
http://localhost:3000
```

**چی می‌بینی**:

- صفحه خانگی (Home page)
- دکمه "Get Started" یا "Dashboard"

### مرحله 3: Login کردن

**گزینه A: با user موجود**

```
Username: demo@example.com
Password: password123
```

**گزینه B: Register کردن**

1. کلیک روی "Register" یا "Sign Up"
2. وارد کردن اطلاعات:
   - Email: `test@example.com`
   - Password: `Test123!` (باید حداقل 6 کاراکتر باشه)
   - Name: `Test User`
3. کلیک "Register"
4. بعد از register، به login redirect میشی

### مرحله 4: دیدن Dashboard

بعد از login، وارد Dashboard میشی و می‌بینی:

- ✅ Analytics cards (Total Balance, Deposits, Withdrawals)
- ✅ Transaction filters
- ✅ Transaction list با pagination
- ✅ Add Transaction form

### مرحله 5: تست کردن Features

#### A. Pagination (پیج‌بندی):

1. **باز کردن DevTools**:
   - `F12` یا `Cmd+Option+I` (Mac)
   - رفتن به Tab "Network"

2. **Clear کردن Network Log**:
   - کلیک روی 🚫 (Clear button)

3. **کلیک روی صفحه‌های مختلف**:
   - کلیک "Page 2" → ببین یک request جدید توی Network Tab
   - کلیک "Page 3" → ببین request جدید دیگه
   - کلیک "Page 1" → ببین request جدید

**چی باید ببینی**:

```
Name: transactions?page=2&pageSize=10&sortField=date&sortOrder=desc
Status: 200
Type: fetch
Time: 300-500ms
```

#### B. Filtering (فیلتر):

1. **استفاده از Quick Filters**:
   - کلیک "📅 Today" → فقط تراکنش‌های امروز
   - کلیک "📆 Last 7 Days" → تراکنش‌های 7 روز اخیر
   - کلیک "🗓️ Last 30 Days" → تراکنش‌های 30 روز اخیر

2. **فیلتر دستی**:
   - Type: `Deposit` یا `Withdrawal`
   - Date From/To: انتخاب از تقویم
   - Amount: مبلغ کمینه/بیشینه
   - کلیک "Apply Filters"

**توی Network Tab می‌بینی**:

```
transactions?page=1&type=deposit&dateFrom=2025-01-01&...
```

#### C. Add Transaction:

1. کلیک "+ Add Transaction"
2. پر کردن فرم:
   - Type: Deposit یا Withdrawal
   - Amount: مثلاً 1000
   - Description: مثلاً "Test transaction"
   - Category: انتخاب از لیست
3. کلیک "Add Transaction"
4. ببین transaction جدید اضافه شد!

#### D. Reset Data:

اگر می‌خوای data جدید ببینی:

- کلیک "🔄 Reset Data"
- Confirm میکنی
- یک سری transaction جدید با تاریخ‌های واقعی generate میشه!

---

## روش 2: Run کامل (با WebSocket)

این روش **Real-Time Updates** رو فعال میکنه! 🔥

### روش A: یک خطی (ساده‌ترین)

```bash
cd apps/web
npm install  # اول dependencies رو نصب کن
npm run dev:all
```

**چی میشه**:

```
[0] > @fintech/web@1.0.0 dev
[0] > next dev
[1] > @fintech/web@1.0.0 dev:ws
[1] > ts-node server/websocket.server.ts

[1] 🚀 [WebSocket Server] Started on ws://localhost:3001
[0] ✓ Ready in 2s
[0] - Local: http://localhost:3000
```

### روش B: دو Terminal جداگانه (برای دیباگ)

**Terminal 1 (WebSocket Server)**:

```bash
cd apps/web
npm install
npm run dev:ws
```

**باید ببینی**:

```
🚀 [WebSocket Server] Started on ws://localhost:3001
✅ [WebSocket Server] Ready to accept connections
```

**Terminal 2 (Next.js App)**:

```bash
# در پوشه اصلی پروژه
npm run dev
```

**باید ببینی**:

```
✓ Ready in 2s
- Local: http://localhost:3000
```

### تست Real-Time Features:

#### 1. باز کردن Dashboard

```
http://localhost:3000/dashboard
```

#### 2. باز کردن Console (DevTools)

```
F12 → Console Tab
```

#### 3. دیدن Real-Time Logs

**هر 30 ثانیه** (Transaction جدید):

```
🌐 [WebSocket] Received: transaction:new
🆕 [Store] New transaction received
[Transaction Details]
```

**هر 45 ثانیه** (Status Update):

```
🌐 [WebSocket] Received: transaction:update
🔄 [Store] Transaction updated: txn_xxx completed
```

#### 4. دیدن UI Updates

- Transaction جدید **اول لیست** اضافه میشه (بدون refresh!)
- Status یک transaction از `pending` به `completed` تغییر میکنه
- Analytics cards بروز میشن

---

## تست کردن

### Run کردن همه Tests:

```bash
cd packages/shared
npm test
```

**خروجی**:

```
PASS  src/store/__tests__/auth.store.test.ts
PASS  src/store/__tests__/transaction.store.test.ts
PASS  src/utils/__tests__/validation.test.ts
PASS  src/utils/__tests__/security.test.ts
PASS  src/utils/__tests__/formatting.test.ts
PASS  src/services/__tests__/websocket.service.test.ts
PASS  src/api/__tests__/transaction-http.api.test.ts

Test Suites: 7 passed, 7 total
Tests:       50 passed, 50 total
```

### Run کردن Tests خاص:

```bash
# WebSocket tests
npm test -- websocket.service.test

# HTTP API tests
npm test -- transaction-http.api.test

# Store tests
npm test -- auth.store.test
npm test -- transaction.store.test

# Utility tests
npm test -- validation.test
npm test -- security.test
npm test -- formatting.test
```

### Run با Coverage:

```bash
npm test -- --coverage
```

**خروجی**:

```
File                        | % Stmts | % Branch | % Funcs | % Lines
----------------------------|---------|----------|---------|--------
websocket.service.ts        |   100   |   100    |   100   |   100
transaction-http.api.ts     |   100   |   100    |   100   |   100
auth.store.ts              |   100   |   95     |   100   |   100
transaction.store.ts       |   100   |   95     |   100   |   100
...
```

### Run در Watch Mode:

```bash
npm test -- --watch
```

این mode هر بار که فایلی رو save کنی، testها رو دوباره run میکنه!

---

## مشکلات رایج و راه‌حل

### 1. ❌ Port 3000 قبلاً در حال استفاده است

**خطا**:

```
Error: listen EADDRINUSE: address already in use :::3000
```

**راه‌حل**:

```bash
# Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F
```

یا پورت رو تغییر بده:

```bash
PORT=3001 npm run dev
```

---

### 2. ❌ Dependencies نصب نمیشن

**خطا**:

```
npm ERR! ERESOLVE unable to resolve dependency tree
```

**راه‌حل**:

```bash
# پاک کردن node_modules و package-lock.json
rm -rf node_modules package-lock.json
rm -rf apps/*/node_modules apps/*/package-lock.json
rm -rf packages/*/node_modules packages/*/package-lock.json

# نصب مجدد
npm install
```

---

### 3. ❌ TypeScript errors

**خطا**:

```
Type error: Cannot find module '@fintech/shared'
```

**راه‌حل**:

```bash
# Build کردن packages
npm run build

# یا restart کردن TypeScript server در VS Code
Cmd+Shift+P → "TypeScript: Restart TS Server"
```

---

### 4. ❌ WebSocket اتصال برقرار نمیکنه

**خطا**:

```
WebSocket connection failed
```

**راه‌حل**:

**A. چک کن WebSocket Server در حال اجرا هست**:

```bash
# باید ببینی:
🚀 [WebSocket Server] Started on ws://localhost:3001
```

**B. اگر run نیست، start کن**:

```bash
cd apps/web
npm run dev:ws
```

**C. چک کن Port 3001 باز است**:

```bash
lsof -i:3001
# باید یک process ببینی
```

---

### 5. ❌ صفحه سفید (White screen)

**راه‌حل**:

**A. چک کن Console**:

```
F12 → Console Tab
```

ببین چه error هایی هست

**B. Clear کن cache**:

```
Cmd+Shift+R (Mac) یا Ctrl+Shift+R (Windows)
```

**C. چک کن Login شدی**:

```
اگه redirect شدی به /login، باید دوباره login کنی
```

---

### 6. ❌ Tests fail میشن

**راه‌حل**:

**A. Clear کن Jest cache**:

```bash
cd packages/shared
npm test -- --clearCache
npm test
```

**B. Update کن snapshots (اگه لازم باشه)**:

```bash
npm test -- -u
```

---

### 7. ❌ "Redirecting to login..." loop

**راه‌حل**:

**A. Clear کن cookies**:

```
DevTools → Application → Cookies → localhost:3000
پاک کردن همه cookies
```

**B. یا از صفحه Debug استفاده کن**:

```
http://localhost:3000/debug-auth
کلیک "Clear All Cookies"
```

**C. Logout و Login مجدد**:

```
http://localhost:3000/logout
سپس login دوباره
```

---

## 🎯 خلاصه دستورات

### نصب و اجرا:

```bash
# نصب
npm install

# Run ساده (HTTP API only)
npm run dev

# Run کامل (با WebSocket)
cd apps/web && npm install && npm run dev:all

# یا
cd apps/web && npm run dev:ws  # Terminal 1
npm run dev                     # Terminal 2 (در root)
```

### تست:

```bash
cd packages/shared
npm test                    # همه tests
npm test -- --coverage      # با coverage
npm test -- --watch         # watch mode
```

### دیباگ:

```bash
# Kill port 3000
lsof -ti:3000 | xargs kill -9

# Kill port 3001
lsof -ti:3001 | xargs kill -9

# Clear cache
rm -rf .next
rm -rf node_modules
npm install
```

---

## 📱 URLs مهم

| URL                                | توضیح                   |
| ---------------------------------- | ----------------------- |
| `http://localhost:3000`            | صفحه اصلی               |
| `http://localhost:3000/login`      | صفحه login              |
| `http://localhost:3000/register`   | صفحه register           |
| `http://localhost:3000/dashboard`  | Dashboard اصلی          |
| `http://localhost:3000/logout`     | Logout                  |
| `http://localhost:3000/debug-auth` | Debug authentication    |
| `http://localhost:3000/demo`       | Demo صفحه UI components |

---

## 🎬 Video Demo Steps

### برای نمایش به Interviewer:

#### 1. Start پروژه:

```bash
npm run dev
```

#### 2. نمایش Login/Register:

- Register یک user جدید
- یا Login با demo user

#### 3. نمایش Dashboard Features:

- **Analytics**: نمایش cards
- **Filters**: استفاده از quick filters
- **Pagination**: کلیک روی صفحه‌ها و نمایش Network Tab
- **Add Transaction**: اضافه کردن transaction جدید
- **Reset Data**: generate کردن data جدید

#### 4. نمایش Real-Time (Optional):

```bash
cd apps/web && npm run dev:all
```

- نمایش Console logs
- Wait 30s برای transaction جدید
- نمایش UI update بدون refresh

#### 5. نمایش Tests:

```bash
cd packages/shared && npm test
```

- نمایش همه tests passing
- نمایش coverage

---

## ✅ Checklist قبل از ارائه

- [ ] ✅ پروژه بدون error run میشه
- [ ] ✅ Login/Register کار میکنه
- [ ] ✅ Dashboard لود میشه
- [ ] ✅ Pagination توی Network Tab دیده میشه
- [ ] ✅ Filters کار میکنن
- [ ] ✅ Add Transaction کار میکنه
- [ ] ✅ همه Tests pass میشن
- [ ] ✅ WebSocket (optional) کار میکنه
- [ ] ✅ UI responsive هست (mobile/tablet/desktop)

---

**همه چیز آماده است! به موفقیت در Interview! 🚀**
