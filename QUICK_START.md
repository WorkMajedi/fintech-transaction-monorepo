# ⚡️ Quick Start Guide

> For a quick start - For more details: [docs/HOW_TO_RUN.md](./docs/HOW_TO_RUN.md)

---

## 🚀 Run in 3 Steps

### 1️⃣ Installation

```bash
cd "/Users/mehdimajedi/Desktop/project/Interview - Senior Front-End Developer - Task"
npm install
```

### 2️⃣ Run

```bash
npm run dev
```

### 3️⃣ Open

```
http://localhost:3000
```

---

## 🔑 Login

```
Username: demo@example.com
Password: password123
```

---

## ✨ Key Features

### ✅ Pagination (Server-Side)

1. `F12` → Network Tab
2. Click on different pages
3. See real HTTP requests!

### ✅ Filters

- Click "📅 Today" → Only today's transactions
- Click "📆 Last 7 Days" → Last 7 days
- Click "🗓️ Last 30 Days" → Last 30 days

### ✅ Add Transaction

- Click "+ Add Transaction"
- Fill the form
- Submit!

### ✅ Edit Transaction

- Click "✏️ Edit" on any transaction
- Modify amount, type, status, etc.
- Update!

### ✅ Reset Data

- Click "🔄 Reset Data"
- Fresh data with realistic dates!

---

## 🔌 WebSocket (Optional)

```bash
# Terminal 1
cd apps/web && npm install && npm run dev:ws

# Terminal 2
npm run dev
```

**Check Console**:

- 🆕 New transaction (every 30s)
- 🔄 Status update (every 45s)

---

## 🧪 Tests

```bash
cd packages/shared
npm test
```

**With Coverage**:

```bash
npm test -- --coverage
```

---

## 🆘 Troubleshooting

### Port 3000 is busy:

```bash
lsof -ti:3000 | xargs kill -9
npm run dev
```

### Dependencies issues:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Can't login:

```
http://localhost:3000/debug-auth
Click "Clear All Cookies"
```

---

## 📚 Complete Documentation

- 📖 [HOW_TO_RUN.md](./docs/HOW_TO_RUN.md) - Complete guide
- 📖 [README.md](./README.md) - Project overview
- 🌐 [HTTP API](./docs/REAL_HTTP_API_GUIDE.md)
- 🔌 [WebSocket](./docs/WEBSOCKET_IMPLEMENTATION.md)
- 📊 [Testing](./docs/HOW_TO_RUN_TESTS.md)

---

**That's it! Simple! 🎉**
