# 🏛️ Architecture Documentation

## Table of Contents
1. [System Overview](#system-overview)
2. [Design Principles](#design-principles)
3. [Architecture Patterns](#architecture-patterns)
4. [Data Flow](#data-flow)
5. [Component Structure](#component-structure)
6. [State Management](#state-management)
7. [Security Architecture](#security-architecture)
8. [Performance Strategy](#performance-strategy)

## System Overview

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         User Layer                          │
├─────────────────────────────────────────────────────────────┤
│  Web (Next.js)                    Mobile (React Native)     │
├─────────────────────────────────────────────────────────────┤
│                     Shared Packages Layer                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   UI     │  │  Store   │  │   API    │  │  Utils   │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
├─────────────────────────────────────────────────────────────┤
│                      API Layer (Mock)                        │
└─────────────────────────────────────────────────────────────┘
```

## Design Principles

### 1. SOLID Principles

#### Single Responsibility Principle (SRP)
Each module has one reason to change:
- `auth.store.ts`: Only handles authentication state
- `transaction.store.ts`: Only handles transaction state
- `security.ts`: Only handles security utilities

#### Open/Closed Principle (OCP)
```typescript
// Storage adapters are open for extension
interface StorageAdapter {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
}

// Implement for different platforms
class WebStorageAdapter implements StorageAdapter { ... }
class CookieStorageAdapter implements StorageAdapter { ... }
```

#### Liskov Substitution Principle (LSP)
All storage adapters can be used interchangeably:
```typescript
const storage: StorageAdapter = 
  Platform.OS === 'web' 
    ? new WebStorageAdapter() 
    : new MobileStorageAdapter();
```

#### Interface Segregation Principle (ISP)
Separate interfaces for different concerns:
```typescript
interface AuthActions { ... }
interface TransactionActions { ... }
// Not one giant interface
```

#### Dependency Inversion Principle (DIP)
Depend on abstractions:
```typescript
// High-level module depends on abstraction
const useStorage = (adapter: StorageAdapter) => { ... }
```

### 2. Clean Code Principles

- **Meaningful Names**: `formatCurrency`, not `fc`
- **Small Functions**: Each function does one thing well
- **No Magic Numbers**: Constants like `STORAGE_KEYS`
- **Comments**: Explain "why", not "what"
- **Error Handling**: Try-catch with meaningful messages

### 3. Component-Driven Development

```
Atoms → Molecules → Organisms → Pages
```

Each level builds on the previous:
- **Atoms**: Button, Input (no dependencies)
- **Molecules**: TransactionCard (uses Button, Badge)
- **Organisms**: TransactionList (uses TransactionCard)
- **Pages**: Dashboard (uses all organisms)

## Architecture Patterns

### 1. Repository Pattern (API Layer)

```typescript
// Abstract repository interface
interface TransactionRepository {
  fetch(filters: Filters): Promise<Transaction[]>;
  create(data: FormData): Promise<Transaction>;
  update(id: string, data: Partial<Transaction>): Promise<Transaction>;
  delete(id: string): Promise<void>;
}

// Implementation with mock data
class MockTransactionRepository implements TransactionRepository {
  async fetch(filters) { ... }
  async create(data) { ... }
}
```

**Benefits**:
- Easy to swap mock with real API
- Testable (mock the repository)
- Separation of concerns

### 2. Adapter Pattern (Storage)

```typescript
interface StorageAdapter {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
}

// Different adapters for different environments
class WebStorageAdapter implements StorageAdapter { ... }
class CookieStorageAdapter implements StorageAdapter { ... }
class MobileKeychainAdapter implements StorageAdapter { ... }
```

### 3. Observer Pattern (State Management)

Zustand uses observer pattern:
```typescript
// Components subscribe to store changes
const transactions = useTransactionStore(state => state.transactions);

// Store notifies all subscribers on change
set({ transactions: newTransactions });
```

### 4. Strategy Pattern (Validation)

```typescript
// Different validation strategies
const validators = {
  email: yup.string().email(),
  amount: yup.number().positive(),
  date: yup.date(),
};

// Apply strategy based on field type
const validate = (field, value) => validators[field].validate(value);
```

## Data Flow

### Authentication Flow

```
1. User enters credentials
   ↓
2. Component calls useAuthStore.login()
   ↓
3. Store calls loginUser() API
   ↓
4. API validates and returns tokens
   ↓
5. Tokens stored securely (cookies)
   ↓
6. Store updates with user data
   ↓
7. Component re-renders with auth state
```

### Transaction Creation Flow

```
1. User fills form
   ↓
2. Form validates with Yup schema
   ↓
3. Valid: Component calls store.addTransaction()
   ↓
4. Store calls createTransaction() API
   ↓
5. API creates and returns transaction
   ↓
6. Store updates transactions list
   ↓
7. Analytics recalculated
   ↓
8. UI updates with new data
```

### Real-time Update Flow

```
1. Store starts polling on mount
   ↓
2. Every 30s: pollNewTransactions() called
   ↓
3. API returns new transaction (simulated)
   ↓
4. Store adds to transactions list
   ↓
5. Analytics updated
   ↓
6. UI shows new transaction with animation
```

## Component Structure

### Atomic Design Hierarchy

```typescript
// Atoms - Basic building blocks
<Button />
<Input />
<Card />
<Badge />

// Molecules - Combinations of atoms
<TransactionCard>
  <Card>
    <Badge />
    <Typography />
  </Card>
</TransactionCard>

// Organisms - Complex components
<TransactionList>
  {transactions.map(t => 
    <TransactionCard transaction={t} />
  )}
</TransactionList>

// Pages - Complete views
<DashboardPage>
  <Header />
  <AnalyticsDashboard />
  <TransactionList />
  <Pagination />
</DashboardPage>
```

### Component Composition

```typescript
// Instead of prop drilling
<Parent>
  <Child prop1={x} prop2={y} prop3={z} />
</Parent>

// Use composition
<Parent>
  <Header />
  <Content>
    <Child />
  </Content>
</Parent>
```

## State Management

### Zustand Store Architecture

```typescript
// State shape
interface Store {
  // Data
  transactions: Transaction[];
  analytics: Analytics | null;
  
  // UI state
  isLoading: boolean;
  error: string | null;
  
  // Actions
  loadTransactions: () => Promise<void>;
  addTransaction: (data) => Promise<void>;
}
```

### State Update Strategy

1. **Optimistic Updates**: Update UI immediately
2. **Rollback on Error**: Revert if API fails
3. **Background Sync**: Fetch latest after mutation

```typescript
addTransaction: async (data) => {
  // 1. Optimistic update
  const tempTransaction = { ...data, id: 'temp' };
  set(state => ({ 
    transactions: [tempTransaction, ...state.transactions] 
  }));
  
  try {
    // 2. API call
    const response = await createTransaction(data);
    
    // 3. Replace temp with real
    set(state => ({
      transactions: state.transactions.map(t => 
        t.id === 'temp' ? response.data : t
      )
    }));
  } catch (error) {
    // 4. Rollback on error
    set(state => ({
      transactions: state.transactions.filter(t => t.id !== 'temp'),
      error: error.message
    }));
  }
}
```

### Selector Optimization

```typescript
// Bad: Component re-renders on any store change
const { transactions, analytics, isLoading } = useTransactionStore();

// Good: Only re-renders when transactions change
const transactions = useTransactionStore(state => state.transactions);
```

## Security Architecture

### Defense in Depth

```
Layer 1: Input Validation (Client)
  ↓ Yup schemas, type checking
Layer 2: Sanitization
  ↓ DOMPurify, input cleaning
Layer 3: Secure Transport
  ↓ HTTPS, secure headers
Layer 4: Secure Storage
  ↓ HttpOnly cookies, encryption
Layer 5: API Validation (Server)
  ↓ Would validate again on backend
```

### XSS Prevention Strategy

```typescript
// 1. Input sanitization
const clean = sanitizeInput(userInput);

// 2. Output encoding
const safe = sanitizeHtml(clean);

// 3. CSP headers
Content-Security-Policy: default-src 'self'

// 4. React auto-escaping
<div>{transaction.description}</div> // Safe by default
```

### Token Security

```typescript
// Web: HttpOnly cookies
document.cookie = `token=${token}; HttpOnly; Secure; SameSite=Strict`;

// Mobile: Keychain (iOS) / KeyStore (Android)
await Keychain.setGenericPassword('auth_token', token);
```

## Performance Strategy

### 1. Code Splitting

```typescript
// Lazy load non-critical components
const Chart = lazy(() => import('./Chart'));

// Use Suspense for loading state
<Suspense fallback={<Loading />}>
  <Chart />
</Suspense>
```

### 2. Memoization

```typescript
// Memo components to prevent unnecessary re-renders
export const TransactionCard = memo(({ transaction }) => { ... });

// Memo expensive calculations
const analytics = useMemo(() => 
  calculateAnalytics(transactions), 
  [transactions]
);
```

### 3. Virtualization

```typescript
// Only render visible items
<Virtuoso
  data={transactions}
  itemContent={(index, transaction) => (
    <TransactionCard transaction={transaction} />
  )}
/>
```

### 4. Debouncing

```typescript
// Debounce search input
const debouncedSearch = useMemo(
  () => debounce((value) => setFilters({ search: value }), 300),
  []
);
```

### 5. Bundle Optimization

- Tree shaking (remove unused code)
- Minification
- Compression (gzip/brotli)
- Code splitting by route

### Performance Metrics

```typescript
// Measure component render time
const ProfiledComponent = () => {
  React.useEffect(() => {
    const start = performance.now();
    return () => {
      const end = performance.now();
      console.log(`Render time: ${end - start}ms`);
    };
  });
};
```

## Scalability Considerations

### 1. Horizontal Scaling

```typescript
// Stateless components enable easy scaling
// State lives in Zustand stores, not components
const TransactionCard = ({ transaction }) => {
  // No internal state, pure function of props
  return <Card>...</Card>;
};
```

### 2. Caching Strategy

```typescript
// Cache API responses
const cache = new Map();

const fetchWithCache = async (key) => {
  if (cache.has(key)) return cache.get(key);
  const data = await fetch(key);
  cache.set(key, data);
  return data;
};
```

### 3. Lazy Loading

```typescript
// Load routes on demand
const routes = [
  { path: '/', component: lazy(() => import('./Home')) },
  { path: '/dashboard', component: lazy(() => import('./Dashboard')) },
];
```

## Testing Architecture

### Testing Pyramid

```
     /\
    /  \  E2E (Playwright)
   /____\
  /      \ Integration Tests
 /________\
/__________\ Unit Tests (Jest)
```

### Test Coverage Goals

- Unit Tests: 80%+ coverage
- Integration Tests: Critical flows
- E2E Tests: Happy paths

### Example Test Structure

```typescript
describe('TransactionStore', () => {
  describe('loadTransactions', () => {
    it('should load transactions successfully', async () => {
      // Arrange
      const store = createStore();
      
      // Act
      await store.loadTransactions();
      
      // Assert
      expect(store.transactions).toHaveLength(10);
    });
    
    it('should handle errors gracefully', async () => {
      // Test error case
    });
  });
});
```

## Documentation Standards

### Code Comments

```typescript
/**
 * Sanitizes HTML content to prevent XSS attacks
 * Uses DOMPurify for robust sanitization
 * 
 * @param dirty - Unsanitized HTML string
 * @returns Sanitized HTML safe for rendering
 * 
 * @example
 * sanitizeHtml('<script>alert("xss")</script>')
 * // Returns: empty string (script removed)
 */
export const sanitizeHtml = (dirty: string): string => {
  // Implementation
};
```

### README Structure

Each package has:
- Purpose
- Installation
- Usage examples
- API reference
- Contributing guidelines

---

This architecture demonstrates:
✅ Production-ready patterns
✅ Scalable structure
✅ Maintainable code
✅ Security-first approach
✅ Performance optimization
✅ Comprehensive testing

