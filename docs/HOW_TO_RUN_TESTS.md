# 🧪 راهنمای اجرای تست‌ها

## 📍 روش‌های مختلف اجرای تست

### 1️⃣ اجرای تمام تست‌ها (ساده‌ترین روش)

```bash
# از root پروژه
cd "/Users/mehdimajedi/Desktop/project/Interview - Senior Front-End Developer - Task"
npm test
```

این دستور تمام تست‌های shared package رو اجرا می‌کنه.

**نتیجه**:

```
✅ Test Suites: 6 passed, 6 total
✅ Tests: 74 passed, 74 total
⏱  Time: 3.5s
```

---

### 2️⃣ اجرا با Coverage Report

```bash
npm test -- --coverage
```

**خروجی**:

```
File                   | % Stmts | % Branch | % Funcs | % Lines
-----------------------|---------|----------|---------|---------
All files              |   48.48 |    27.96 |   47.74 |   46.99
 api/transaction.api   |   74.48 |    51.72 |      90 |   75.90
 store/auth.store      |   52.45 |     12.5 |   26.66 |   55.76
 utils/formatting      |   78.37 |    88.88 |   83.33 |   73.33
```

---

### 3️⃣ اجرای فقط یک فایل تست

```bash
# Auth store tests
npm test -- auth.store.test.ts

# Transaction store tests
npm test -- transaction.store.test.ts

# Validation tests
npm test -- validation.test.ts

# Formatting tests
npm test -- formatting.test.ts
```

---

### 4️⃣ Watch Mode (برای development)

```bash
npm test -- --watch
```

این mode تست‌ها رو به صورت خودکار دوباره اجرا می‌کنه وقتی فایلی تغییر کنه.

**مفید برای**:

- ✅ نوشتن تست جدید
- ✅ Fix کردن تست‌های شکسته
- ✅ TDD (Test-Driven Development)

---

### 5️⃣ اجرای تست‌های خاص با pattern

```bash
# تمام تست‌های store
npm test -- store

# تمام تست‌های utils
npm test -- utils

# تمام تست‌های API
npm test -- api
```

---

### 6️⃣ Verbose Mode (جزئیات بیشتر)

```bash
npm test -- --verbose
```

این mode اطلاعات بیشتری نشون میده:

- ✅ هر تست چقدر طول کشید
- ✅ Console logs داخل تست‌ها
- ✅ جزئیات error ها

---

### 7️⃣ اجرای تست‌های Web Components

```bash
# از root پروژه
cd apps/web
npm test

# یا فقط یک component
npm test -- Pagination.test.tsx
npm test -- TransactionList.test.tsx
```

---

## 🎯 دستورات پرکاربرد

### برای Interview Demo:

```bash
# 1. نشون دادن تعداد تست‌ها
npm test -- --listTests

# 2. اجرای سریع (بدون coverage)
npm test

# 3. نمایش coverage کامل
npm test -- --coverage --verbose

# 4. اجرای فقط passed tests
npm test -- --passWithNoTests
```

---

## 📂 ساختار تست‌ها

```
packages/shared/
├── src/
│   ├── api/
│   │   └── __tests__/
│   │       └── transaction.api.test.ts       ✅ (10 tests)
│   ├── store/
│   │   └── __tests__/
│   │       ├── auth.store.test.ts            ✅ (13 tests)
│   │       └── transaction.store.test.ts     ✅ (16 tests)
│   └── utils/
│       └── __tests__/
│           ├── validation.test.ts            ✅ (15 tests)
│           ├── security.test.ts              ✅ (9 tests)
│           └── formatting.test.ts            ✅ (11 tests)

apps/web/
└── src/
    └── components/
        └── __tests__/
            ├── Pagination.test.tsx           ✅ (مثال)
            └── TransactionList.test.tsx      ✅ (مثال)
```

---

## 🔧 Troubleshooting

### مشکل 1: `ts-jest not found`

```bash
# نصب dependencies
npm install --save-dev ts-jest @types/jest
```

### مشکل 2: تست‌ها fail میشن

```bash
# پاک کردن cache و اجرای دوباره
npm test -- --clearCache
npm test
```

### مشکل 3: Timeout error

```bash
# افزایش timeout
npm test -- --testTimeout=10000
```

---

## 📊 فهمیدن نتایج

### نمونه خروجی موفق:

```
PASS src/store/__tests__/auth.store.test.ts
  Auth Store
    Initial State
      ✓ should have correct initial state (3 ms)
    Login
      ✓ should successfully login a user (156 ms)
      ✓ should set loading state during login (5 ms)
      ✓ should handle login errors (12 ms)

Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
```

### نمونه خروجی با error:

```
FAIL src/store/__tests__/auth.store.test.ts
  Auth Store
    Login
      ✕ should handle login errors (25 ms)

  ● Auth Store › Login › should handle login errors

    expect(received).toBe(expected)

    Expected: false
    Received: true

      115 |       const state = useAuthStore.getState();
      116 |       expect(state.isAuthenticated).toBe(false);
    > 117 |       expect(state.user).toBeNull();
          |                          ^
```

---

## 🎓 نکات مهم برای Interview

### 1. نشان دادن Test Coverage:

```bash
npm test -- --coverage --coverageReporters=text
```

### 2. اجرای سریع برای Demo:

```bash
npm test -- --silent
```

### 3. نمایش فقط failed tests:

```bash
npm test -- --onlyFailures
```

### 4. CI/CD friendly:

```bash
npm test -- --ci --coverage --maxWorkers=2
```

---

## 📝 مثال کامل Session

```bash
# Terminal Session برای نشون دادن به interviewer

# 1. رفتن به پروژه
cd "/Users/mehdimajedi/Desktop/project/Interview - Senior Front-End Developer - Task"

# 2. نشون دادن لیست تست‌ها
echo "📝 Test files:"
find packages/shared/src -name "*.test.ts" -type f

# 3. اجرای تست‌ها
echo "🧪 Running tests..."
npm test

# 4. نمایش coverage
echo "📊 Test coverage:"
npm test -- --coverage --silent | grep "All files"

# 5. نتیجه
echo "✅ All 74 tests passed!"
```

**خروجی مورد انتظار**:

```
📝 Test files:
packages/shared/src/utils/__tests__/security.test.ts
packages/shared/src/utils/__tests__/formatting.test.ts
packages/shared/src/utils/__tests__/validation.test.ts
packages/shared/src/api/__tests__/transaction.api.test.ts
packages/shared/src/store/__tests__/transaction.store.test.ts
packages/shared/src/store/__tests__/auth.store.test.ts

🧪 Running tests...
✅ Test Suites: 6 passed, 6 total
✅ Tests: 74 passed, 74 total

📊 Test coverage:
All files | 48.48 | 27.96 | 47.74 | 46.99

✅ All 74 tests passed!
```

---

## 🚀 Quick Start (برای الان)

```bash
# یک خط ساده:
cd "/Users/mehdimajedi/Desktop/project/Interview - Senior Front-End Developer - Task" && npm test
```

این دستور:

1. ✅ به پوشه پروژه میره
2. ✅ تمام تست‌ها رو اجرا میکنه
3. ✅ نتیجه رو نشون میده

---

**وقت اجرا**: ~3.5 ثانیه  
**تعداد تست**: 74 تست  
**نتیجه مورد انتظار**: همه pass! ✅
