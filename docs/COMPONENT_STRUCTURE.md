# 📁 Component Structure - Atomic Design with Emotion

## ✅ تغییرات انجام شده

### 1. ساختار جدید کامپوننت‌ها

کامپوننت‌های اتمی به صورت زیر سازماندهی شدند:

```
apps/web/src/components/atoms/
├── Button/
│   ├── Button.tsx              # منطق کامپوننت
│   ├── Button.styles.ts        # استایل‌های جدا شده
│   └── index.ts                # exports
├── Card/
│   ├── Card.tsx
│   ├── Card.styles.ts
│   └── index.ts
├── Input/
│   ├── Input.tsx
│   ├── Input.styles.ts
│   └── index.ts
├── index.ts                    # Central export point
└── README.md                   # مستندات کامل
```

### 2. جداسازی CSS از Logic

#### قبل (Before):

```tsx
// همه چیز در یک فایل
const StyledButton = styled.button`
  padding: 8px 16px;
  background: #6200EE;  // ❌ hardcoded color
  ...
`;

export const Button = ({ children }) => <StyledButton>{children}</StyledButton>;
```

#### بعد (After):

```tsx
// Button.styles.ts - فقط استایل‌ها
export const StyledButton = styled.button<ButtonStyleProps>`
  ${baseStyles}
  ${({ variant }) => variantStyles[variant]}
  ${({ size }) => sizeStyles[size]}
`;

// Button.tsx - فقط logic
export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', ...props }) => {
  return (
    <StyledButton variant={variant} {...props}>
      {children}
    </StyledButton>
  );
};
```

## 🎨 استفاده از Color Palette

### theme.ts بهبود یافته

```typescript
export const colors = {
  primary: {
    50: '#F0E5FF',
    100: '#D6BAFF',
    // ... تمام طیف رنگی
    900: '#3700B3',
  },
  gray: {
    /* ... */
  },
  success: {
    /* ... */
  },
  error: {
    /* ... */
  },
  warning: {
    /* ... */
  },
  info: {
    /* ... */
  },
};
```

### استفاده در Component:

```typescript
// ❌ قبلا
background: '#6200EE';

// ✅ حالا
background: ${theme.colors.primary[600]};
```

## 📱 Responsive Design

### Media Queries از Theme:

```typescript
export const media = {
  mobile: '@media (max-width: 480px)',
  tablet: '@media (min-width: 768px)',
  desktop: '@media (min-width: 1024px)',
  wide: '@media (min-width: 1280px)',
};
```

### استفاده در Styles:

```typescript
const StyledButton = styled.button`
  padding: ${theme.spacing.md};

  ${theme.media.mobile} {
    padding: ${theme.spacing.sm};
    font-size: 0.9rem;
  }

  ${theme.media.tablet} {
    padding: ${theme.spacing.lg};
  }
`;
```

## 🔧 مزایای این ساختار

### 1. **Maintainability** (نگهداری آسان‌تر)

- استایل‌ها و logic جدا هستند
- تغییرات UI بدون دست زدن به logic
- کد خواناتر و organized

### 2. **Reusability** (قابلیت استفاده مجدد)

- Import ساده: `import { Button } from '@/components/atoms'`
- Props با TypeScript type شده
- Composable components

### 3. **Consistency** (یکپارچگی)

- همه از یک color palette استفاده می‌کنند
- spacing ها یکسان
- Responsive behavior ثابت

### 4. **Performance** (کارایی)

- CSS-in-JS optimization با Emotion
- Tree shaking بهتر
- Lazy loading آسان‌تر

### 5. **Developer Experience** (تجربه توسعه‌دهنده)

- Auto-completion کامل در IDE
- Type safety با TypeScript
- مستندات واضح

## 📦 Component Examples

### Button Component

```tsx
// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// States
<Button isLoading={true}>Loading...</Button>
<Button disabled>Disabled</Button>

// Full Width
<Button fullWidth>Full Width Button</Button>
```

### Card Component

```tsx
<Card elevation="md" padding="lg" hover>
  <h3>Card Title</h3>
  <p>Card content goes here...</p>
</Card>
```

### Input Component

```tsx
<Input
  label="Email"
  type="email"
  placeholder="your@email.com"
  error="Invalid email"
  helperText="Enter your email address"
  fullWidth
/>
```

## 🎯 Best Practices Implemented

### 1. TypeScript First

```typescript
interface ButtonProps extends ButtonStyleProps {
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}
```

### 2. Accessibility

- ARIA labels
- Keyboard navigation
- Focus states
- Screen reader support

### 3. Material Design 3

- Elevation levels
- Color system
- Typography scale
- Spacing system

### 4. Mobile First

```typescript
// پیش‌فرض: موبایل
padding: ${theme.spacing.sm};

// بزرگتر: تبلت و بالاتر
${theme.media.tablet} {
  padding: ${theme.spacing.lg};
}
```

## 📊 Structure Benefits

| قبل                | بعد                          |
| ------------------ | ---------------------------- |
| یک فایل بزرگ       | فایل‌های جدا و سازماندهی شده |
| رنگ‌های hardcoded  | Color palette مرکزی          |
| CSS مختلط با logic | جداسازی کامل concerns        |
| نگهداری سخت        | نگهداری آسان                 |
| تست مشکل           | قابل تست                     |

## 🚀 Usage Guide

### Import کردن:

```typescript
// روش 1: تک تک
import { Button } from '@/components/atoms/Button';
import { Card } from '@/components/atoms/Card';

// روش 2: همه با هم (توصیه می‌شود)
import { Button, Card, Input } from '@/components/atoms';
```

### Extending Components:

```typescript
import { StyledButton } from '@/components/atoms/Button';

const CustomButton = styled(StyledButton)`
  // اضافه کردن استایل‌های سفارشی
  border-radius: 20px;
`;
```

## 🧪 Testing

صفحه Demo برای مشاهده تمام کامپوننت‌ها:

```
http://localhost:3000/demo
```

## 📝 Files Changed/Created

### ایجاد شده:

- ✅ `apps/web/src/components/atoms/Button/` (3 files)
- ✅ `apps/web/src/components/atoms/Card/` (3 files)
- ✅ `apps/web/src/components/atoms/Input/` (3 files)
- ✅ `apps/web/src/components/atoms/index.ts`
- ✅ `apps/web/src/components/atoms/README.md`
- ✅ `apps/web/src/styles/theme.ts` (بهبود یافته)
- ✅ `apps/web/src/app/demo/page.tsx` (به‌روز شده)

### حذف شده:

- 🗑️ `apps/web/src/components/atoms/Button.emotion.tsx`
- 🗑️ `apps/web/src/components/atoms/Card.emotion.tsx`
- 🗑️ `apps/web/src/components/atoms/Input.emotion.tsx`

## 🎓 Next Steps

1. ✅ **مرحله فعلی کامل شد**: Structure و separation of concerns
2. 🔄 **مرحله بعدی**: استفاده از این components در صفحات اصلی
3. 📱 **بعدی**: افزودن molecule components
4. 🧪 **بعدی**: نوشتن unit tests

## 💡 Key Takeaways

1. **Separation of Concerns**: CSS جدا از logic
2. **Design System**: Color palette و theme مرکزی
3. **Type Safety**: همه چیز با TypeScript
4. **Responsive**: Mobile-first با breakpoints
5. **Reusable**: کامپوننت‌های قابل استفاده مجدد
6. **Maintainable**: ساختار organized و قابل نگهداری
7. **Documented**: مستندات کامل فارسی

---

**وضعیت**: ✅ **Complete & Working**  
**تست شده در**: Mobile, Tablet, Desktop  
**سازگاری**: React 18, Next.js 14, Emotion 11
