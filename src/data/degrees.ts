import type { DegreeProgram } from "@/types/curriculum";

export const DEGREE_PROGRAMS: DegreeProgram[] = [
  {
    id: "cs-it",
    name: "BS Computer Science / IT",
    shortName: "BS CS / IT",
    curriculumYear: "2018 Curriculum",
    tagline:
      "Separating permanent CS fundamentals from outdated labs and high-churn 2026 AI tooling.",
    allowedDomains: [
      "nist.gov",
      "csrc.nist.gov",
      "owasp.org",
      "modelcontextprotocol.io",
      "docs.anthropic.com",
      "learning.quantum.ibm.com",
      "ocw.mit.edu",
    ],
    fallbackSources: [
      {
        label: "NIST Information Technology Laboratory",
        url: "https://www.nist.gov/itl",
        domain: "nist.gov",
        verifiedDate: "Dec 2026",
      },
      {
        label: "OWASP Foundation Security Standards",
        url: "https://owasp.org/",
        domain: "owasp.org",
        verifiedDate: "Dec 2026",
      },
      {
        label: "Model Context Protocol Specification",
        url: "https://modelcontextprotocol.io/",
        domain: "modelcontextprotocol.io",
        verifiedDate: "Dec 2026",
      },
      {
        label: "MIT OpenCourseWare EECS",
        url: "https://ocw.mit.edu/",
        domain: "ocw.mit.edu",
        verifiedDate: "Dec 2026",
      },
    ],
    pairs: [
      {
        id: "cs-dsa-context",
        degreeId: "cs-it",
        anchor: {
          subject: "Data Structures & Algorithms (DSA)",
          tag: "Timeless Core",
          summary:
            "Complexity analysis, trees, graphs, and memory trade-offs remain the backbone of reliable software and technical interviews.",
          examAdvice:
            "Invest heavily here. Hand-trace recurrences, Big-O bounds, and graph traversals until they are second nature — both professors and senior engineering loops still grade these directly.",
          source: {
            label: "MIT OCW 6.006: Introduction to Algorithms",
            url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
            domain: "ocw.mit.edu",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "Prompt & Context Engineering for Coding Agents",
          tag: "High Volatility",
          volatilityScore: 4,
          lastMajorShift: "2 months ago",
          summary:
            "Structuring repository context, specs, and verification loops so AI agents synthesize maintainable code instead of brittle patches.",
          careerAdvice:
            "Do not memorize brittle prompt hacks — they break every model release. Focus on durable skills: decomposition, type contracts, test harnesses, and evaluating AI-generated complexity.",
          source: {
            label: "Anthropic Prompt & Context Engineering Guide",
            url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
            domain: "docs.anthropic.com",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Solve your lab's graph or dynamic programming problem manually first to lock in the algorithmic invariant.",
          "Write a strict test suite (edge cases + performance bounds), then instruct an AI coding agent to implement an alternative approach against your tests.",
          "Audit the agent's time and space complexity using the exact Big-O proofs from class to catch hidden quadratic bottlenecks.",
        ],
      },
      {
        id: "cs-crypto-pqc",
        degreeId: "cs-it",
        anchor: {
          subject: "Basic Cybersecurity & Classical Cryptography",
          tag: "Foundational",
          summary:
            "Symmetric AES, asymmetric RSA, hashing, and TLS handshakes form the baseline vocabulary of network defense.",
          examAdvice:
            "Master key exchange flows, modular arithmetic basics, and CIA triad principles cleanly — exams focus on classical RSA/Diffie-Hellman mechanics.",
          source: {
            label: "NIST Cryptographic Standards & Guidelines",
            url: "https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines",
            domain: "csrc.nist.gov",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "Lattice-Based Post-Quantum Cryptography (ML-KEM / ML-DSA)",
          tag: "Standardizing",
          volatilityScore: 2,
          lastMajorShift: "5 months ago",
          summary:
            "NIST FIPS 203/204/205 standards replacing RSA and ECC against harvest-now-decrypt-later quantum threats across TLS and enterprise PKI.",
          careerAdvice:
            "Low hype risk — government and cloud migrations are now mandated on multi-year roadmaps. Learn crypto-agility and hybrid TLS key exchange rather than hand-rolling math.",
          source: {
            label: "NIST Post-Quantum Cryptography Standardization",
            url: "https://csrc.nist.gov/projects/post-quantum-cryptography",
            domain: "csrc.nist.gov",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Map where RSA and ECC sit in your class TLS diagram (key encapsulation vs. digital signatures).",
          "Inspect the NIST FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) migration guidance to see how hybrid classical + post-quantum handshakes work.",
          "Audit one personal or capstone web app's TLS configuration and document a crypto-agility upgrade checklist.",
        ],
      },
      {
        id: "cs-apis-mcp",
        degreeId: "cs-it",
        anchor: {
          subject: "Web Services, REST APIs & Client-Server Architecture",
          tag: "Foundational",
          summary:
            "HTTP semantics, stateless contracts, auth tokens, and JSON schemas remain essential for connecting software systems.",
          examAdvice:
            "Focus on HTTP status codes, idempotency, REST resource modeling, and auth flows. Every professor rubric and backend interview still tests clean API design.",
          source: {
            label: "OWASP API Security Project",
            url: "https://owasp.org/API-Security/",
            domain: "owasp.org",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "Model Context Protocol (MCP) & Agent Tool Interfaces",
          tag: "Emerging Frontier",
          volatilityScore: 4,
          lastMajorShift: "3 months ago",
          summary:
            "Standardized JSON-RPC protocol exposing tools, resources, and prompts directly to AI agents across IDEs and enterprise stacks.",
          careerAdvice:
            "Spec details and SDK wrappers still evolve quickly, so treat MCP as an adapter layer over well-designed REST/domain services rather than rewriting core business logic.",
          source: {
            label: "Model Context Protocol Official Specification",
            url: "https://modelcontextprotocol.io/",
            domain: "modelcontextprotocol.io",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Build a clean, schema-validated REST endpoint for your class project with explicit input validation and auth boundaries.",
          "Wrap two read-only endpoints as MCP tools using strict JSON schemas and least-privilege scopes.",
          "Compare how deterministic REST error handling translates into recoverable tool-error messages for an AI agent.",
        ],
      },
      {
        id: "cs-appsec-llmsec",
        degreeId: "cs-it",
        anchor: {
          subject: "Application Security & Classic OWASP Top 10",
          tag: "Timeless Core",
          summary:
            "Injection flaws, broken access control, and insecure deserialization continue to cause the majority of real-world breaches.",
          examAdvice:
            "Know parameterized queries, RBAC/ABAC checks, and output encoding cold. These vulnerabilities never stopped mattering just because AI arrived.",
          source: {
            label: "OWASP Top Ten Web Application Security Risks",
            url: "https://owasp.org/www-project-top-ten/",
            domain: "owasp.org",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "OWASP Top 10 for LLM & Agentic Applications",
          tag: "Standardizing",
          volatilityScore: 3,
          lastMajorShift: "4 months ago",
          summary:
            "Defending against indirect prompt injection, excessive agency, tool misuse, and sensitive data leakage in AI-integrated apps.",
          careerAdvice:
            "Security teams are actively hiring engineers who bridge classic AppSec with AI threat modeling. Anchor on privilege separation and deterministic guardrails, not prompt-only defenses.",
          source: {
            label: "OWASP GenAI / LLM Top 10 Project",
            url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
            domain: "owasp.org",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Take the threat model from your Web Security unit (SQLi & Broken Access Control) and identify every untrusted input boundary.",
          "Add indirect prompt injection and untrusted tool output as new threat vectors using the OWASP LLM Top 10 taxonomy.",
          "Enforce server-side allowlists (like domain whitelisting) outside the LLM so model mistakes cannot bypass policy.",
        ],
      },
      {
        id: "cs-history-quantum",
        degreeId: "cs-it",
        anchor: {
          subject: "History of Computers & Classical Logic Gates",
          tag: "Static Context",
          summary:
            "Covers von Neumann architecture, vacuum tubes to CMOS, and Boolean logic — valuable mental context, low standalone job leverage.",
          examAdvice:
            "Spend just enough time on dates and hardware eras to ace quizzes; put deeper effort into Boolean logic and state machines since they transfer to systems courses.",
          source: {
            label: "MIT OCW 6.004: Computation Structures",
            url: "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
            domain: "ocw.mit.edu",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "Quantum Circuits, Qubits & Error-Mitigated Workflows",
          tag: "Emerging Frontier",
          volatilityScore: 3,
          lastMajorShift: "6 months ago",
          summary:
            "Hands-on quantum gate simulation and hybrid classical-quantum algorithms moving from pure theory into cloud-accessible labs.",
          careerAdvice:
            "Niche today — treat this as strategic literacy unless targeting research or specialized cryptography/chemistry roles. Avoid paying for hype bootcamps.",
          source: {
            label: "IBM Quantum Learning Platform",
            url: "https://learning.quantum.ibm.com/",
            domain: "learning.quantum.ibm.com",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Review classical NOT, AND, and XOR truth tables from your Computation Structures lecture.",
          "Run a free introductory circuit (Hadamard + CNOT entanglement) in IBM Quantum Learning to contrast reversible quantum gates with classical logic.",
          "Note which problem classes actually gain speedups (simulation, factoring) vs. where classical CPUs/GPUs remain unbeatable.",
        ],
      },
      {
        id: "cs-win8-orchestration",
        degreeId: "cs-it",
        anchor: {
          subject: "Intro to Windows 8 & Legacy Desktop GUI Labs",
          tag: "Obsolete",
          summary:
            "End-of-life OS navigation, Metro tiles, and manual workstation click-throughs still lingering in unrevised IT syllabi.",
          examAdvice:
            "Minimize emotional friction: memorize the exact screenshots or lab steps needed to pass the practical exam quickly, then move on.",
          source: {
            label: "NIST ITL Systems & Cloud Reference",
            url: "https://www.nist.gov/itl",
            domain: "nist.gov",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "AI-Native Cloud & Agentic Workflow Orchestration",
          tag: "High Volatility",
          volatilityScore: 5,
          lastMajorShift: "6 weeks ago",
          summary:
            "Declarative Linux/container environments, CLI automation, and risk-governed multi-agent pipelines replacing manual desktop ops.",
          careerAdvice:
            "Agent frameworks churn monthly — do not bet your portfolio on one orchestration library. Invest in Linux CLI, containers, observability, and NIST AI RMF risk controls.",
          source: {
            label: "NIST AI Risk Management Framework (AI RMF)",
            url: "https://www.nist.gov/itl/ai-risk-management-framework",
            domain: "nist.gov",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Complete the required legacy desktop lab fast to secure your grade without lingering on deprecated UI menus.",
          "Recreate the underlying OS concepts (users, permissions, processes, networking) using modern Linux shell commands and Docker.",
          "Review the NIST AI RMF 'Govern, Map, Measure, Manage' loop to understand how modern IT teams audit automated agents.",
        ],
      },
    ],
  },
  {
    id: "nursing",
    name: "BS Nursing",
    shortName: "BS Nursing",
    curriculumYear: "2019 Clinical Syllabus",
    tagline:
      "Protecting patient safety by mapping legacy lecture decks against verified 2025–2026 clinical standards.",
    allowedDomains: ["cpr.heart.org", "who.int", "doh.gov.ph", "ncsbn.org"],
    fallbackSources: [
      {
        label: "AHA CPR & ECC Guidelines",
        url: "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines",
        domain: "cpr.heart.org",
        verifiedDate: "Dec 2026",
      },
      {
        label: "World Health Organization Digital Health",
        url: "https://www.who.int/health-topics/digital-health",
        domain: "who.int",
        verifiedDate: "Dec 2026",
      },
      {
        label: "Department of Health (Philippines)",
        url: "https://doh.gov.ph/",
        domain: "doh.gov.ph",
        verifiedDate: "Dec 2026",
      },
      {
        label: "NCSBN Regulatory & Exam Standards",
        url: "https://www.ncsbn.org/",
        domain: "ncsbn.org",
        verifiedDate: "Dec 2026",
      },
    ],
    pairs: [
      {
        id: "nurs-cpr-aha",
        degreeId: "nursing",
        anchor: {
          subject: "2019 Emergency Care & Basic Life Support Slides",
          tag: "Foundational",
          summary:
            "Core Chain of Survival physiology and high-quality chest compression mechanics, though older decks miss recent protocol revisions.",
          examAdvice:
            "Verify which guideline edition your skills lab rubric grades against — return-demonstration checklists sometimes lag by a cycle, so ask your clinical instructor before exams.",
          source: {
            label: "AHA Resuscitation Science Overview",
            url: "https://cpr.heart.org/en/resuscitation-science",
            domain: "cpr.heart.org",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "2025–2026 AHA Resuscitation & ECC Guidelines",
          tag: "Standardizing",
          volatilityScore: 2,
          lastMajorShift: "8 months ago",
          summary:
            "Updated evidence-based algorithms for cardiac arrest response, post-arrest care, opioid-associated emergencies, and team debriefing.",
          careerAdvice:
            "High stability and mandatory for hospital credentialing. Always read primary AHA guideline highlights directly — never rely on unverified social media study sheets.",
          source: {
            label: "AHA Official CPR & ECC Guidelines",
            url: "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines",
            domain: "cpr.heart.org",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Place your 2019 lecture algorithm side-by-side with the latest AHA CPR & ECC Guidelines highlights.",
          "Flag any changed medication timing, ventilation ratios, or post-ROSC care criteria in a 1-page clinical delta sheet.",
          "Confirm with your clinical instructor which protocol version governs the lab check-off vs. actual hospital rotation.",
        ],
      },
      {
        id: "nurs-assessment-triage",
        degreeId: "nursing",
        anchor: {
          subject: "Pathophysiology & Bedside Physical Assessment",
          tag: "Timeless Core",
          summary:
            "Systematic head-to-toe assessment, vital sign trend recognition, and clinical reasoning remain irreplaceable at the bedside.",
          examAdvice:
            "Go deep here. Board exams and safe clinical practice both depend on spotting subtle deterioration before monitors alarm.",
          source: {
            label: "WHO Nursing & Midwifery Standards",
            url: "https://www.who.int/health-topics/nursing",
            domain: "who.int",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "AI-Assisted Clinical Triage & Decision Support Governance",
          tag: "Emerging Frontier",
          volatilityScore: 4,
          lastMajorShift: "3 months ago",
          summary:
            "Hospital early-warning models and telehealth triage assistants flagging sepsis and acuity risk alongside nurse judgment.",
          careerAdvice:
            "AI tools change rapidly across hospital vendors, and automation bias is a real liability. Master when to question an algorithmic alert using primary bedside signs.",
          source: {
            label: "WHO Digital Health & AI Governance Portal",
            url: "https://www.who.int/health-topics/digital-health",
            domain: "who.int",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Complete manual patient cue clustering (ADPIE) on every clinical case study before consulting any decision-support prompt.",
          "Study WHO digital health governance principles on algorithmic bias, data privacy, and human-in-the-loop accountability.",
          "Practice articulating why you would override an automated risk score based on physical assessment findings.",
        ],
      },
      {
        id: "nurs-paper-ehr",
        degreeId: "nursing",
        anchor: {
          subject: "Paper Charting & Manual Kardex Documentation",
          tag: "Obsolete",
          summary:
            "Handwritten FDAR/SOAP nursing notes and physical medication cards still drilled heavily in legacy skills laboratories.",
          examAdvice:
            "Master clean, concise clinical phrasing (the mental structure still counts on school rubrics), but do not treat paper formatting rules as modern hospital workflow.",
          source: {
            label: "DOH Philippines Health Standards Portal",
            url: "https://doh.gov.ph/",
            domain: "doh.gov.ph",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "Interoperable EHR & AI Ambient Clinical Documentation",
          tag: "High Volatility",
          volatilityScore: 4,
          lastMajorShift: "2 months ago",
          summary:
            "Structured electronic health records with barcode medication administration (BCMA) and voice-to-note drafting that nurses must clinically verify.",
          careerAdvice:
            "Ambient AI scribing tools are evolving fast and carry hallucination risks. Focus on legal sign-off literacy, structured handoffs (SBAR), and EHR data integrity.",
          source: {
            label: "WHO Digital Health Interoperability Hub",
            url: "https://www.who.int/health-topics/digital-health",
            domain: "who.int",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Translate one handwritten FDAR/SOAP note from lab into a structured digital SBAR handoff summary.",
          "Practice auditing a draft clinical note for subtle omissions, wrong units, or copy-forward charting errors.",
          "Review patient confidentiality and electronic audit-trail accountability rules under hospital informatics policies.",
        ],
      },
      {
        id: "nurs-jurisprudence-ngn",
        degreeId: "nursing",
        anchor: {
          subject: "Nursing Jurisprudence, Ethics & Licensure Core",
          tag: "Timeless Core",
          summary:
            "Scope of practice, informed consent, negligence standards, and patient advocacy anchor every nursing license.",
          examAdvice:
            "Non-negotiable for local board exams and international licensure. Focus on legal accountability and delegation boundaries.",
          source: {
            label: "NCSBN Nursing Regulation Standards",
            url: "https://www.ncsbn.org/",
            domain: "ncsbn.org",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "Next-Gen Clinical Judgment (NGN) & Cross-Border Telehealth Ethics",
          tag: "Standardizing",
          volatilityScore: 2,
          lastMajorShift: "6 months ago",
          summary:
            "Case-based multi-step clinical judgment testing paired with updated regulatory guidelines for remote patient monitoring and virtual care.",
          careerAdvice:
            "Highly durable career leverage, especially for nurses pursuing global mobility or telehealth roles. Train directly on official NCSBN clinical judgment models.",
          source: {
            label: "NCSBN Examinations & Clinical Judgment Model",
            url: "https://www.ncsbn.org/",
            domain: "ncsbn.org",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Map the traditional Nursing Process (ADPIE) onto the 6 cognitive layers of the NCSBN Clinical Judgment Measurement Model.",
          "Walk through one telehealth scenario and identify informed-consent, jurisdiction, and escalation-to-ER triggers.",
          "Use official regulatory portals (NCSBN / DOH) rather than informal forums when checking licensure policy updates.",
        ],
      },
      {
        id: "nurs-history-epidemiology",
        degreeId: "nursing",
        anchor: {
          subject: "Static Community Health Logs & Historical Models",
          tag: "Static Context",
          summary:
            "Foundational public health history and manual barangay tally sheets that provide social context but lack real-time workflow speed.",
          examAdvice:
            "Memorize key community health definitions and national immunization schedules for exams without over-investing in manual paper tally formats.",
          source: {
            label: "WHO Health Workforce — Nursing",
            url: "https://www.who.int/health-topics/nursing",
            domain: "who.int",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "Digital Disease Surveillance & Telehealth Community Triage",
          tag: "Emerging Frontier",
          volatilityScore: 3,
          lastMajorShift: "4 months ago",
          summary:
            "Mobile community reporting dashboards, electronic immunization registries, and remote triage workflows for underserved regions.",
          careerAdvice:
            "Growing steadily across public health agencies and NGOs. Pair community nursing empathy with basic health data literacy and DOH digital reporting standards.",
          source: {
            label: "DOH Philippines Official Advisories & Programs",
            url: "https://doh.gov.ph/",
            domain: "doh.gov.ph",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Take your community health assessment metrics and identify which fields feed into national DOH digital surveillance programs.",
          "Compare outbreak response latency between weekly manual tallies and real-time digital case reporting.",
          "Practice concise remote triage communication for patients with limited clinic access.",
        ],
      },
    ],
  },
  {
    id: "accountancy",
    name: "BS Accountancy",
    shortName: "BS Accountancy",
    curriculumYear: "2018 CHED Syllabus",
    tagline:
      "Pairing immutable double-entry principles with 2026 digital reporting, cloud ERP, and automated tax compliance.",
    allowedDomains: ["bir.gov.ph", "sec.gov.ph", "ifrs.org"],
    fallbackSources: [
      {
        label: "IFRS Foundation Official Standards",
        url: "https://www.ifrs.org/",
        domain: "ifrs.org",
        verifiedDate: "Dec 2026",
      },
      {
        label: "Bureau of Internal Revenue (BIR)",
        url: "https://www.bir.gov.ph/",
        domain: "bir.gov.ph",
        verifiedDate: "Dec 2026",
      },
      {
        label: "Securities and Exchange Commission (SEC)",
        url: "https://www.sec.gov.ph/",
        domain: "sec.gov.ph",
        verifiedDate: "Dec 2026",
      },
    ],
    pairs: [
      {
        id: "acc-doubleentry-erp",
        degreeId: "accountancy",
        anchor: {
          subject: "Double-Entry Bookkeeping & Accrual Accounting",
          tag: "Timeless Core",
          summary:
            "Debits, credits, revenue recognition, and matching principles govern every financial statement regardless of software.",
          examAdvice:
            "Master adjusting entries, consolidations, and IFRS/PFRS recognition criteria thoroughly — CPA board exams test conceptual mastery relentlessly.",
          source: {
            label: "IFRS Issued Accounting Standards",
            url: "https://www.ifrs.org/issued-standards/",
            domain: "ifrs.org",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "Continuous Close & Automated Cloud ERP Reconciliation",
          tag: "Standardizing",
          volatilityScore: 2,
          lastMajorShift: "5 months ago",
          summary:
            "API-connected bank feeds, automated sub-ledger matching, and real-time close workflows replacing month-end spreadsheet scrambles.",
          careerAdvice:
            "Stable, high-ROI enterprise direction. Don't get locked into one ERP UI — learn chart-of-accounts architecture, internal controls, and reconciliation exception handling.",
          source: {
            label: "IFRS Digital Financial Reporting",
            url: "https://www.ifrs.org/digital-financial-reporting/",
            domain: "ifrs.org",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Trace an automated cloud ERP invoice-to-cash workflow back to the exact underlying debit/credit journal entries from class.",
          "Identify where automated posting rules fail (cut-off timing, multi-currency revaluation, partial returns) and need accountant judgment.",
          "Document an internal control check for reconciling automated bank feeds against general ledger balances.",
        ],
      },
      {
        id: "acc-statements-esg",
        degreeId: "accountancy",
        anchor: {
          subject: "Traditional Financial Reporting & Printed Footnotes",
          tag: "Foundational",
          summary:
            "Balance sheets, income statements, cash flows, and narrative notes under IAS/IFRS frameworks.",
          examAdvice:
            "Keep full focus on presentation standards (including IFRS 18 updates) and core disclosure mechanics for financial accounting exams.",
          source: {
            label: "IFRS List of Accounting Standards",
            url: "https://www.ifrs.org/issued-standards/list-of-standards/",
            domain: "ifrs.org",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "IFRS S1/S2 Sustainability & XBRL Digital Taxonomy Reporting",
          tag: "Standardizing",
          volatilityScore: 3,
          lastMajorShift: "4 months ago",
          summary:
            "Machine-readable XBRL tagging and mandatory ISSB climate/sustainability disclosures integrated directly into annual filings.",
          careerAdvice:
            "Rapidly standardizing across listed firms and Big 4 assurance teams. Understanding IFRS S1/S2 and digital taxonomy tagging separates modern CPAs from purely legacy preparers.",
          source: {
            label: "IFRS International Sustainability Standards Board (ISSB)",
            url: "https://www.ifrs.org/groups/international-sustainability-standards-board/",
            domain: "ifrs.org",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Inspect a public company's annual financial statements alongside its IFRS S1/S2 sustainability disclosure index.",
          "Explore the official IFRS digital taxonomy to see how narrative footnotes become structured XBRL concepts.",
          "Map how material climate or operational risks flow from non-financial metrics into asset impairment assumptions.",
        ],
      },
      {
        id: "acc-manualledger-aiaudit",
        degreeId: "accountancy",
        anchor: {
          subject: "Manual Columnar Journals & Physical Ledger Posting",
          tag: "Obsolete",
          summary:
            "Hand-ruling 14-column worksheets and manually footing multi-page paper journals in introductory practice sets.",
          examAdvice:
            "Complete practice sets neatly for course credit and use them only to internalize account flow — never mistake clerical speed for career readiness.",
          source: {
            label: "SEC Philippines Corporate Reporting Portal",
            url: "https://www.sec.gov.ph/",
            domain: "sec.gov.ph",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "AI-Assisted Anomaly Detection & Full-Population Audit Testing",
          tag: "High Volatility",
          volatilityScore: 4,
          lastMajorShift: "2 months ago",
          summary:
            "Testing 100% of ledger transactions with statistical and AI anomaly pipelines instead of tiny manual sample sizes.",
          careerAdvice:
            "AI audit tools mutate quickly and require strict professional skepticism. Focus on data extraction hygiene, audit trail verification, and false-positive investigation.",
          source: {
            label: "IFRS Projects & Technology Impact Workplan",
            url: "https://www.ifrs.org/projects/",
            domain: "ifrs.org",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Export a textbook trial balance dataset into a structured CSV/spreadsheet instead of keeping it trapped on paper.",
          "Run basic anomaly checks (duplicate invoice numbers, weekend journal entries, round-dollar outliers) across 100% of rows.",
          "Write an auditor's verification memo explaining why human corroboration with source documents is still required after an automated flag.",
        ],
      },
      {
        id: "acc-taxmanuals-einvoicing",
        degreeId: "accountancy",
        anchor: {
          subject: "Static Tax Textbooks & Pre-Digital Manual Forms",
          tag: "Static Context",
          summary:
            "Printed tax handbooks that quickly fall behind new revenue regulations, ease-of-paying-taxes reforms, and digital filing mandates.",
          examAdvice:
            "Study statutory tax principles and computation formulas from class, then verify current thresholds and deadlines against official BIR issuances before board review.",
          source: {
            label: "BIR Philippines Official Tax Portal",
            url: "https://www.bir.gov.ph/",
            domain: "bir.gov.ph",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "2026 E-Invoicing, Digital VAT & BIR Online Compliance Workflows",
          tag: "Emerging Frontier",
          volatilityScore: 4,
          lastMajorShift: "3 months ago",
          summary:
            "Electronic invoicing/receipting transmission, digital service tax rules, and automated portal filings replacing paper-stamped submissions.",
          careerAdvice:
            "High regulatory churn — revenue memoranda update frequently. Bookmark primary BIR issuances and build a habit of checking effective dates before advising clients.",
          source: {
            label: "BIR Philippines Revenue Issuances & eServices",
            url: "https://www.bir.gov.ph/",
            domain: "bir.gov.ph",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Cross-check one textbook VAT or income tax computation against the latest BIR revenue issuances for any rate or filing-process changes.",
          "Trace what structured invoice fields (TIN, line-item tax breakdown, timestamps) are required for electronic receipt transmission.",
          "Maintain a dated personal tax-change log citing official BIR memorandum numbers rather than undated blog summaries.",
        ],
      },
      {
        id: "acc-governance-sec",
        degreeId: "accountancy",
        anchor: {
          subject: "Corporate Governance & Statutory Compliance Basics",
          tag: "Foundational",
          summary:
            "Board fiduciary duties, internal audit independence, and statutory filing obligations for corporations.",
          examAdvice:
            "Focus on corporate code principles, audit committee structures, and independence threats tested in Auditing & Regulatory Framework.",
          source: {
            label: "SEC Philippines Regulatory Framework",
            url: "https://www.sec.gov.ph/",
            domain: "sec.gov.ph",
            verifiedDate: "Dec 2026",
          },
        },
        frontier: {
          topic: "Digital SEC eFAST Filings & Continuous Compliance Monitoring",
          tag: "Emerging Frontier",
          volatilityScore: 3,
          lastMajorShift: "5 months ago",
          summary:
            "End-to-end digital submission portals, beneficial ownership verification, and automated compliance calendars for corporate entities.",
          careerAdvice:
            "Steady institutional shift across regulators. Pairing governance theory with digital filing accuracy makes junior accountants immediately valuable in corporate practice.",
          source: {
            label: "SEC Philippines Official Digital Services",
            url: "https://www.sec.gov.ph/",
            domain: "sec.gov.ph",
            verifiedDate: "Dec 2026",
          },
        },
        bridgeSteps: [
          "Review the required annual corporate filings (GIS, AFS) directly on the official SEC Philippines portal.",
          "Map each statutory filing to the internal controls and sign-off timelines required before digital submission.",
          "Verify how digital audit trails protect both the preparer and external auditor during regulatory review.",
        ],
      },
    ],
  },
];

export function getDegreeById(id: string): DegreeProgram {
  return (
    DEGREE_PROGRAMS.find((program) => program.id === id) ?? DEGREE_PROGRAMS[0]
  );
}
