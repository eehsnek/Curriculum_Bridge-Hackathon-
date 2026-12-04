# Curriculum Bridge — Anchor vs. Frontier

A discipline-agnostic split-screen platform that maps university curricula (**Anchor — Safe, Slow**) directly against verified **2026 Industry Standards (Frontier — Volatile, Fast)** with strict primary-source domain whitelisting.

## Quick Start

```bash
npm install
cp .env.example .env.local # Optional: add GEMINI_API_KEY for live PDF/text syllabus mapping
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Demo Resilience:** If `GEMINI_API_KEY` is omitted or offline during a pitch, `/api/analyze-syllabus` automatically falls back to realistic, domain-whitelisted 2018 sample syllabus mappings, and the modal includes a 1-click **Load Sample 2018 Syllabus** button.

## Architecture & UI Ownership Map

The codebase separates headless state, domain data, and API grounding from modular Tailwind UI components so you can restyle or redesign the UI cleanly:

| Layer | Path | Purpose |
|---|---|---|
| **Design Tokens** | `src/config/theme.ts` | Centralized semantic color classes for all Anchor & Frontier tags, Volatility Meter tones, and surface styles. |
| **UI Components** | `src/components/` | Modular plain-Tailwind + Lucide components (`TopNav`, `TradeOffBanners`, `FilterBar`, `ComparisonRow`, `VolatilityMeter`, `StrategyDrawer`, `SyllabusUploadModal`, `CurriculumBridgeApp`). |
| **Headless State** | `src/hooks/useCurriculumState.ts` | Degree switching, dual tag filters, instant search, `localStorage` persistence of uploaded syllabus pairs, and modal/drawer state. |
| **Data & Whitelist** | `src/data/degrees.ts`, `src/data/sampleSyllabi.ts`, `src/lib/whitelist.ts` | Strict TypeScript datasets for BS CS/IT, BS Nursing, and BS Accountancy plus server-side `allowedDomains` validation. |
| **Gemini P1 API** | `src/app/api/analyze-syllabus/route.ts` | Uses `@google/genai` (`gemini-4-hydrogen`) Interactions API with multimodal PDF input, Google Search grounding, structured JSON output, and strict post-response domain whitelisting. |
