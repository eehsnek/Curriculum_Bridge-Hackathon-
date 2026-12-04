# FrontEd — Pitch Deck & Design System (`design.md`)

> **Product:** FrontEd (*Anchor vs. Frontier*) + **SugboPath** (Metro Cebu University–Industry Pathways)  
> **Target Audience:** Hackathon Judges, University Administrators, Faculty, Students, and Regional Industry Partners  
> **Visual Direction:** Unified Royal Blue Split-Screen Academic-Professional System

---

## 1. Visual Identity & Brand System (For Slides & Live Demo)

Use these exact tokens across the pitch deck slides (Google Slides / Figma / Canva / PowerPoint) so the presentation matches the live Next.js application seamlessly.

### Color Palette

| Role | Hex | Usage in Pitch Deck & App |
|---|---|---|
| **Royal Blue Canvas** | `#335EEA` | Slide backgrounds for title/section dividers; outer app frame (`bg-[#335EEA]`) |
| **Primary Action Blue** | `#2563EB` | Primary buttons, active tabs, map pins, key callouts |
| **Deep Hover Blue** | `#1E40AF` | Active badge text, secondary emphasis, link hovers |
| **Soft Blue Tint** | `#EFF6FF` | Highlighted pill backgrounds, soft callout boxes, `Foundational` badges |
| **Elevated Surface** | `#FFFFFF` | Main rounded card containers (`rounded-[28px]` in app), slide content cards |
| **Deep Slate Ink** | `#0F172A` | Primary headings and body copy |
| **Soft Slate Border** | `#E2E8F0` | Hairline dividers, card borders, table rules |

### Semantic Tag Palette (Anchor vs. Frontier)

| Dimension | Tag | Color Tone | Meaning |
|---|---|---|---|
| **Anchor (Curriculum)** | `Timeless Core` | Emerald (`bg-emerald-50`, `text-emerald-800`) | Permanent mental models that outlast every framework cycle |
| **Anchor (Curriculum)** | `Foundational` | Blue (`bg-[#EFF6FF]`, `text-[#1E40AF]`) | Durable theory worth mastering before modern abstractions |
| **Anchor (Curriculum)** | `Static Context` | Slate (`bg-slate-100`, `text-slate-700`) | Useful institutional baseline, low direct job ROI |
| **Anchor (Curriculum)** | `Obsolete` | Rose (`bg-rose-50`, `text-rose-700`) | Legacy syllabus artifact — pass the exam, do not build a career on it |
| **Frontier (2026 Industry)** | `Standardizing` | Indigo (`bg-indigo-50`, `text-indigo-800`) | Converging into 2026 industry baselines & official guidelines |
| **Frontier (2026 Industry)** | `Emerging Frontier` | Amber (`bg-amber-50`, `text-amber-800`) | Rapidly gaining adoption; specs and workflows still evolve |
| **Frontier (2026 Industry)** | `High Volatility` | Orange (`bg-orange-50`, `text-orange-800`) | High market leverage today, extreme tool churn — learn principles, not hype |

### Typography
- **Display & UI Sans:** `Plus Jakarta Sans` — clean geometric authority for headlines, cards, and slide titles.
- **Technical / Data Mono:** `JetBrains Mono` — used for volatility scores (`1–5`), verified dates (`Dec 2026`), domain badges (`nist.gov`, `owasp.org`), and commute metrics.

---

## 2. Core Product Philosophy (Key Talking Points)

1. **Honest Trade-Off Framing (Safe vs. Volatile):**
   - We **never** claim "school is useless."
   - **Anchor (Left Pane — Safe, Slow):** Graded for the degree, high stability, builds durable mental models. *Drawback:* 5–10 year accreditation lag retains obsolete topics.
   - **Frontier (Right Pane — Volatile, Fast):** High job-market leverage and 2026 relevance. *Drawback:* Tools and buzzwords mutate rapidly and never replace fundamentals.
2. **Exam Mode vs. Real-World Mode:**
   - Students still need to pass their professor's exams. Every row gives an **Exam Strategy** alongside a **Career Strategy** and 2–3 concrete **Bridge Steps**.
3. **Zero Hallucinated Sources (Strict Domain Whitelisting):**
   - Regulated fields (Nursing, Accountancy, Cybersecurity) cannot rely on random web results. Every external link and Gemini-generated syllabus mapping is strictly validated against primary-source `allowedDomains` (`nist.gov`, `owasp.org`, `modelcontextprotocol.io`, `who.int`, `cpr.heart.org`, `doh.gov.ph`, `bir.gov.ph`, `ifrs.org`).
4. **Hyper-Local Actionability (SugboPath Metro Cebu):**
   - Bridges the gap from *learning* to *OJT placement* by mapping 5 Metro Cebu campuses (`USPF`, `USC`, `CIT-U`, `UC`, `UP Cebu`) to 6 verified industry tracks across Cebu IT Park, Cebu Business Park, and Mandaue — complete with Haversine distance, Move It / Modern Jeepney commute estimates, OJT eligibility checks, MOA status, and an application tracker (`Interested` → `Endorsed` → `Interviewing` → `Accepted`).

---

## 3. System Architecture Diagram (Include on Tech/Architecture Slide)

```mermaid
flowchart LR
    A["Student / Faculty\n(AuthLanding & 1-Click Demo)"] --> B["FrontEd\nSplit-Screen Workspace"]
    B --> C["Anchor vs. Frontier\n16 Curated Pairs (3 Degrees)"]
    B --> D["SugboPath Metro Cebu\n5 Campuses × 6 Industry Tracks"]
    B --> E["Upload Syllabus Modal\n(PDF or Text Input)"]
    E --> F["/api/analyze-syllabus\nGemini API + Search Grounding"]
    F --> G["Strict Domain Whitelist\n(src/lib/whitelist.ts)"]
    G --> B
    D --> H["Interactive Cebu Map\n+ Commute & OJT Tracker"]
```

---

## 4. Slide-by-Slide Pitch Deck Blueprint (10 Slides)

### Slide 1 — Title Slide
- **Background:** Royal Blue (`#335EEA`) with subtle geometric white rounded frame.
- **Title:** **FrontEd** — *Anchor vs. Frontier*
- **Subtitle:** Mapping University Curricula to 2026 Industry Standards & Metro Cebu OJT Pathways (*SugboPath*)
- **Visual:** Clean hero screenshot of the Royal Blue Split-Screen Auth Landing / Workspace.

### Slide 2 — The Problem: The 5–10 Year Accreditation Lag
- **Headline:** *Students graduate with 2018 syllabi into a 2026 job market.*
- **Key Points:**
  - University curricula update on 5–10 year accreditation cycles.
  - Students don't know *which* textbook topics are timeless (`Data Structures & Algorithms`) vs. obsolete (`Intro to Windows 8`) vs. dangerously outdated (`2019 CPR slides` vs. `2025–2026 AHA Guidelines`).
  - Open web search is noisy and unsafe for regulated professions (Nursing, Accountancy, Engineering).

### Slide 3 — The Solution: Anchor vs. Frontier
- **Headline:** *Don't replace the degree. Bridge it.*
- **Visual:** Side-by-side split-screen comparison card (`Anchor` on Left vs. `Frontier` on Right + `Compare & Bridge` Drawer).
- **Key Points:**
  - **Anchor (Safe, Slow):** What you need to pass exams and build durable mental models.
  - **Frontier (Volatile, Fast):** 2026 industry counterparts with a **1–5 Volatility Meter** and `Last Major Shift` indicator.
  - **Compare & Bridge Drawer:** Exam Strategy + Career Strategy + Concrete Bridge Steps.

### Slide 4 — Discipline-Agnostic & Trustworthy by Design
- **Headline:** *Zero hallucinated URLs. Strict primary-source whitelisting.*
- **3 Pre-Seeded Disciplines (16 Curated Pairs):**
  - **BS Computer Science / IT (6 pairs):** `nist.gov`, `owasp.org`, `modelcontextprotocol.io`, `docs.anthropic.com`, `learning.quantum.ibm.com`, `ocw.mit.edu`
  - **BS Nursing (5 pairs):** `cpr.heart.org`, `who.int`, `doh.gov.ph`, `ncsbn.org`
  - **BS Accountancy (5 pairs):** `bir.gov.ph`, `sec.gov.ph`, `ifrs.org`

### Slide 5 — AI Differentiator: Live Syllabus-to-Frontier Mapping
- **Headline:** *Upload any 2018 syllabus PDF. Get a grounded 2026 roadmap in seconds.*
- **How It Works:**
  - Student/Faculty uploads a syllabus PDF or pastes course topics.
  - `/api/analyze-syllabus` calls Gemini (`@google/genai`) with structured JSON output and Google Search grounding.
  - Post-response validator (`whitelist.ts`) strips any unverified domain — guaranteeing authoritative links only.
  - **Demo Resilience:** Built-in `Load Sample 2018 Syllabus` fallback for zero-fail stage demos.

### Slide 6 — Hyper-Local Impact: SugboPath (Metro Cebu Pathways)
- **Headline:** *From classroom syllabus to Cebu IT Park & Business Park OJT.*
- **Visual:** Screenshot of `CebuPathwaysWorkspace` + `MetroCebuMap` with interactive blue pins.
- **Featured Pre-Seeded Pipelines:**
  - **USPF CCS × Accenture** — SAP Analytics & Enterprise Cloud OJT Track
  - **USC × Kyndryl** — Cloud Infrastructure & Site Reliability Pipeline
  - **CIT-U × Lexmark R&D** — Embedded IoT & Firmware Verification Immersion
  - **UP Cebu × Symph** — AI-Native Full-Stack & Agentic Product Studio
  - **UC × Chong Hua Hospital** — Interoperable EHR & Clinical Triage Rotation
  - **USC × SGV / EY** — Cloud ERP Continuous Close & IFRS Digital Audit

### Slide 7 — Student Personalization & OJT Readiness
- **Headline:** *Every student sees what they qualify for, how to get there, and who to contact.*
- **Features Shown in `PathwayDetailDrawer`:**
  - **Interactive OJT Eligibility Checker** & **Application Tracker** (`Interested` → `Endorsed` → `Interviewing` → `Accepted`).
  - **Live Cebu Commute Estimator:** Haversine road-distance + Move It & Modern Jeepney fare/time estimates.
  - **Verified Coordinator Directory:** Faculty OJT coordinator, company recruiter, and **MOA Status**.

### Slide 8 — Live Demo Walkthrough (2-Minute Stage Script)
1. **0:00–0:25:** Start on `AuthLanding` → click **1-Click Demo (USPF · BSCS 4th Yr)** to enter instantly.
2. **0:25–0:55:** Switch between **BS CS/IT**, **BS Nursing**, and **BS Accountancy**; filter by `Obsolete` vs. `High Volatility`; open **Compare & Bridge** drawer to show Exam vs. Career Strategy.
3. **0:55–1:25:** Open **Upload Syllabus**, click **Load Sample 2018 Syllabus**, and show live mapped cards with verified `nist.gov` / `owasp.org` links.
4. **1:25–2:00:** Switch to **SugboPath Metro Cebu**, filter by skill pill (`SAP` / `React` / `IoT`), click **USPF × Accenture**, inspect the commute estimator, MOA directory, and toggle tracker to `Endorsed`.

### Slide 9 — Tech Stack & Scalability
- **Frontend:** Next.js 15 (`App Router`), React 19, Tailwind CSS 4, Lucide Icons, WCAG-friendly focus rings & `prefers-reduced-motion`.
- **AI & Validation:** `@google/genai` (Structured JSON + Search Grounding) + `Zod` + strict server-side domain whitelist.
- **Next Horizon (Post-Hackathon):** Firebase Firestore sync for multi-device student OJT tracking, 1-Click Faculty 2026 Syllabus Addendum PDF export, and CHED / regional university partnerships.

### Slide 10 — Closing & Call to Action
- **Headline:** *Keep the Anchor. Navigate the Frontier.*
- **Closing Line:** FrontEd empowers students to pass today's exams, master tomorrow's standards, and land verified local careers.

---

## 5. Pre-Demo Checklist
- [ ] Run `npm run typecheck && npm run build` cleanly before going on stage.
- [ ] Verify `npm run dev` on `http://localhost:3000` with browser zoom at `100%` (1440×900 or 1280×800) so the Royal Blue Split-Screen frame is clearly visible.
- [ ] Confirm `Load Sample 2018 Syllabus` and **1-Click Demo (USPF · BSCS 4th Yr)** work offline as backup.
