# Java Interview Prep Platform

> A comprehensive, interactive learning platform designed to help developers prepare for Java technical interviews — from Core Java fundamentals to Cloud/DevOps practices.

---

## 📋 Table of Contents

1. [About This Project](#about-this-project)
2. [Target Audience](#target-audience)
3. [Features Overview](#features-overview)
4. [Tech Stack](#tech-stack)
5. [Project Documents](#project-documents)
6. [Getting Started](#getting-started)
7. [Project Structure](#project-structure)
8. [How to Use Each Document](#how-to-use-each-document)
9. [Content Writing Guide](#content-writing-guide)
10. [Deployment](#deployment)

---

## 🎯 About This Project

### What It Is

This is a **self-hosted documentation and learning platform** specifically designed for Java interview preparation. Unlike generic documentation sites, this platform includes:

- **Interactive code playgrounds** — Run Java code directly in the browser
- **Quizzes with explanations** — Test knowledge with immediate feedback
- **Flashcards** — Spaced repetition for memorizing key concepts
- **Progress tracking** — Track completion across all 25 topics
- **Full-text search** — Find any concept instantly with ⌘K

### What It Covers

The platform covers **12 main interview topic areas** organized into **25 detailed sections**:

```
📚 INTERVIEW TOPICS COVERED
├── 1. Core Java
│   ├── Core Java Fundamentals
│   ├── Object-Oriented Programming (OOP)
│   └── Exception Handling
├── 2. Collections
│   ├── Collections Framework
│   ├── Generics
│   ├── Functional Interfaces
│   └── Streams API
├── 3. Concurrency
│   ├── Multithreading & Executors
│   ├── I/O & NIO
│   └── Date/Time API
├── 4. Advanced Java
│   ├── Reflection
│   ├── Annotations
│   ├── Memory Management
│   └── JVM Internals
├── 5. Spring Ecosystem
│   ├── Spring Core & DI
│   ├── Spring Boot
│   ├── Spring Security
│   └── Database/JPA
├── 6. Architecture
│   ├── Microservices
│   ├── Design Patterns
│   └── Messaging (Kafka, RabbitMQ)
└── 7. DevOps
    ├── Cloud (AWS/Azure)
    ├── CI/CD Pipelines
    ├── Testing
    └── Modern Java (17+)
```

### Why This Exists

Most interview prep resources are either:
- **Too scattered** — Information spread across blogs, videos, and docs
- **Not interactive** — Can't practice code or test understanding
- **Not trackable** — No way to see progress or identify weak areas

This platform solves all three by providing a **unified, interactive, progress-tracked** learning experience.

---

## 👥 Target Audience

| Audience | Use Case |
|----------|----------|
| **Junior Developers** | Learning Java fundamentals, preparing for first interviews |
| **Mid-Level Developers** | Refreshing knowledge, preparing for senior roles |
| **Senior Developers** | Quick reference, system design patterns, teaching others |
| **Bootcamp Graduates** | Structured learning path with progress tracking |
| **Self-Taught Developers** | Filling knowledge gaps systematically |

---

## ✨ Features Overview

### Core Features

| Feature | Description | Technology |
|---------|-------------|------------|
| **MDX Content** | Write lessons in Markdown with embedded React components | Contentlayer + MDX |
| **Code Playground** | Execute Java code in browser | JDoodle API |
| **Syntax Highlighting** | VS Code-quality highlighting with line numbers | Shiki |
| **Copy Code Button** | One-click code copying | rehype-pretty-code |
| **Full-Text Search** | ⌘K search across all content | FlexSearch + cmdk |
| **Progress Tracking** | Track lesson completion, quiz scores, time spent | Zustand + localStorage |
| **Quizzes** | Multiple choice with explanations | Custom React component |
| **Flashcards** | Flip cards with shuffle and navigation | Custom React component |
| **Dark Mode** | Full dark mode support | next-themes |
| **Topic Theming** | Each topic has its own color scheme | CSS Variables |

### Interactive Components

```
┌─────────────────────────────────────────────────────────────┐
│  QUIZ COMPONENT                                              │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ Q: Which collection allows duplicate elements?          │ │
│  │                                                         │ │
│  │ ○ HashSet                                               │ │
│  │ ● ArrayList  ← Selected                                 │ │
│  │ ○ TreeSet                                               │ │
│  │ ○ HashMap                                               │ │
│  │                                                         │ │
│  │ [Check Answer]                                          │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                              │
│  After submission: Shows ✓/✗ and explanation                │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  FLASHCARD COMPONENT                                         │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │        What is the time complexity                      │ │
│  │        of HashMap.get()?                                │ │
│  │                                                         │ │
│  │                 🔄 Click to flip                        │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                              │
│  [←]  ● ○ ○ ○ ○  [🔀] [→]     ← Navigation                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  CODE PLAYGROUND                                             │
│  ┌─ Java ─────────────────────────────────────── [Copy] ───┐ │
│  │ public class Main {                                     │ │
│  │     public static void main(String[] args) {            │ │
│  │         System.out.println("Hello!");                   │ │
│  │     }                                                   │ │
│  │ }                                                       │ │
│  └─────────────────────────────────────────────────────────┘ │
│  [▶ Run Code]                                                │
│                                                              │
│  Output:                                                     │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ Hello!                                                  │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠 Tech Stack

### Complete Technology Stack

```
┌─────────────────────────────────────────────────────────────────────┐
│                         TECH STACK                                   │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  FRAMEWORK          Next.js 14 (App Router)                         │
│  ─────────────────────────────────────────────────────────────────  │
│  • Server Components for fast initial load                          │
│  • App Router for file-based routing                                │
│  • API Routes for Java code execution                               │
│  • Static generation for all lesson pages                           │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  CONTENT             MDX + Contentlayer                              │
│  ─────────────────────────────────────────────────────────────────  │
│  • MDX: Markdown with React components                              │
│  • Contentlayer: Type-safe content management                       │
│  • Frontmatter: Metadata (title, topic, difficulty)                 │
│  • Hot reload during development                                    │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  STYLING             Tailwind CSS + CSS Variables                    │
│  ─────────────────────────────────────────────────────────────────  │
│  • Tailwind: Utility-first CSS framework                            │
│  • CSS Variables: Topic-specific theming                            │
│  • @tailwindcss/typography: Prose styling                           │
│  • Dark mode: next-themes                                           │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  UI COMPONENTS       shadcn/ui + Radix + Lucide                     │
│  ─────────────────────────────────────────────────────────────────  │
│  • shadcn/ui: Copy-paste component library                          │
│  • Radix UI: Accessible primitives (dialogs, tooltips)              │
│  • Lucide: Icon library                                             │
│  • Custom: Quiz, Flashcard, Playground, Callout                     │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  CODE FEATURES       Shiki + rehype-pretty-code                     │
│  ─────────────────────────────────────────────────────────────────  │
│  • Shiki: VS Code-quality syntax highlighting                       │
│  • rehype-pretty-code: Copy button, line numbers                    │
│  • Line highlighting: {1,3-5} syntax                                │
│  • Word highlighting: Inline code emphasis                          │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  SEARCH              FlexSearch + cmdk                               │
│  ─────────────────────────────────────────────────────────────────  │
│  • FlexSearch: Fast full-text search engine                         │
│  • cmdk: ⌘K command palette UI                                      │
│  • Indexes: title, description, content, tags                       │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  STATE               Zustand + localStorage                          │
│  ─────────────────────────────────────────────────────────────────  │
│  • Zustand: Lightweight state management                            │
│  • localStorage: Persist progress across sessions                   │
│  • Tracks: completion, quiz scores, time spent                      │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  CODE EXECUTION      JDoodle API                                     │
│  ─────────────────────────────────────────────────────────────────  │
│  • JDoodle: Online compiler API                                     │
│  • Supports: Java 8, 11, 17                                         │
│  • Alternative: Judge0 (self-hosted)                                │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  DEPLOYMENT          Vercel                                          │
│  ─────────────────────────────────────────────────────────────────  │
│  • Edge network for fast global delivery                            │
│  • Automatic HTTPS                                                  │
│  • Preview deployments for PRs                                      │
│  • Environment variable management                                  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Dependencies Summary

```json
{
  "core": {
    "next": "14.x",
    "react": "18.x",
    "typescript": "5.x"
  },
  "content": {
    "contentlayer": "Type-safe MDX",
    "next-contentlayer": "Next.js integration",
    "remark-gfm": "GitHub Flavored Markdown",
    "rehype-pretty-code": "Code block styling",
    "rehype-slug": "Heading anchors",
    "shiki": "Syntax highlighting"
  },
  "ui": {
    "@radix-ui/react-dialog": "Modal primitives",
    "lucide-react": "Icons",
    "cmdk": "Command palette",
    "next-themes": "Dark mode"
  },
  "state": {
    "zustand": "State management",
    "flexsearch": "Full-text search"
  },
  "styling": {
    "tailwindcss": "Utility CSS",
    "@tailwindcss/typography": "Prose styling",
    "@tailwindcss/forms": "Form styling",
    "clsx": "Class merging",
    "tailwind-merge": "Tailwind deduplication"
  }
}
```

---

## 📁 Project Documents

### Document Overview

| Document | Purpose | When to Use |
|----------|---------|-------------|
| `README.md` | Quick start guide | First-time setup |
| `PROJECT_OVERVIEW.md` | This file — complete documentation | Understanding the project |
| `DESIGN_SYSTEM.md` | Visual design specifications | Styling components |
| `globals.css` | Implemented CSS styles | Already imported, reference for classes |
| `contentlayer.config.ts` | Content schema | Adding new topics or fields |
| `tailwind.config.ts` | Tailwind configuration | Customizing colors/theme |
| `package.json` | Dependencies | Installing packages |

### File Structure

```
java-interview-docs/
│
├── 📄 PROJECT_OVERVIEW.md      ← YOU ARE HERE
├── 📄 README.md                ← Quick start
├── 📄 DESIGN_SYSTEM.md         ← Visual design specs
├── 📄 package.json             ← Dependencies
├── 📄 contentlayer.config.ts   ← MDX schema
├── 📄 tailwind.config.ts       ← Tailwind + colors
├── 📄 next.config.js           ← Next.js config
│
├── 📁 app/                     ← Next.js App Router
│   ├── 📁 [topic]/[slug]/      ← Dynamic lesson pages
│   │   └── page.tsx
│   ├── 📁 api/
│   │   └── 📁 run-java/        ← Java execution endpoint
│   │       └── route.ts
│   ├── layout.tsx              ← Root layout
│   └── page.tsx                ← Homepage
│
├── 📁 components/
│   ├── 📁 mdx/                 ← MDX components
│   │   ├── Quiz.tsx            ← Multiple choice
│   │   ├── Flashcard.tsx       ← Flip cards
│   │   ├── Playground.tsx      ← Code runner
│   │   └── Callout.tsx         ← Info boxes
│   ├── CommandMenu.tsx         ← ⌘K search
│   ├── Sidebar.tsx             ← Navigation
│   └── ProgressRing.tsx        ← Progress indicator
│
├── 📁 content/                 ← YOUR MDX LESSONS
│   ├── 📁 core-java/
│   │   ├── variables.mdx
│   │   └── operators.mdx
│   ├── 📁 collections/
│   │   ├── arraylist-vs-linkedlist.mdx  ← Sample lesson
│   │   └── hashmap-internals.mdx
│   ├── 📁 streams/
│   ├── 📁 spring-boot/
│   └── ... (all 25 topics)
│
├── 📁 lib/
│   ├── store.ts                ← Zustand progress store
│   ├── search.ts               ← FlexSearch setup
│   └── utils.ts                ← Helper functions
│
└── 📁 styles/
    └── globals.css             ← All CSS styles
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn
- Git
- Code editor (VS Code recommended)

### Step-by-Step Setup

```bash
# ┌─────────────────────────────────────────────────────────────────┐
# │ STEP 1: Create Next.js Project                                  │
# └─────────────────────────────────────────────────────────────────┘

npx create-next-app@latest java-interview-docs \
  --typescript \
  --tailwind \
  --app \
  --src-dir \
  --import-alias "@/*"

cd java-interview-docs

# ┌─────────────────────────────────────────────────────────────────┐
# │ STEP 2: Install Dependencies                                    │
# └─────────────────────────────────────────────────────────────────┘

# Content processing
npm install contentlayer next-contentlayer
npm install rehype-pretty-code rehype-slug remark-gfm shiki

# UI components
npm install @radix-ui/react-dialog @radix-ui/react-tooltip
npm install lucide-react cmdk next-themes

# State & search
npm install zustand flexsearch

# Utilities
npm install clsx tailwind-merge class-variance-authority

# Tailwind plugins
npm install @tailwindcss/typography @tailwindcss/forms

# Dev dependencies
npm install -D @types/flexsearch

# ┌─────────────────────────────────────────────────────────────────┐
# │ STEP 3: Copy Project Files                                      │
# └─────────────────────────────────────────────────────────────────┘

# Copy the downloaded files to these locations:
#
# contentlayer.config.ts  →  /contentlayer.config.ts (root)
# tailwind.config.ts      →  /tailwind.config.ts (root)
# next.config.js          →  /next.config.js (root)
# globals.css             →  /src/styles/globals.css
# lib/store.ts            →  /src/lib/store.ts
# lib/utils.ts            →  /src/lib/utils.ts
# components/*            →  /src/components/
# content/*               →  /content/ (root, not in src)
# app/api/*               →  /src/app/api/

# ┌─────────────────────────────────────────────────────────────────┐
# │ STEP 4: Update Configuration Files                              │
# └─────────────────────────────────────────────────────────────────┘

# Update tsconfig.json - add paths:
# {
#   "compilerOptions": {
#     "paths": {
#       "@/*": ["./src/*"],
#       "contentlayer/generated": ["./.contentlayer/generated"]
#     }
#   }
# }

# ┌─────────────────────────────────────────────────────────────────┐
# │ STEP 5: Run Development Server                                  │
# └─────────────────────────────────────────────────────────────────┘

npm run dev

# Open http://localhost:3000
```

### Environment Variables

Create `.env.local` in project root:

```env
# Required for code execution (get from https://www.jdoodle.com/compiler-api)
JDOODLE_CLIENT_ID=your_client_id
JDOODLE_CLIENT_SECRET=your_client_secret

# Optional: Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## 📖 How to Use Each Document

### 1. DESIGN_SYSTEM.md

**Purpose:** Reference for all visual design decisions

**Use when:**
- Creating new components
- Choosing colors for a topic
- Checking typography scales
- Implementing dark mode
- Ensuring accessibility

**Key sections:**
```markdown
## Quick lookup:

### Need a color?
→ Section: "Topic Color Families"
→ Find your topic, get: primary, light, dark, text

### Need font sizes?
→ Section: "Type Scale"
→ H1=36px, H2=28px, H3=22px, Body=16px, Code=14px

### Need spacing?
→ Section: "Spacing Scale"
→ space-1=4px, space-4=16px, space-8=32px

### Need component styles?
→ Section: "Component Styles"
→ Buttons, Cards, Badges, Callouts with exact CSS
```

### 2. globals.css

**Purpose:** Ready-to-use CSS implementation

**Use when:**
- Already imported in layout.tsx — just use the classes
- Reference for available utility classes

**How to use topic colors:**
```tsx
// Wrap any content in a topic class
<div className="topic-collections">
  {/* All --topic-* variables now set */}
  <h1 className="text-topic-dark">Collections</h1>
  <div className="bg-topic-light p-4 rounded-lg">
    Content with topic-colored background
  </div>
</div>
```

**Available topic classes:**
```css
.topic-core-java
.topic-oop
.topic-exceptions
.topic-collections
.topic-generics
.topic-functional
.topic-streams
.topic-multithreading
.topic-io
.topic-datetime
.topic-reflection
.topic-annotations
.topic-memory
.topic-jvm
.topic-spring-core
.topic-spring-boot
.topic-security
.topic-databases
.topic-microservices
.topic-design-patterns
.topic-messaging
.topic-cloud-devops
.topic-cicd
.topic-testing
.topic-modern-java
```

### 3. contentlayer.config.ts

**Purpose:** Defines MDX content schema

**Use when:**
- Adding a new topic
- Adding new frontmatter fields
- Changing validation rules

**To add a new topic:**
```typescript
// In TOPICS object, add:
export const TOPICS = {
  // ... existing topics
  'new-topic': { color: '#HEXCODE', lightBg: '#HEXCODE', order: 26 },
}
```

**Frontmatter fields available:**
```yaml
---
title: "Lesson Title"           # Required
description: "Short summary"    # Required
topic: "collections"            # Required - must match TOPICS key
order: 1                        # Required - sort order within topic
difficulty: "intermediate"      # Optional - beginner/intermediate/advanced
estimatedMinutes: 15            # Optional - reading time
tags: ["tag1", "tag2"]          # Optional - for search
---
```

### 4. tailwind.config.ts

**Purpose:** Tailwind CSS configuration with all topic colors

**Use when:**
- Using Tailwind classes for topic colors
- Adding new color shades
- Customizing theme

**Topic color usage in Tailwind:**
```tsx
// Background
<div className="bg-collections" />        // Primary color
<div className="bg-collections-light" />  // Light background

// Text
<span className="text-collections" />      // Primary
<span className="text-collections-dark" /> // Darker shade

// Border
<div className="border-collections border-l-4" />
```

### 5. Component Files

**Quiz.tsx** — Multiple choice questions
```tsx
<Quiz
  question="Your question here?"
  options={[
    { text: "Wrong answer" },
    { text: "Correct answer", correct: true, explanation: "Why it's correct" },
    { text: "Another wrong answer" },
  ]}
/>
```

**Flashcard.tsx** — Flip cards for memorization
```tsx
<Flashcard
  topic="collections"
  cards={[
    { front: "Question", back: "Answer", code: "optional code" },
    { front: "Question 2", back: "Answer 2" },
  ]}
/>
```

**Playground.tsx** — Runnable Java code
```tsx
<Playground
  title="Example Title"
  description="What this demonstrates"
  expectedOutput="Hello World"
  code={`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}`}
/>
```

**Callout.tsx** — Info/warning/tip boxes
```tsx
<Callout type="info" title="Note">
  Important information here.
</Callout>

<Callout type="warning" title="Warning">
  Be careful about this.
</Callout>

<Callout type="tip" title="Interview Tip">
  Mention this in interviews.
</Callout>
```

### 6. store.ts (Progress Tracking)

**Purpose:** Track user progress across lessons

**Use in components:**
```tsx
import { useProgressStore } from '@/lib/store'

function LessonPage({ slug }) {
  const { 
    markLessonComplete, 
    getLessonProgress,
    getOverallProgress 
  } = useProgressStore()
  
  const progress = getLessonProgress(slug)
  
  return (
    <div>
      {progress.completed && <span>✓ Completed</span>}
      <button onClick={() => markLessonComplete(slug)}>
        Mark Complete
      </button>
    </div>
  )
}
```

---

## ✍️ Content Writing Guide

### Creating a New Lesson

1. **Create MDX file** in appropriate folder:
   ```
   content/collections/hashmap-internals.mdx
   ```

2. **Add frontmatter:**
   ```yaml
   ---
   title: "HashMap Internals"
   description: "How HashMap works under the hood"
   topic: "collections"
   order: 2
   difficulty: "advanced"
   estimatedMinutes: 20
   tags: ["hashmap", "hashing", "data-structures"]
   ---
   ```

3. **Import components:**
   ```tsx
   import { Quiz } from '@/components/mdx/Quiz'
   import { Flashcard } from '@/components/mdx/Flashcard'
   import { Playground } from '@/components/mdx/Playground'
   import { Callout } from '@/components/mdx/Callout'
   ```

4. **Write content with components:**
   ```markdown
   # HashMap Internals

   HashMap is one of the most frequently asked topics...

   ## How Hashing Works

   <Callout type="tip" title="Interview Tip">
   Always mention the load factor (0.75) and rehashing.
   </Callout>

   Here's how to create a HashMap:

   <Playground
     code={`Map<String, Integer> map = new HashMap<>();`}
   />

   ## Practice Quiz

   <Quiz
     question="What is the default initial capacity?"
     options={[
       { text: "8" },
       { text: "16", correct: true },
       { text: "32" },
     ]}
   />
   ```

### Code Block Syntax

```markdown
# Basic code block
\`\`\`java
public class Main { }
\`\`\`

# With line highlighting
\`\`\`java {2,4-6}
line 1
line 2  // highlighted
line 3
line 4  // highlighted
line 5  // highlighted
line 6  // highlighted
line 7
\`\`\`

# With filename
\`\`\`java title="HashMap.java"
public class HashMap { }
\`\`\`

# With line numbers
\`\`\`java showLineNumbers
line 1
line 2
\`\`\`
```

---

## 🌐 Deployment

### Deploy to Vercel

```bash
# Option 1: Vercel CLI
npm i -g vercel
vercel

# Option 2: GitHub Integration
# 1. Push to GitHub
# 2. Import at vercel.com/new
# 3. Add environment variables
# 4. Deploy
```

### Environment Variables on Vercel

Add in Vercel Dashboard → Settings → Environment Variables:

| Variable | Value |
|----------|-------|
| `JDOODLE_CLIENT_ID` | Your JDoodle client ID |
| `JDOODLE_CLIENT_SECRET` | Your JDoodle secret |

### Build Command

```bash
npm run build
```

### Output

Static HTML + serverless functions for API routes.

---

## 📊 Recommended Content Order

For best learning flow, create content in this order:

```
PHASE 1: Fundamentals
├── core-java/variables.mdx
├── core-java/data-types.mdx
├── core-java/operators.mdx
├── oop/classes-objects.mdx
├── oop/inheritance.mdx
└── oop/polymorphism.mdx

PHASE 2: Data Structures
├── collections/overview.mdx
├── collections/arraylist-vs-linkedlist.mdx
├── collections/hashmap-internals.mdx
├── generics/basics.mdx
└── generics/wildcards.mdx

PHASE 3: Modern Java
├── streams/introduction.mdx
├── streams/operations.mdx
├── functional/lambda-expressions.mdx
└── functional/method-references.mdx

PHASE 4: Concurrency
├── multithreading/basics.mdx
├── multithreading/synchronization.mdx
└── multithreading/executors.mdx

PHASE 5: Spring
├── spring-core/dependency-injection.mdx
├── spring-boot/auto-configuration.mdx
├── spring-boot/rest-apis.mdx
└── databases/jpa-hibernate.mdx

PHASE 6: Architecture
├── design-patterns/singleton.mdx
├── design-patterns/factory.mdx
├── microservices/principles.mdx
└── microservices/communication.mdx

PHASE 7: DevOps
├── cloud-devops/docker-basics.mdx
├── cicd/jenkins-pipelines.mdx
└── testing/junit-mockito.mdx
```

---

## 🎉 You're Ready!

You now have everything needed to build a complete Java interview prep platform:

- ✅ **Tech stack** — Modern, performant, developer-friendly
- ✅ **Design system** — Professional, consistent, accessible
- ✅ **Components** — Interactive quizzes, flashcards, code runners
- ✅ **Structure** — Organized, scalable, maintainable
- ✅ **Documentation** — This guide for reference

**Next steps:**
1. Set up the project locally
2. Create your first few lessons
3. Deploy to Vercel
4. Start preparing for interviews! 🚀

---

*Built with Next.js, Tailwind CSS, and MDX*
*Designed for Java developers, by developers*
