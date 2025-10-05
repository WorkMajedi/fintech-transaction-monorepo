# 🚀 Quick Setup Guide

This guide will help you get the Fintech Transaction Dashboard up and running in minutes.

## Prerequisites Check

Before starting, ensure you have:

```bash
# Check Node.js version (should be 18+)
node --version

# Check npm version (should be 9+)
npm --version
```

If you don't have the correct versions, download from [nodejs.org](https://nodejs.org/)

## Step-by-Step Installation

### 1. Navigate to Project Directory

```bash
cd "/Users/mehdimajedi/Desktop/project/Interview - Senior Front-End Developer - Task"
```

### 2. Install Dependencies

```bash
# Install all dependencies for monorepo
npm install
```

This will install dependencies for:
- Root workspace
- Web app (`apps/web`)
- Shared package (`packages/shared`)
- UI package (`packages/ui`)

### 3. Start Development Server

```bash
# Start all apps in development mode
npm run dev
```

This command will:
- Build shared packages
- Start Next.js dev server on `http://localhost:3000`
- Enable hot module replacement
- Start file watching

### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

You should see a loading screen, then be redirected to the login page.

### 5. Login with Demo Credentials

Use these credentials to access the dashboard:

```
Email: demo@fintech.app
Password: password123
```

## 🎉 You're Done!

You should now see the Transaction Dashboard with:
- ✅ Analytics cards showing balance, deposits, withdrawals
- ✅ Transaction list with filters
- ✅ Real-time updates indicator
- ✅ Add transaction form

## Common Issues & Solutions

### Issue: Port 3000 is already in use

**Solution**: Kill the process or use a different port

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or run on different port
PORT=3001 npm run dev
```

### Issue: Module not found errors

**Solution**: Clean and reinstall

```bash
# Clean everything
npm run clean

# Remove all node_modules
rm -rf node_modules apps/*/node_modules packages/*/node_modules

# Reinstall
npm install
```

### Issue: TypeScript errors

**Solution**: Rebuild TypeScript

```bash
# Navigate to each package and build
cd packages/shared && npm run build
cd ../ui && npm run build
cd ../../apps/web && npm run build
```

### Issue: Tailwind styles not loading

**Solution**: Restart dev server

```bash
# Stop the server (Ctrl+C)
# Start again
npm run dev
```

## Available Scripts

### Development

```bash
# Start dev server for all apps
npm run dev

# Start specific app
cd apps/web && npm run dev
```

### Building

```bash
# Build all apps for production
npm run build

# Build specific app
cd apps/web && npm run build
```

### Testing

```bash
# Run all tests
npm run test

# Run tests for specific package
cd packages/shared && npm test

# Run tests with coverage
cd packages/shared && npm test -- --coverage
```

### Linting

```bash
# Lint all code
npm run lint

# Lint and fix
npm run lint -- --fix
```

### Cleaning

```bash
# Clean all build artifacts
npm run clean
```

## Project Structure Quick Reference

```
.
├── apps/
│   ├── web/                  # Next.js web app
│   │   ├── src/
│   │   │   ├── app/         # App Router pages
│   │   │   └── components/  # React components
│   │   └── package.json
│   └── mobile/              # React Native structure
├── packages/
│   ├── shared/              # Business logic
│   │   ├── src/
│   │   │   ├── types/      # TypeScript types
│   │   │   ├── api/        # API layer
│   │   │   ├── store/      # Zustand stores
│   │   │   └── utils/      # Utilities
│   │   └── package.json
│   └── ui/                  # Shared components
│       ├── src/
│       │   ├── atoms/      # Basic components
│       │   └── molecules/  # Composite components
│       └── package.json
├── package.json             # Root package.json
├── turbo.json              # Turborepo config
└── README.md               # Full documentation
```

## Next Steps

1. **Explore the Dashboard**
   - Add new transactions
   - Try different filters
   - Sort transactions
   - Navigate pages

2. **Check the Code**
   - Open `apps/web/src/app/dashboard/page.tsx`
   - Explore `packages/shared/src/store/`
   - Look at `packages/ui/src/atoms/`

3. **Run Tests**
   ```bash
   cd packages/shared
   npm test
   ```

4. **Read Documentation**
   - `README.md` - Complete project documentation
   - `ARCHITECTURE.md` - Architecture decisions
   - `apps/mobile/README.md` - Mobile app info

## Development Tips

### 1. Hot Module Replacement (HMR)

Changes to files will automatically reload:
- `.tsx` files: Fast Refresh
- `.css` files: Instant update
- Store files: May require manual refresh

### 2. Debugging

```typescript
// Add debug logs in Zustand stores
loadTransactions: async () => {
  console.log('Loading transactions...');
  const response = await fetchTransactions();
  console.log('Loaded:', response);
}
```

### 3. Inspect State

Open React DevTools:
- Chrome: React DevTools extension
- Components tab → Select component → View hooks

### 4. Network Inspection

Open browser DevTools → Network tab to see:
- API calls (simulated delays)
- Request/response data
- Timing information

## Feature Testing Checklist

Use this checklist to test all features:

- [ ] **Authentication**
  - [ ] Login with correct credentials
  - [ ] Login fails with wrong password
  - [ ] Logout works
  - [ ] Protected routes redirect to login

- [ ] **Transactions**
  - [ ] Transaction list loads
  - [ ] Pagination works
  - [ ] Sorting changes order
  - [ ] Filters apply correctly

- [ ] **Add Transaction**
  - [ ] Form validates inputs
  - [ ] Success message shows
  - [ ] New transaction appears in list
  - [ ] Analytics update

- [ ] **Real-time Updates**
  - [ ] Indicator shows "polling active"
  - [ ] New transactions appear automatically
  - [ ] Last update time changes

- [ ] **Analytics**
  - [ ] Balance calculates correctly
  - [ ] Deposits and withdrawals show
  - [ ] Stats cards display properly

## Performance Tips

### Monitor Performance

```bash
# Build production version
npm run build

# Check bundle sizes
cd apps/web
npm run build
# Look for .next/analyze/ output
```

### Lighthouse Audit

1. Build production: `npm run build`
2. Start production: `npm run start`
3. Open Chrome DevTools → Lighthouse
4. Run audit

Target scores:
- Performance: 90+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

## Getting Help

### Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

### Project Documentation

- Main README: `README.md`
- Architecture: `ARCHITECTURE.md`
- Mobile Setup: `apps/mobile/README.md`

## Production Deployment

### Build for Production

```bash
# Build all apps
npm run build

# Test production build locally
npm run start
```

### Deploy to Vercel (Recommended for Next.js)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd apps/web
vercel
```

### Deploy to Other Platforms

- **Netlify**: Connect Git repo
- **AWS**: Use Amplify or ECS
- **Docker**: Build container image
- **Self-hosted**: Build and serve with PM2

### Environment Variables

For production, set:
```
NEXT_PUBLIC_API_URL=https://api.yourapp.com
NEXT_PUBLIC_ENABLE_POLLING=true
```

## Troubleshooting

### Clear All Caches

```bash
# Stop all servers
# Clear Turbo cache
rm -rf .turbo

# Clear Next.js cache
rm -rf apps/web/.next

# Clear node_modules
rm -rf node_modules apps/*/node_modules packages/*/node_modules

# Reinstall
npm install
```

### Reset to Clean State

```bash
# Run clean script
npm run clean

# Remove all generated files
rm -rf dist .next out build

# Reinstall and rebuild
npm install
npm run build
```

## Support

For issues or questions about this project:

1. Check existing documentation
2. Review ARCHITECTURE.md for design decisions
3. Check package-specific READMEs
4. Review code comments for implementation details

---

**Happy Coding! 🎉**

This project demonstrates production-ready practices for modern web development. Explore, learn, and feel free to extend it!

