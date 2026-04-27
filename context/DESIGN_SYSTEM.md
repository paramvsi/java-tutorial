# Java Interview Prep — Design System

A complete design specification for typography, colors, spacing, and component styling across all 25 topics.

---

## Table of Contents

1. [Color System](#color-system)
2. [Typography](#typography)
3. [Spacing & Layout](#spacing--layout)
4. [Component Styles](#component-styles)
5. [Code Blocks](#code-blocks)
6. [Topic-Specific Theming](#topic-specific-theming)
7. [Dark Mode](#dark-mode)
8. [Accessibility](#accessibility)

---

## Color System

### Topic Color Families

Each topic family shares a color spectrum for visual grouping.

#### 🔵 Core Java Family (Blue Spectrum)

| Topic | Primary | Light BG | Dark | Text on Light |
|-------|---------|----------|------|---------------|
| Core Java | `#1565C0` | `#E3F2FD` | `#0D47A1` | `#0D47A1` |
| OOP | `#3949AB` | `#E8EAF6` | `#283593` | `#1A237E` |
| Exceptions | `#0288D1` | `#E1F5FE` | `#01579B` | `#01579B` |

```css
/* Usage */
.topic-core-java {
  --topic-primary: #1565C0;
  --topic-light: #E3F2FD;
  --topic-dark: #0D47A1;
  --topic-text: #0D47A1;
}
```

#### 🟣 Collections & Data Family (Purple/Pink Spectrum)

| Topic | Primary | Light BG | Dark | Text on Light |
|-------|---------|----------|------|---------------|
| Collections | `#7B1FA2` | `#F3E5F5` | `#6A1B9A` | `#4A148C` |
| Generics | `#512DA8` | `#EDE7F6` | `#4527A0` | `#311B92` |
| Functional | `#C2185B` | `#FCE4EC` | `#AD1457` | `#880E4F` |
| Streams | `#AD1457` | `#F8BBD9` | `#880E4F` | `#880E4F` |

#### 🟠 Concurrency & Performance Family (Orange/Amber Spectrum)

| Topic | Primary | Light BG | Dark | Text on Light |
|-------|---------|----------|------|---------------|
| Multithreading | `#E65100` | `#FFF3E0` | `#BF360C` | `#BF360C` |
| I/O & NIO | `#BF360C` | `#FBE9E7` | `#8D2608` | `#8D2608` |
| Date/Time | `#FF8F00` | `#FFECB3` | `#E65100` | `#E65100` |

#### 🔴 Advanced Java Family (Red/Brown Spectrum)

| Topic | Primary | Light BG | Dark | Text on Light |
|-------|---------|----------|------|---------------|
| Reflection | `#C62828` | `#FFEBEE` | `#B71C1C` | `#B71C1C` |
| Annotations | `#5D4037` | `#EFEBE9` | `#4E342E` | `#3E2723` |
| Memory | `#B71C1C` | `#FFCDD2` | `#8B1515` | `#8B1515` |
| JVM | `#4E342E` | `#D7CCC8` | `#3E2723` | `#3E2723` |

#### 🟢 Spring Ecosystem Family (Green Spectrum)

| Topic | Primary | Light BG | Dark | Text on Light |
|-------|---------|----------|------|---------------|
| Spring Core | `#2E7D32` | `#E8F5E9` | `#1B5E20` | `#1B5E20` |
| Spring Boot | `#388E3C` | `#C8E6C9` | `#2E7D32` | `#1B5E20` |
| Security | `#689F38` | `#DCEDC8` | `#558B2F` | `#33691E` |
| Databases | `#558B2F` | `#F1F8E9` | `#33691E` | `#33691E` |

#### 🔷 Architecture & Cloud Family (Teal/Cyan Spectrum)

| Topic | Primary | Light BG | Dark | Text on Light |
|-------|---------|----------|------|---------------|
| Microservices | `#00838F` | `#E0F7FA` | `#006064` | `#006064` |
| Design Patterns | `#00695C` | `#E0F2F1` | `#004D40` | `#004D40` |
| Messaging | `#00796B` | `#B2DFDB` | `#00695C` | `#004D40` |

#### ⬛ DevOps & Modern Family (Gray/Slate Spectrum)

| Topic | Primary | Light BG | Dark | Text on Light |
|-------|---------|----------|------|---------------|
| Cloud/DevOps | `#455A64` | `#ECEFF1` | `#37474F` | `#263238` |
| CI/CD | `#37474F` | `#CFD8DC` | `#263238` | `#263238` |
| Testing | `#616161` | `#F5F5F5` | `#424242` | `#212121` |
| Modern Java | `#F9A825` | `#FFF8E1` | `#F57F17` | `#E65100` |

### Semantic Colors

```css
:root {
  /* Success */
  --color-success: #10B981;
  --color-success-light: #D1FAE5;
  --color-success-dark: #059669;
  
  /* Warning */
  --color-warning: #F59E0B;
  --color-warning-light: #FEF3C7;
  --color-warning-dark: #D97706;
  
  /* Error */
  --color-error: #EF4444;
  --color-error-light: #FEE2E2;
  --color-error-dark: #DC2626;
  
  /* Info */
  --color-info: #3B82F6;
  --color-info-light: #DBEAFE;
  --color-info-dark: #2563EB;
}
```

### Neutral Colors

```css
:root {
  /* Gray Scale */
  --gray-50: #FAFAFA;
  --gray-100: #F4F4F5;
  --gray-200: #E4E4E7;
  --gray-300: #D4D4D8;
  --gray-400: #A1A1AA;
  --gray-500: #71717A;
  --gray-600: #52525B;
  --gray-700: #3F3F46;
  --gray-800: #27272A;
  --gray-900: #18181B;
  --gray-950: #09090B;
}
```

---

## Typography

### Font Families

```css
:root {
  /* Primary - UI and Body */
  --font-sans: 'Geist', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  
  /* Code */
  --font-mono: 'Geist Mono', 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
  
  /* Display - Optional for headings */
  --font-display: 'Cal Sans', 'Geist', sans-serif;
}
```

### Font Installation

```bash
# Using next/font (recommended)
npm install @next/font
```

```tsx
// app/layout.tsx
import { GeistSans, GeistMono } from 'geist/font'

export default function RootLayout({ children }) {
  return (
    <html className={`${GeistSans.variable} ${GeistMono.variable}`}>
      {children}
    </html>
  )
}
```

### Type Scale

| Element | Size | Weight | Line Height | Letter Spacing |
|---------|------|--------|-------------|----------------|
| Display | 48px / 3rem | 700 | 1.1 | -0.02em |
| H1 | 36px / 2.25rem | 700 | 1.2 | -0.02em |
| H2 | 28px / 1.75rem | 600 | 1.3 | -0.01em |
| H3 | 22px / 1.375rem | 600 | 1.4 | 0 |
| H4 | 18px / 1.125rem | 600 | 1.4 | 0 |
| Body Large | 18px / 1.125rem | 400 | 1.7 | 0 |
| Body | 16px / 1rem | 400 | 1.7 | 0 |
| Body Small | 14px / 0.875rem | 400 | 1.6 | 0 |
| Caption | 12px / 0.75rem | 500 | 1.5 | 0.01em |
| Code | 14px / 0.875rem | 400 | 1.6 | 0 |
| Code Small | 12px / 0.75rem | 400 | 1.5 | 0 |

### Typography CSS

```css
/* Headings */
h1, .h1 {
  font-family: var(--font-display);
  font-size: 2.25rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--gray-900);
}

h2, .h2 {
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--gray-900);
  margin-top: 2.5rem;
  margin-bottom: 1rem;
}

h3, .h3 {
  font-family: var(--font-sans);
  font-size: 1.375rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--gray-800);
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}

h4, .h4 {
  font-family: var(--font-sans);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--gray-800);
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
}

/* Body Text */
p, .body {
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.7;
  color: var(--gray-700);
  margin-bottom: 1.25rem;
}

.body-large {
  font-size: 1.125rem;
  line-height: 1.7;
}

.body-small {
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--gray-600);
}

/* Caption & Labels */
.caption {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: 0.01em;
  color: var(--gray-500);
  text-transform: uppercase;
}

.label {
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.4;
  color: var(--gray-700);
}

/* Links */
a {
  color: var(--color-info);
  text-decoration: none;
  transition: color 0.15s ease;
}

a:hover {
  color: var(--color-info-dark);
  text-decoration: underline;
}

/* Lists */
ul, ol {
  padding-left: 1.5rem;
  margin-bottom: 1.25rem;
}

li {
  margin-bottom: 0.5rem;
  line-height: 1.7;
}

/* Strong & Emphasis */
strong, b {
  font-weight: 600;
  color: var(--gray-900);
}

em, i {
  font-style: italic;
}
```

---

## Spacing & Layout

### Spacing Scale

```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
}
```

### Layout Containers

```css
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-4);
}

.container-narrow {
  max-width: 768px;
}

.container-wide {
  max-width: 1400px;
}

/* Content area (for lessons) */
.content {
  max-width: 720px;
  margin: 0 auto;
}
```

### Grid System

```css
.grid {
  display: grid;
  gap: var(--space-4);
}

.grid-2 { grid-template-columns: repeat(2, 1fr); }
.grid-3 { grid-template-columns: repeat(3, 1fr); }
.grid-4 { grid-template-columns: repeat(4, 1fr); }

/* Responsive */
@media (max-width: 768px) {
  .grid-2, .grid-3, .grid-4 {
    grid-template-columns: 1fr;
  }
}
```

### Border Radius

```css
:root {
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-2xl: 24px;
  --radius-full: 9999px;
}
```

### Shadows

```css
:root {
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}
```

---

## Component Styles

### Buttons

```css
/* Base Button */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.4;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s ease;
}

/* Primary Button */
.btn-primary {
  background: var(--gray-900);
  color: white;
  border: none;
}

.btn-primary:hover {
  background: var(--gray-800);
}

/* Secondary Button */
.btn-secondary {
  background: white;
  color: var(--gray-700);
  border: 1px solid var(--gray-300);
}

.btn-secondary:hover {
  background: var(--gray-50);
  border-color: var(--gray-400);
}

/* Topic-colored Button */
.btn-topic {
  background: var(--topic-primary);
  color: white;
  border: none;
}

.btn-topic:hover {
  background: var(--topic-dark);
}

/* Button Sizes */
.btn-sm {
  padding: var(--space-1) var(--space-3);
  font-size: 0.75rem;
}

.btn-lg {
  padding: var(--space-3) var(--space-6);
  font-size: 1rem;
}
```

### Cards

```css
/* Base Card */
.card {
  background: white;
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  transition: all 0.2s ease;
}

.card:hover {
  border-color: var(--gray-300);
  box-shadow: var(--shadow-md);
}

/* Topic Card (with colored left border) */
.card-topic {
  border-left: 4px solid var(--topic-primary);
  background: var(--topic-light);
}

/* Lesson Card */
.card-lesson {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.card-lesson-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--gray-900);
}

.card-lesson-description {
  font-size: 0.875rem;
  color: var(--gray-600);
  line-height: 1.6;
}

.card-lesson-meta {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  font-size: 0.75rem;
  color: var(--gray-500);
}
```

### Badges & Tags

```css
/* Badge */
.badge {
  display: inline-flex;
  align-items: center;
  padding: var(--space-1) var(--space-2);
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: var(--radius-full);
}

/* Difficulty Badges */
.badge-beginner {
  background: #D1FAE5;
  color: #065F46;
}

.badge-intermediate {
  background: #FEF3C7;
  color: #92400E;
}

.badge-advanced {
  background: #FEE2E2;
  color: #991B1B;
}

/* Topic Badge */
.badge-topic {
  background: var(--topic-light);
  color: var(--topic-text);
}

/* Tag */
.tag {
  display: inline-flex;
  align-items: center;
  padding: var(--space-1) var(--space-3);
  font-size: 0.75rem;
  font-weight: 400;
  background: var(--gray-100);
  color: var(--gray-600);
  border-radius: var(--radius-md);
}
```

### Callouts

```css
/* Base Callout */
.callout {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  margin: var(--space-6) 0;
}

.callout-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
}

.callout-content {
  flex: 1;
}

.callout-title {
  font-weight: 600;
  margin-bottom: var(--space-1);
}

.callout-body {
  font-size: 0.875rem;
  line-height: 1.6;
}

/* Callout Variants */
.callout-info {
  background: var(--color-info-light);
  border-left: 4px solid var(--color-info);
}

.callout-info .callout-icon { color: var(--color-info); }
.callout-info .callout-title { color: var(--color-info-dark); }

.callout-warning {
  background: var(--color-warning-light);
  border-left: 4px solid var(--color-warning);
}

.callout-warning .callout-icon { color: var(--color-warning); }
.callout-warning .callout-title { color: var(--color-warning-dark); }

.callout-success {
  background: var(--color-success-light);
  border-left: 4px solid var(--color-success);
}

.callout-success .callout-icon { color: var(--color-success); }
.callout-success .callout-title { color: var(--color-success-dark); }

.callout-error {
  background: var(--color-error-light);
  border-left: 4px solid var(--color-error);
}

.callout-error .callout-icon { color: var(--color-error); }
.callout-error .callout-title { color: var(--color-error-dark); }

/* Interview Tip (special callout) */
.callout-tip {
  background: linear-gradient(135deg, var(--topic-light) 0%, white 100%);
  border: 1px solid var(--topic-primary);
  border-left: 4px solid var(--topic-primary);
}

.callout-tip .callout-icon { color: var(--topic-primary); }
.callout-tip .callout-title { color: var(--topic-dark); }
```

---

## Code Blocks

### Inline Code

```css
code:not(pre code) {
  font-family: var(--font-mono);
  font-size: 0.875em;
  font-weight: 400;
  padding: 0.2em 0.4em;
  background: var(--gray-100);
  border-radius: var(--radius-sm);
  color: var(--gray-800);
}

/* Topic-colored inline code */
.topic-code {
  background: var(--topic-light);
  color: var(--topic-text);
}
```

### Code Block Container

```css
/* Code block wrapper */
.code-block {
  position: relative;
  margin: var(--space-6) 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--gray-950);
}

/* Code block header (optional - shows language/filename) */
.code-block-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-2) var(--space-4);
  background: var(--gray-900);
  border-bottom: 1px solid var(--gray-800);
}

.code-block-language {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--gray-400);
  text-transform: uppercase;
}

.code-block-filename {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--gray-300);
}

/* Copy button */
.code-block-copy {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1) var(--space-2);
  font-size: 0.75rem;
  color: var(--gray-400);
  background: transparent;
  border: 1px solid var(--gray-700);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s ease;
}

.code-block-copy:hover {
  color: var(--gray-200);
  border-color: var(--gray-600);
  background: var(--gray-800);
}

/* Pre element */
.code-block pre {
  margin: 0;
  padding: var(--space-4);
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  line-height: 1.6;
  tab-size: 2;
}

/* Line numbers */
.code-block.with-line-numbers pre {
  padding-left: 3.5rem;
}

.code-block-line-number {
  position: absolute;
  left: 0;
  width: 3rem;
  padding-right: var(--space-2);
  text-align: right;
  color: var(--gray-600);
  user-select: none;
}

/* Line highlighting */
.code-block-line.highlighted {
  background: rgba(255, 255, 255, 0.1);
  margin: 0 calc(var(--space-4) * -1);
  padding: 0 var(--space-4);
  border-left: 3px solid var(--topic-primary);
}

/* Word highlighting */
.code-block-word.highlighted {
  background: rgba(255, 255, 0, 0.2);
  padding: 0.1em 0.2em;
  border-radius: var(--radius-sm);
}
```

### Syntax Highlighting Theme (Shiki)

```css
/* Token colors for dark theme */
.shiki {
  --shiki-color-text: #E4E4E7;
  --shiki-color-background: transparent;
  --shiki-token-constant: #79C0FF;
  --shiki-token-string: #A5D6FF;
  --shiki-token-comment: #6E7681;
  --shiki-token-keyword: #FF7B72;
  --shiki-token-parameter: #FFA657;
  --shiki-token-function: #D2A8FF;
  --shiki-token-string-expression: #A5D6FF;
  --shiki-token-punctuation: #E4E4E7;
  --shiki-token-link: #A5D6FF;
}

/* Java-specific token colors */
.language-java {
  --shiki-token-keyword: #FF7B72;       /* public, class, void, etc. */
  --shiki-token-string: #A5D6FF;        /* "strings" */
  --shiki-token-comment: #6E7681;       /* // comments */
  --shiki-token-function: #D2A8FF;      /* method names */
  --shiki-token-constant: #79C0FF;      /* constants, numbers */
  --shiki-token-parameter: #FFA657;     /* parameters, annotations */
  --shiki-token-punctuation: #E4E4E7;   /* brackets, semicolons */
}
```

### Code Block with Topic Theme

```css
/* Topic-colored code block header */
.code-block.topic-themed .code-block-header {
  background: var(--topic-primary);
}

.code-block.topic-themed .code-block-language,
.code-block.topic-themed .code-block-filename {
  color: white;
}

.code-block.topic-themed .code-block-line.highlighted {
  border-left-color: var(--topic-primary);
}
```

---

## Topic-Specific Theming

### How to Apply Topic Colors

Each lesson page should set CSS variables based on its topic:

```tsx
// In your lesson layout
export default function LessonLayout({ topic, children }) {
  const topicColors = TOPICS[topic];
  
  return (
    <div
      style={{
        '--topic-primary': topicColors.color,
        '--topic-light': topicColors.lightBg,
        '--topic-dark': topicColors.dark,
        '--topic-text': topicColors.text,
      }}
    >
      {children}
    </div>
  );
}
```

### Topic Header

```css
.lesson-header {
  padding: var(--space-8) 0;
  background: var(--topic-light);
  border-bottom: 3px solid var(--topic-primary);
}

.lesson-header-breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 0.875rem;
  color: var(--topic-text);
  margin-bottom: var(--space-4);
}

.lesson-header-title {
  font-size: 2.25rem;
  font-weight: 700;
  color: var(--topic-dark);
  margin-bottom: var(--space-3);
}

.lesson-header-description {
  font-size: 1.125rem;
  color: var(--topic-text);
  opacity: 0.8;
  max-width: 600px;
}
```

### Sidebar Topic Groups

```css
.sidebar-topic-group {
  margin-bottom: var(--space-4);
}

.sidebar-topic-header {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--topic-text);
  background: var(--topic-light);
  border-radius: var(--radius-md);
}

.sidebar-topic-indicator {
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);
  background: var(--topic-primary);
}

.sidebar-lesson-link {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  padding-left: var(--space-6);
  font-size: 0.875rem;
  color: var(--gray-600);
  border-radius: var(--radius-md);
  transition: all 0.15s ease;
}

.sidebar-lesson-link:hover {
  background: var(--gray-100);
  color: var(--gray-900);
}

.sidebar-lesson-link.active {
  background: var(--topic-light);
  color: var(--topic-dark);
  font-weight: 500;
}
```

---

## Dark Mode

### Dark Mode Variables

```css
/* Dark mode color overrides */
[data-theme="dark"] {
  /* Backgrounds */
  --gray-50: #18181B;
  --gray-100: #27272A;
  --gray-200: #3F3F46;
  --gray-300: #52525B;
  --gray-400: #71717A;
  --gray-500: #A1A1AA;
  --gray-600: #D4D4D8;
  --gray-700: #E4E4E7;
  --gray-800: #F4F4F5;
  --gray-900: #FAFAFA;
  --gray-950: #FFFFFF;
  
  /* Topic colors in dark mode - slightly desaturated */
  --topic-light: color-mix(in srgb, var(--topic-primary) 15%, #18181B);
  --topic-text: color-mix(in srgb, var(--topic-primary) 80%, white);
}

/* Component adjustments for dark mode */
[data-theme="dark"] .card {
  background: var(--gray-100);
  border-color: var(--gray-200);
}

[data-theme="dark"] .code-block {
  background: #0D0D0D;
}

[data-theme="dark"] .callout-info {
  background: rgba(59, 130, 246, 0.15);
}

[data-theme="dark"] .callout-warning {
  background: rgba(245, 158, 11, 0.15);
}

[data-theme="dark"] .callout-success {
  background: rgba(16, 185, 129, 0.15);
}

[data-theme="dark"] .callout-error {
  background: rgba(239, 68, 68, 0.15);
}
```

### Theme Toggle

```tsx
// Using next-themes
import { useTheme } from 'next-themes'

function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  
  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}
```

---

## Accessibility

### Focus States

```css
/* Focus ring for all interactive elements */
:focus-visible {
  outline: 2px solid var(--color-info);
  outline-offset: 2px;
}

/* Topic-colored focus for lesson content */
.lesson-content :focus-visible {
  outline-color: var(--topic-primary);
}

/* Skip link */
.skip-link {
  position: absolute;
  top: -100%;
  left: var(--space-4);
  padding: var(--space-2) var(--space-4);
  background: var(--gray-900);
  color: white;
  border-radius: var(--radius-md);
  z-index: 100;
  transition: top 0.2s ease;
}

.skip-link:focus {
  top: var(--space-4);
}
```

### Color Contrast

All text colors meet WCAG AA standards:
- Normal text: 4.5:1 contrast ratio minimum
- Large text (18px+): 3:1 contrast ratio minimum

### Motion Preferences

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Screen Reader Utilities

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

---

## Quick Reference

### Tailwind Class Mapping

| CSS Variable | Tailwind Class |
|--------------|----------------|
| `--topic-primary` | `bg-topic` / `text-topic` |
| `--topic-light` | `bg-topic-light` |
| `--space-4` | `p-4` / `m-4` / `gap-4` |
| `--radius-lg` | `rounded-lg` |
| `--shadow-md` | `shadow-md` |
| `--font-mono` | `font-mono` |

### Common Patterns

```html
<!-- Topic-colored section -->
<section class="bg-topic-light border-l-4 border-topic p-6 rounded-lg">
  <h3 class="text-topic-dark">Section Title</h3>
  <p class="text-topic-text">Content here...</p>
</section>

<!-- Code block with topic theme -->
<div class="code-block topic-themed">
  <div class="code-block-header">
    <span class="code-block-language">java</span>
    <button class="code-block-copy">Copy</button>
  </div>
  <pre><code>...</code></pre>
</div>

<!-- Lesson card -->
<article class="card card-topic">
  <span class="badge badge-topic">Collections</span>
  <h3 class="card-lesson-title">ArrayList vs LinkedList</h3>
  <p class="card-lesson-description">Deep dive into...</p>
  <div class="card-lesson-meta">
    <span class="badge badge-intermediate">Intermediate</span>
    <span>15 min</span>
  </div>
</article>
```

---

*Design System v1.0 — Java Interview Prep Platform*
