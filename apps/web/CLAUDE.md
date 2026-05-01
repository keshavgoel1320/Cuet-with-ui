# CUET Prep PWA — Project Guide

## Overview

A **Progressive Web App** for CUET UG entrance exam preparation, competing with the Marks app (which covers JEE/NEET only). The unique differentiator is **AI-powered NCERT explanations** via an existing RAG pipeline that processes chunked NCERT textbooks and provides source-cited answers.

The app is part of a larger monorepo alongside:
- **`cuet-rag/`** — Python RAG pipeline (Groq LLM, FAISS/BM25 hybrid search, BGE embeddings)
- **`marker-pipeline/`** — NCERT PDF → structured chunks/elements (separate workspace)

---

## Tech Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Framework | **Next.js 16** (App Router, Turbopack) | React 19, TypeScript strict mode |
| Styling | **Vanilla CSS** (CSS Modules + Custom Properties) | No Tailwind — design system in `globals.css` |
| State | **Zustand** | Stores in `src/lib/store.ts` (theme, sidebar) |
| DB (planned) | **Supabase** (PostgreSQL + Auth + RLS) | `@supabase/supabase-js` + `@supabase/ssr` installed |
| Offline (planned) | **Dexie** (IndexedDB) | For offline question cache |
| Math rendering | **KaTeX** | For formula-heavy economics/math questions |
| AI Backend (planned) | **FastAPI** microservice wrapping the existing RAG pipeline | Groq API, ~2GB RAM requirement |

### Import Alias
```
@/* → ./src/*
```

---

## File Structure

```
cuet-prep-pwa/
├── public/
│   ├── manifest.json                      # PWA manifest (standalone, dark theme)
│   └── icons/
│       ├── icon-192.png                   # PWA icon
│       └── icon-512.png
├── src/
│   ├── app/
│   │   ├── layout.tsx                     # Root layout: <html>, ThemeProvider, Sidebar
│   │   ├── globals.css                    # ★ DESIGN SYSTEM — all tokens, components, animations
│   │   ├── page.tsx                       # Dashboard (server component)
│   │   ├── page.module.css                # Dashboard styles
│   │   │
│   │   ├── practice/
│   │   │   ├── page.tsx                   # Subject selector list
│   │   │   ├── practice.module.css
│   │   │   └── [subject]/
│   │   │       ├── page.tsx               # Chapter list (Marks-style two-panel)
│   │   │       ├── subject.module.css
│   │   │       └── [chapter]/
│   │   │           ├── page.tsx           # Server wrapper (params → props)
│   │   │           ├── ChapterPractice.tsx # ★ INTERACTIVE MCQ (client component)
│   │   │           └── chapter.module.css
│   │   │
│   │   ├── tests/
│   │   │   ├── page.tsx                   # Mock test cards (Daily/Custom/Full)
│   │   │   └── tests.module.css
│   │   │
│   │   ├── ask/
│   │   │   ├── page.tsx                   # NCERT AI chat interface
│   │   │   └── ask.module.css
│   │   │
│   │   ├── analytics/
│   │   │   ├── page.tsx                   # Performance dashboard
│   │   │   └── analytics.module.css
│   │   │
│   │   └── bookmarks/
│   │       ├── page.tsx                   # Saved questions + notebooks
│   │       └── bookmarks.module.css
│   │
│   ├── components/
│   │   ├── Sidebar.tsx                    # Main nav sidebar (client component)
│   │   ├── Sidebar.module.css
│   │   └── ThemeProvider.tsx              # Reads localStorage, sets data-theme
│   │
│   └── lib/
│       ├── constants.ts                   # ★ Types, subject/chapter data, nav items, exam info
│       └── store.ts                       # Zustand stores (useThemeStore, useSidebarStore)
│
├── package.json
├── tsconfig.json
└── CLAUDE.md                              # ← This file
```

---

## Design System (`globals.css`)

### Theme System
- Dark mode is the **default** design intent (Marks-style deep navy UI)
- Light mode also fully supported
- Theme controlled via `data-theme` attribute on `<html>`
- Persisted in `localStorage` key `cuet-theme`
- CSS Custom Properties switch all colors automatically

### Key CSS Custom Properties
```css
--bg-primary, --bg-secondary, --bg-card, --bg-card-hover
--text-primary, --text-secondary, --text-muted
--accent (#3b82f6 blue), --accent-gradient (blue → purple)
--success, --warning, --error, --info (+ soft variants)
--subject-economics (#f59e0b), --subject-english (#3b82f6),
--subject-bst (#22c55e), --subject-gat (#a855f7)
```

### Component Primitives (class-based)
- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-sm`, `.btn-lg`, `.btn-icon`
- `.badge`, `.badge-accent`, `.badge-success`, `.badge-warning`, `.badge-error`, `.badge-muted`
- `.chip`, `.chip.active`
- `.input`
- `.progress`, `.progress-bar`
- `.card`, `.card-flat`
- `.skeleton` (shimmer loading)

### Animation Utilities
- `.animate-fade-in`, `.animate-fade-in-up`, `.animate-scale-in`, `.animate-pulse`, `.animate-spin`
- `.stagger-children` — auto-staggers up to 10 children with `fadeInUp`
- Respects `prefers-reduced-motion`

### Layout Classes
- `.app-container` — flex wrapper (sidebar + main)
- `.main-content` — `margin-left: var(--sidebar-width)` on desktop, `0` on mobile
- `.page-container` — centered content with max-width

### Breakpoints
- `1024px` — sidebar collapses to mobile drawer
- `768px` — reduced padding, simplified grids
- `480px` — smallest mobile

---

## Data Model (`src/lib/constants.ts`)

### Core Types
```typescript
Subject    { id, name, slug, icon, color, bgColor, chapters[] }
Chapter    { id, name, slug, sortOrder, ncertBookSlug?, questionCounts?, totalQuestions? }
Question   { id, subjectId, chapterId, questionText, questionType, options[], correctOption,
             solutionText, difficulty, marksCorrect, marksIncorrect, ncertChunkIds[], ... }
TestSession { id, testType, questionCount, timeLimitSeconds, totalCorrect, totalIncorrect, ... }
UserAnswer  { questionId, selectedOption, isCorrect, timeSpentSeconds, isBookmarked, isFlagged }
```

### Subjects Defined (4)
1. **Economics** — 16 chapters (Indian Development, Micro, Macro)
2. **English** — 6 chapters (Comprehension, Grammar, Vocabulary, etc.)
3. **Business Studies** — 12 chapters (Management, Marketing, Finance, etc.)
4. **General Aptitude** — 6 chapters (GK, Current Affairs, Reasoning, etc.)

### Exam Info
- 50 MCQs per paper, +5 correct / -1 incorrect, 60 min, max 5 subjects, 250 total marks

---

## Key Conventions

### Styling
- **Always use CSS Modules** (`.module.css`) for page/component-specific styles
- **Global utility classes** are defined in `globals.css` and used directly in JSX
- **No inline styles** except for dynamic values (e.g., `style={{ background: subject.bgColor }}`)
- Subject colors use CSS custom properties (`var(--subject-economics)`)

### Components
- **Server Components** by default (pages are server components)
- **`'use client'`** only when needed (interactive components like `ChapterPractice`, `Sidebar`, `ThemeProvider`)
- Dynamic routes use `params: Promise<{...}>` pattern (Next.js 16 async params)
- `generateStaticParams()` used for static generation of subject/chapter routes

### State Management
- **Zustand** for global client state (theme, sidebar open/close)
- No Redux, no Context API
- Store file: `src/lib/store.ts`

### Naming
- Pages: `page.tsx` (Next.js convention)
- CSS Modules: `<name>.module.css` alongside the page/component
- Client components: PascalCase in same directory as page (e.g., `ChapterPractice.tsx`)
- IDs on interactive elements: `id="kebab-case-name"` for testing

---

## Current State (Phase 1 MVP)

### ✅ Completed
- Full UI shell with 6 pages and responsive sidebar
- Interactive MCQ engine (select option → check answer → solution reveal → next question)
- **NCERT AI Explanation integration** — "Explain with NCERT" button calls FastAPI backend and renders markdown, citations, and confidence scores
- Dark/Light theme with persistence
- PWA manifest + icons
- Subject/chapter navigation with dynamic routes
- Demo questions for prototype testing

### 🔲 Not Yet Built
- **PYQ Ingestion**: Parse existing 2025 PYQ PDFs (in `cuet-rag/previous years/`) into structured question JSON
- **Supabase Integration**: DB schema, real question loading, auth, RLS policies
- **Service Worker**: Offline caching, PWA install prompt
- **Real-time features**: Timer, bookmark persistence, progress sync
- **Analytics engine**: Track and visualise practice data
- **Mock test engine**: Timed test mode with submission and scoring

---

## Related Codebases

### cuet-rag (`../cuet-rag/`)
The Python RAG pipeline. Key files:
- `rag_pipeline.py` — `RAGEngine.answer_question()` orchestrates query rewriting, hybrid retrieval (FAISS + BM25), and LLM refinement
- `loader.py` — `load_artifact_book()` parses chunks.json / elements.json from the marker pipeline
- `api_server.py` — FastAPI wrapper serving the RAG pipeline as a REST API (port 8001)
- `config.py` — API keys (Groq), model settings, artifact paths
- `webapp.py` — Legacy proof-of-concept Python HTTP server

### marker-pipeline (`../../marker-pipeline-wsl-share-*/`)
Processes NCERT PDFs into structured artifacts:
- `output/<book>/chunks.json` — Prose chunks with embeddings, page refs, element associations
- `output/<book>/elements.json` — Tables, figures, formulas extracted from PDFs
- `HANDOFF_RAG_CONSUMER.md` — Documents the artifact schema for RAG consumers

---

## Running Locally

```bash
# Dev server (Turbopack)
cd cuet-prep-pwa && npm run dev
# → http://localhost:3000

# Build
npm run build

# Lint
npm run lint
```

---

## Roadmap (4 Phases)

1. **Phase 1 — MVP** (current): PYQ practice shell, Supabase, basic analytics
2. **Phase 2 — Intelligence**: RAG integration, NCERT AI chat with citations, confidence scoring
3. **Phase 3 — Engagement**: Streaks, gamification, offline mode, daily challenges
4. **Phase 4 — Scale**: Auth, monetisation, content expansion (more years/subjects), mobile optimisation
