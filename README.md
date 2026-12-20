# Prajjwal Dewangan — AI Engineer Portfolio

Modern, responsive developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **shadcn/ui** primitives.

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` in your browser.

## Production Build

```bash
npm run build
npm run preview
```

The production bundle is generated in `dist/` with relative asset paths (`base: './'`), making it ready to deploy directly to **Vercel**, **Netlify**, or **GitHub Pages**.

## Project Structure

```text
├── index.html
├── components.json            # shadcn/ui configuration
├── src/
│   ├── components/
│   │   ├── ui/                # shadcn/ui primitives (Button, Card, Badge, Tabs, Dialog, Input)
│   │   ├── Navbar.tsx         # Glassmorphic sticky navigation with scroll-spy & theme toggle
│   │   ├── Hero.tsx           # Editorial hero with live RAG telemetry card & KPI metrics
│   │   ├── RagArchitecture.tsx# Interactive 5-stage Hybrid RAG pipeline & test bench simulator
│   │   ├── ProjectsSection.tsx# Filterable project showcase
│   │   ├── ExperienceSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── ResumeDialog.tsx   # Print / Save-as-PDF resume modal
│   ├── data/portfolio.ts      # Structured portfolio content
│   ├── lib/utils.ts           # cn() Tailwind class merge helper
│   ├── App.tsx
│   └── index.css              # Tailwind CSS v4 + shadcn/ui OKLCH design tokens
└── vite.config.ts
```
