# 🎨 Emotion Components Guide

راهنمای کامل استفاده از کامپوننت‌های Atomic Design با Emotion

---

## 📋 فهرست مطالب

1. [معرفی](#معرفی)
2. [نصب و راه‌اندازی](#نصب-و-راه‌اندازی)
3. [Theme System](#theme-system)
4. [کامپوننت‌های Atomic](#کامپوننت‌های-atomic)
5. [Responsive Design](#responsive-design)
6. [بهترین روش‌ها](#بهترین-روش‌ها)

---

## معرفی

### چرا Emotion؟

| ویژگی                 | Tailwind CSS | Emotion + Styled | انتخاب         |
| --------------------- | ------------ | ---------------- | -------------- |
| **Type Safety**       | ❌           | ✅               | ✅ Emotion     |
| **Dynamic Styling**   | محدود        | کامل             | ✅ Emotion     |
| **Component Scoped**  | ❌           | ✅               | ✅ Emotion     |
| **Theme Integration** | خوب          | عالی             | ✅ Emotion     |
| **Bundle Size**       | کوچک         | کوچک             | ✅ هر دو خوبند |
| **Developer DX**      | عالی         | عالی             | ✅ هر دو خوبند |

### مزایای Emotion:

- ✅ **CSS-in-JS قدرتمند**: استایل‌ها در کنار کامپوننت
- ✅ **Type-Safe**: TypeScript support کامل
- ✅ **Dynamic**: استایل‌های پویا براساس props
- ✅ **Scoped**: هیچ conflict رنگی نداریم
- ✅ **Theme**: Color palette و design tokens مرکزی
- ✅ **SSR Ready**: Server-side rendering support

---

## نصب و راه‌اندازی

### 1. نصب Dependencies

```bash
cd apps/web
npm install @emotion/react @emotion/styled
```

### 2. ساختار فایل‌ها

```
apps/web/src/
├── styles/
│   └── theme.ts                 # Theme configuration
├── components/
│   ├── atoms/                   # Atomic components
│   │   ├── Button.emotion.tsx
│   │   ├── Card.emotion.tsx
│   │   └── Input.emotion.tsx
│   ├── molecules/               # Composite components
│   └── organisms/               # Complex components
└── app/
    └── demo/
        └── page.tsx             # صفحه نمایش
```

### 3. مشاهده Demo

```
http://localhost:3000/demo
```

---

## Theme System

### Color Palette

ما از یک **Color Palette مرکزی** استفاده می‌کنیم:

```typescript
// apps/web/src/styles/theme.ts

export const colors = {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    // ... تا 900
  },
  success: {
    50: '#f0fdf4',
    // ... شامل همه سطوح
  },
  error: {
    50: '#fef2f2',
    // ...
  },
};
```

### استفاده از Theme

```typescript
import { theme } from '@/styles/theme';
import styled from '@emotion/styled';

const MyComponent = styled.div`
  /* ❌ بد - رنگ hardcoded */
  background: #3b82f6;

  /* ✅ خوب - از theme استفاده */
  background: ${theme.colors.primary[500]};
  padding: ${theme.spacing.md};
  border-radius: ${theme.borderRadius.lg};
`;
```

### Breakpoints

```typescript
export const breakpoints = {
  mobile: '320px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1440px',
};

export const media = {
  mobile: `@media (min-width: ${breakpoints.mobile})`,
  tablet: `@media (min-width: ${breakpoints.tablet})`,
  desktop: `@media (min-width: ${breakpoints.desktop})`,
  wide: `@media (min-width: ${breakpoints.wide})`,
};
```

---

## کامپوننت‌های Atomic

### 1. Button (دکمه)

**مسیر**: `apps/web/src/components/atoms/Button.emotion.tsx`

#### استفاده پایه:

```typescript
import { EmotionButton } from '@/components/atoms/Button.emotion';

<EmotionButton variant="primary">کلیک کنید</EmotionButton>
```

#### Variants:

```typescript
<EmotionButton variant="primary">اصلی</EmotionButton>
<EmotionButton variant="secondary">ثانویه</EmotionButton>
<EmotionButton variant="outline">حاشیه‌دار</EmotionButton>
<EmotionButton variant="ghost">شفاف</EmotionButton>
```

#### Sizes:

```typescript
<EmotionButton size="sm">کوچک</EmotionButton>
<EmotionButton size="md">متوسط</EmotionButton>
<EmotionButton size="lg">بزرگ</EmotionButton>
```

#### با آیکون:

```typescript
<EmotionButton
  leftIcon={<IconCheck />}
  rightIcon={<IconArrow />}
>
  با آیکون
</EmotionButton>
```

#### Loading State:

```typescript
<EmotionButton isLoading={isSubmitting}>
  {isSubmitting ? 'در حال ارسال...' : 'ارسال'}
</EmotionButton>
```

#### Props کامل:

```typescript
interface EmotionButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
}
```

---

### 2. Card (کارت)

**مسیر**: `apps/web/src/components/atoms/Card.emotion.tsx`

#### استفاده پایه:

```typescript
import { EmotionCard } from '@/components/atoms/Card.emotion';

<EmotionCard>
  <h3>عنوان کارت</h3>
  <p>محتوای کارت</p>
</EmotionCard>
```

#### Elevation (سایه):

```typescript
<EmotionCard elevation="none">بدون سایه</EmotionCard>
<EmotionCard elevation="sm">سایه کوچک</EmotionCard>
<EmotionCard elevation="md">سایه متوسط</EmotionCard>
<EmotionCard elevation="lg">سایه بزرگ</EmotionCard>
```

#### Padding:

```typescript
<EmotionCard padding="none">بدون فاصله</EmotionCard>
<EmotionCard padding="sm">فاصله کم</EmotionCard>
<EmotionCard padding="md">فاصله متوسط</EmotionCard>
<EmotionCard padding="lg">فاصله زیاد</EmotionCard>
```

#### Hover Effect:

```typescript
<EmotionCard hover>
  ماوس را روی من بکشید
</EmotionCard>
```

#### Props کامل:

```typescript
interface EmotionCardProps {
  elevation?: 'none' | 'sm' | 'md' | 'lg';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}
```

---

### 3. Input (اینپوت)

**مسیر**: `apps/web/src/components/atoms/Input.emotion.tsx`

#### استفاده پایه:

```typescript
import { EmotionInput } from '@/components/atoms/Input.emotion';

<EmotionInput
  label="نام"
  placeholder="نام خود را وارد کنید"
  fullWidth
/>
```

#### با Validation:

```typescript
<EmotionInput
  label="ایمیل"
  type="email"
  error="ایمیل معتبر نیست"
  fullWidth
/>

<EmotionInput
  label="توضیحات"
  helperText="حداکثر ۲۰۰ کاراکتر"
  fullWidth
/>
```

#### با آیکون:

```typescript
<EmotionInput
  label="جستجو"
  leftIcon={<SearchIcon />}
  rightIcon={<ClearIcon />}
/>
```

#### با React Hook Form:

```typescript
import { useForm } from 'react-hook-form';

const { register, formState: { errors } } = useForm();

<EmotionInput
  {...register('email')}
  label="ایمیل"
  error={errors.email?.message}
  fullWidth
/>
```

#### Props کامل:

```typescript
interface EmotionInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  // + همه props استاندارد input
}
```

---

## Responsive Design

### استفاده از Breakpoints

```typescript
import styled from '@emotion/styled';
import { theme } from '@/styles/theme';

const ResponsiveContainer = styled.div`
  padding: ${theme.spacing.sm};

  ${theme.media.mobile} {
    padding: ${theme.spacing.md};
  }

  ${theme.media.tablet} {
    padding: ${theme.spacing.lg};
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  ${theme.media.desktop} {
    padding: ${theme.spacing.xl};
    grid-template-columns: repeat(3, 1fr);
  }

  ${theme.media.wide} {
    max-width: 1440px;
    margin: 0 auto;
  }
`;
```

### Grid Responsive:

```typescript
const Grid = styled.div`
  display: grid;
  gap: ${theme.spacing.md};

  /* Mobile: 1 ستون */
  ${theme.media.mobile} {
    grid-template-columns: 1fr;
  }

  /* Tablet: 2 ستون */
  ${theme.media.tablet} {
    grid-template-columns: repeat(2, 1fr);
  }

  /* Desktop: 3 ستون */
  ${theme.media.desktop} {
    grid-template-columns: repeat(3, 1fr);
  }
`;
```

### Typography Responsive:

```typescript
const Title = styled.h1`
  font-weight: ${theme.typography.fontWeight.bold};

  ${theme.media.mobile} {
    font-size: ${theme.typography.fontSize.xl};
  }

  ${theme.media.tablet} {
    font-size: ${theme.typography.fontSize['2xl']};
  }

  ${theme.media.desktop} {
    font-size: ${theme.typography.fontSize['3xl']};
  }
`;
```

---

## بهترین روش‌ها

### 1. استفاده از Theme، نه Hardcoded Values

```typescript
// ❌ بد
const Button = styled.button`
  background: #3b82f6;
  padding: 16px;
  border-radius: 8px;
`;

// ✅ خوب
const Button = styled.button`
  background: ${theme.colors.primary[500]};
  padding: ${theme.spacing.md};
  border-radius: ${theme.borderRadius.md};
`;
```

### 2. Component Reusability

```typescript
// ✅ خوب - کامپوننت قابل استفاده مجدد
interface ButtonProps {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}

const Button = styled.button<ButtonProps>`
  ${({ variant = 'primary' }) =>
    variant === 'primary'
      ? css`
          background: ${theme.colors.primary[500]};
        `
      : css`
          background: ${theme.colors.gray[500]};
        `}

  ${({ size = 'md' }) => sizeStyles[size]}
`;
```

### 3. Responsive First

```typescript
// ✅ خوب - Mobile First
const Container = styled.div`
  /* Mobile (default) */
  padding: ${theme.spacing.sm};
  font-size: ${theme.typography.fontSize.sm};

  /* Tablet */
  ${theme.media.tablet} {
    padding: ${theme.spacing.md};
    font-size: ${theme.typography.fontSize.base};
  }

  /* Desktop */
  ${theme.media.desktop} {
    padding: ${theme.spacing.lg};
    font-size: ${theme.typography.fontSize.lg};
  }
`;
```

### 4. Type Safety

```typescript
// ✅ خوب - با TypeScript
interface CardProps {
  elevation?: 'sm' | 'md' | 'lg'; // محدود به مقادیر مشخص
  padding?: keyof typeof theme.spacing; // فقط از spacing های theme
}

const Card = styled.div<CardProps>`
  box-shadow: ${({ elevation = 'md' }) => theme.shadows[elevation]};
  padding: ${({ padding = 'md' }) => theme.spacing[padding]};
`;
```

### 5. Performance

```typescript
// ✅ خوب - استفاده از css helper
import { css } from '@emotion/react';

const baseStyles = css`
  padding: ${theme.spacing.md};
  border-radius: ${theme.borderRadius.md};
`;

const Button = styled.button`
  ${baseStyles}
  background: ${theme.colors.primary[500]};
`;
```

---

## نمونه کامل: Login Form

```typescript
import styled from '@emotion/styled';
import { theme } from '@/styles/theme';
import { EmotionButton } from '@/components/atoms/Button.emotion';
import { EmotionCard } from '@/components/atoms/Card.emotion';
import { EmotionInput } from '@/components/atoms/Input.emotion';
import { useForm } from 'react-hook-form';

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-center;
  background: linear-gradient(
    135deg,
    ${theme.colors.primary[50]} 0%,
    ${theme.colors.primary[100]} 100%
  );
  padding: ${theme.spacing.md};

  ${theme.media.tablet} {
    padding: ${theme.spacing.xl};
  }
`;

const FormCard = styled(EmotionCard)`
  width: 100%;
  max-width: 400px;

  ${theme.media.tablet} {
    max-width: 500px;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

const Title = styled.h1`
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  text-align: center;
  margin-bottom: ${theme.spacing.md};

  ${theme.media.tablet} {
    font-size: ${theme.typography.fontSize['3xl']};
  }
`;

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    // Handle login
  };

  return (
    <Container>
      <FormCard elevation="lg" padding="lg">
        <Title>ورود به سیستم</Title>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <EmotionInput
            {...register('email', { required: 'ایمیل الزامی است' })}
            label="ایمیل"
            type="email"
            placeholder="example@email.com"
            error={errors.email?.message}
            fullWidth
            leftIcon={<EmailIcon />}
          />

          <EmotionInput
            {...register('password', { required: 'رمز عبور الزامی است' })}
            label="رمز عبور"
            type="password"
            placeholder="******"
            error={errors.password?.message}
            fullWidth
            leftIcon={<LockIcon />}
          />

          <EmotionButton
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isSubmitting}
          >
            ورود
          </EmotionButton>
        </Form>
      </FormCard>
    </Container>
  );
}
```

---

## مقایسه: قبل و بعد

### ❌ قبل (Tailwind - Hardcoded):

```typescript
<button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white">
  کلیک کنید
</button>
```

**مشکلات:**

- رنگ‌ها hardcoded
- غیر قابل استفاده مجدد
- Type-safe نیست
- تغییر theme سخته

### ✅ بعد (Emotion - Theme-based):

```typescript
<EmotionButton variant="primary" size="md">
  کلیک کنید
</EmotionButton>
```

**مزایا:**

- ✅ از theme استفاده می‌کنه
- ✅ کاملاً reusable
- ✅ Type-safe
- ✅ تغییر theme آسون
- ✅ Responsive built-in

---

## خلاصه

### چیزهایی که یاد گرفتیم:

1. ✅ Theme System با Color Palette مرکزی
2. ✅ کامپوننت‌های Atomic با Emotion
3. ✅ Responsive Design با Breakpoints
4. ✅ Type-Safe Styling
5. ✅ Best Practices

### فایل‌های مهم:

```
📁 apps/web/src/
├── 📄 styles/theme.ts           # Theme configuration
├── 📁 components/atoms/
│   ├── 📄 Button.emotion.tsx
│   ├── 📄 Card.emotion.tsx
│   └── 📄 Input.emotion.tsx
└── 📁 app/demo/
    └── 📄 page.tsx              # نمونه استفاده
```

### منابع:

- [Emotion Documentation](https://emotion.sh/docs/introduction)
- [Theme UI](https://theme-ui.com/)
- [Material Design 3](https://m3.material.io/)

---

**ساخته شده با ❤️ برای مصاحبه Senior Frontend Developer**
