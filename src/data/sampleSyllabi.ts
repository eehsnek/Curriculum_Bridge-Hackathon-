import type { CurriculumPair } from "@/types/curriculum";

export interface SampleSyllabusPreset {
  degreeId: string;
  label: string;
  rawText: string;
  fallbackPairs: CurriculumPair[];
}

export const SAMPLE_SYLLABI: Record<string, SampleSyllabusPreset> = {
  "cs-it": {
    degreeId: "cs-it",
    label: "Sample 2018 BSCS Syllabus (CS-301 & IT-104)",
    rawText: `COURSE SYLLABUS (AY 2018-2019) — BS Computer Science
Week 1-3: Relational Database Normalization (1NF-3NF) & Basic SQL Queries
Week 4-6: Introductory Software Testing & Manual QA Checklists
Week 7-9: Legacy SOAP / XML Web Services & Desktop Client Configuration`,
    fallbackPairs: [
      {
        id: "syl-cs-sql-vector",
        degreeId: "cs-it",
        isFromSyllabus: true,
        syllabusLabel: "Sample 2018 BSCS Syllabus",
        anchor: {
          subject: "Relational Database Normalization (1NF–3NF) & SQL",
          tag: "Timeless Core",
          summary:
            "ACID transactions, relational modeling, indexing, and SQL joins remain foundational across modern data and AI backends.",
          examAdvice:
            "Master normalization forms, primary/foreign key constraints, and complex SQL joins — these are permanent exam and interview staples.",
          source: {
            label: "MIT OCW Database Systems",
            url: "https://ocw.mit.edu/",
            domain: "ocw.mit.edu",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "Hybrid Relational + Vector Retrieval (RAG Grounding)",
          tag: "Standardizing",
          volatilityScore: 3,
          lastMajorShift: "4 months ago",
          summary:
            "Combining structured SQL filtering with semantic vector embeddings to ground LLM responses in verified organizational records.",
          careerAdvice:
            "Standalone vector-only hype has cooled; industry has converged on hybrid SQL + vector search with strict metadata access control.",
          source: {
            label: "Anthropic Retrieval & Context Docs",
            url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
            domain: "docs.anthropic.com",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Design a clean 3NF schema for your course project with explicit foreign keys and permission columns.",
          "Add an embedding column or hybrid search step that filters by relational permissions before passing retrieved rows to an LLM.",
          "Benchmark exact SQL lookup vs. semantic retrieval so you never use fuzzy vector search where deterministic SQL is required.",
        ],
      },
      {
        id: "syl-cs-qa-evals",
        degreeId: "cs-it",
        isFromSyllabus: true,
        syllabusLabel: "Sample 2018 BSCS Syllabus",
        anchor: {
          subject: "Manual QA Checklists & Black-Box Testing",
          tag: "Foundational",
          summary:
            "Equivalence partitioning, boundary-value testing, and reproducible bug reports build disciplined engineering verification habits.",
          examAdvice:
            "Focus on test-case design principles and defect lifecycle concepts rather than memorizing manual spreadsheet templates.",
          source: {
            label: "NIST Software Quality & Assurance",
            url: "https://www.nist.gov/itl",
            domain: "nist.gov",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "Automated LLM Evals & Continuous Red-Teaming",
          tag: "High Volatility",
          volatilityScore: 4,
          lastMajorShift: "2 months ago",
          summary:
            "Measuring non-deterministic AI behavior with rubric-based evaluations, golden datasets, and automated safety/regression checks.",
          careerAdvice:
            "Eval frameworks change fast, so focus on the underlying discipline: curate small, high-signal test datasets that mirror real user failures.",
          source: {
            label: "NIST AI Risk Management Framework",
            url: "https://www.nist.gov/itl/ai-risk-management-framework",
            domain: "nist.gov",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Convert your manual QA boundary cases into an automated unit/integration test suite.",
          "Build a 20-case golden evaluation set for an AI feature and score accuracy + policy compliance across prompt changes.",
          "Track regressions objectively before shipping instead of relying on 'vibe checks'.",
        ],
      },
    ],
  },
  nursing: {
    degreeId: "nursing",
    label: "Sample 2019 BSN Clinical Syllabus (NCM-116)",
    rawText: `COURSE SYLLABUS (AY 2019-2020) — BS Nursing
Module 1: Acute Coronary & Emergency Cardiac Care (2019 Slides)
Module 2: Manual Medication Administration Records (Paper MAR) & Dosage Checks`,
    fallbackPairs: [
      {
        id: "syl-nurs-mar-bcma",
        degreeId: "nursing",
        isFromSyllabus: true,
        syllabusLabel: "Sample 2019 BSN Clinical Syllabus",
        anchor: {
          subject: "Paper MAR & Manual 10 Rights Medication Checks",
          tag: "Foundational",
          summary:
            "The clinical reasoning behind the 10 Rights and dosage verification stays vital, even though paper MAR sheets are being phased out.",
          examAdvice:
            "Drill drug calculation accuracy and high-alert medication safety checks relentlessly — board exams test safe dosage math directly.",
          source: {
            label: "WHO Medication Safety Standards",
            url: "https://www.who.int/health-topics/nursing",
            domain: "who.int",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "Smart IV Pumps, BCMA & Closed-Loop EHR Verification",
          tag: "Standardizing",
          volatilityScore: 2,
          lastMajorShift: "6 months ago",
          summary:
            "Barcode medication administration integrated with smart-pump guardrails and automated drug-interaction alerts.",
          careerAdvice:
            "Very stable hospital standard. Learn to resist alert fatigue — never override a barcode or dose-limit warning without double-checking the primary order.",
          source: {
            label: "WHO Digital Health Safety Portal",
            url: "https://www.who.int/health-topics/digital-health",
            domain: "who.int",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Perform manual dosage math first during clinical prep so you recognize implausible automated calculations instantly.",
          "Map how each of the 10 Rights corresponds to barcode scanning, patient wristband verification, and EHR order review.",
          "Review hospital escalation steps whenever a barcode scan fails or triggers an interaction alert.",
        ],
      },
    ],
  },
  accountancy: {
    degreeId: "accountancy",
    label: "Sample 2018 BSA Syllabus (ACC-204 & TAX-301)",
    rawText: `COURSE SYLLABUS (AY 2018-2019) — BS Accountancy
Unit 1: Manual Payroll Registers & Statutory Remittance Worksheets
Unit 2: Traditional Financial Statement Analysis (Static Ratio Sheets)`,
    fallbackPairs: [
      {
        id: "syl-acc-payroll-cloud",
        degreeId: "accountancy",
        isFromSyllabus: true,
        syllabusLabel: "Sample 2018 BSA Syllabus",
        anchor: {
          subject: "Manual Payroll Registers & Statutory Deductions",
          tag: "Static Context",
          summary:
            "Understanding gross-to-net computation and statutory contribution brackets builds baseline compliance intuition, though manual worksheets are outdated.",
          examAdvice:
            "Focus on withholding tax classification rules and employer liability entries; confirm current statutory rate tables before exams.",
          source: {
            label: "BIR Philippines Withholding Tax Portal",
            url: "https://www.bir.gov.ph/",
            domain: "bir.gov.ph",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "Automated Payroll-to-GL Sync & Digital BIR Alphalist Filing",
          tag: "Standardizing",
          volatilityScore: 3,
          lastMajorShift: "4 months ago",
          summary:
            "API-driven payroll systems generating journal entries and validated digital tax remittance files directly for government portals.",
          careerAdvice:
            "High employer demand for accountants who can audit automated payroll outputs and catch statutory table misconfigurations.",
          source: {
            label: "BIR Philippines eServices & Compliance",
            url: "https://www.bir.gov.ph/",
            domain: "bir.gov.ph",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Reconcile a sample payroll register's total gross pay and deductions directly against the general ledger salary and payable accounts.",
          "Verify current withholding tax and electronic remittance schedules directly on bir.gov.ph.",
          "Audit a sample digital payroll export for common errors: wrong tax-exempt ceilings, unmapped cost centers, or missing TINs.",
        ],
      },
    ],
  },
};
