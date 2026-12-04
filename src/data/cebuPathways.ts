import type { CebuCampus, CebuPartnership } from "@/types/curriculum";

export const CEBU_CAMPUSES: CebuCampus[] = [
  {
    id: "uspf",
    shortName: "USPF",
    name: "University of Southern Philippines Foundation",
    district: "Lahug, Cebu City",
    lat: 10.3266,
    lng: 123.9022,
    mapX: 430,
    mapY: 345,
  },
  {
    id: "usc",
    shortName: "USC",
    name: "University of San Carlos — Talamban Campus",
    district: "Talamban, Cebu City",
    lat: 10.3522,
    lng: 123.9114,
    mapX: 505,
    mapY: 165,
  },
  {
    id: "citu",
    shortName: "CIT-U",
    name: "Cebu Institute of Technology — University",
    district: "N. Bacalso Ave, Cebu City",
    lat: 10.2945,
    lng: 123.8811,
    mapX: 285,
    mapY: 575,
  },
  {
    id: "uc",
    shortName: "UC",
    name: "University of Cebu — Banilad Campus",
    district: "Banilad, Cebu City",
    lat: 10.3385,
    lng: 123.9118,
    mapX: 545,
    mapY: 255,
  },
  {
    id: "up-cebu",
    shortName: "UP Cebu",
    name: "University of the Philippines Cebu",
    district: "Lahug, Cebu City",
    lat: 10.3223,
    lng: 123.8984,
    mapX: 398,
    mapY: 382,
  },
];

export const CEBU_DISTRICTS = [
  "Cebu IT Park",
  "Cebu Business Park",
  "Lahug",
  "Talamban",
  "Mandaue",
  "Fuente Osmeña",
] as const;

export const CEBU_PARTNERSHIPS: CebuPartnership[] = [
  {
    id: "uspf-accenture-sap",
    title: "SAP Analytics & Enterprise Cloud OJT Track",
    universityId: "uspf",
    universityShortName: "USPF",
    department: "College of Computer Studies",
    partnerCompany: "Accenture Cebu",
    trackType: "OJT Track",
    degreeIds: ["cs-it", "accountancy"],
    district: "Cebu IT Park",
    officeHub: "eBloc Tower 2, Cebu IT Park",
    officeLat: 10.3303,
    officeLng: 123.9064,
    mapX: 492,
    mapY: 318,
    minYearLevel: 4,
    requiredUnits: 120,
    durationHours: 486,
    allowanceIndicator: "Paid OJT Stipend · ₱8k–₱12k/mo",
    nextCohort: "January 2027 Intake",
    moaStatus: "Active MOA · Verified 2026",
    techStack: ["SAP", "SQL", "Python", "Cloud", "Analytics"],
    summary:
      "Direct institutional pipeline connecting USPF CCS seniors to Accenture Cebu's SAP S/4HANA & enterprise cloud analytics delivery teams.",
    prerequisites: [
      "Enrolled in 4th Year OJT Practicum (CS/IT or AIS)",
      "Completed Relational Databases & Systems Integration",
      "Endorsement letter signed by USPF CCS Dean",
    ],
    accentTag: "Flagship Metro Cebu Pipeline",
    coordinator: {
      facultyName: "Dr. Elena M. Villareal",
      facultyRole: "OJT & Industry Linkage Coordinator, USPF CCS",
      facultyEmail: "ojt.ccs@uspf.edu.ph",
      recruiterName: "Marco D. Reyes",
      recruiterRole: "Campus Recruitment Lead, Accenture Cebu",
      recruiterEmail: "cebu.campus@accenture-partner.example",
    },
  },
  {
    id: "usc-kyndryl-cloud",
    title: "Cloud Infrastructure & Site Reliability Pipeline",
    universityId: "usc",
    universityShortName: "USC",
    department: "School of Engineering & DCISM",
    partnerCompany: "Kyndryl Philippines (Cebu)",
    trackType: "OJT Track",
    degreeIds: ["cs-it"],
    district: "Cebu IT Park",
    officeHub: "Skyrise 4B, Cebu IT Park",
    officeLat: 10.3292,
    officeLng: 123.9056,
    mapX: 472,
    mapY: 334,
    minYearLevel: 3,
    requiredUnits: 96,
    durationHours: 500,
    allowanceIndicator: "Paid Stipend + Cloud Cert Voucher",
    nextCohort: "February 2027 Intake",
    moaStatus: "Active MOA · Verified 2026",
    techStack: ["Cloud", "Networking", "Linux", "Python", "Security"],
    summary:
      "Hands-on enterprise infrastructure, hybrid cloud resiliency, and post-quantum TLS readiness mentored by Kyndryl Cebu engineers.",
    prerequisites: [
      "3rd or 4th Year standing in BSCS / BSIT / CpE",
      "Completed Computer Networks & Operating Systems",
      "Basic Linux CLI & container lab proficiency",
    ],
    accentTag: "High Absorption Track",
    coordinator: {
      facultyName: "Engr. Rafael S. Go",
      facultyRole: "Industry Practicum Chair, USC Talamban",
      facultyEmail: "practicum.dcism@usc.edu.ph",
      recruiterName: "Clarisse T. Lim",
      recruiterRole: "Early Professionals Partner, Kyndryl Cebu",
      recruiterEmail: "earlycareers.cebu@kyndryl-partner.example",
    },
  },
  {
    id: "citu-lexmark-iot",
    title: "Embedded IoT & Firmware Verification Immersion",
    universityId: "citu",
    universityShortName: "CIT-U",
    department: "College of Computer Studies & Engineering",
    partnerCompany: "Lexmark R&D Cebu",
    trackType: "Capstone Pipeline",
    degreeIds: ["cs-it"],
    district: "Cebu Business Park",
    officeHub: "Lexmark Plaza 1, Cebu Business Park",
    officeLat: 10.3174,
    officeLng: 123.9045,
    mapX: 468,
    mapY: 422,
    minYearLevel: 3,
    requiredUnits: 100,
    durationHours: 480,
    allowanceIndicator: "R&D Lab Allowance + Hardware Kit",
    nextCohort: "January 2027 Intake",
    moaStatus: "Active MOA · Verified 2026",
    techStack: ["Embedded IoT", "C/C++", "Python", "Networking", "QA Automation"],
    summary:
      "Co-advised capstone and firmware testing track bridging CIT-U systems labs with Lexmark Cebu's global R&D engineering center.",
    prerequisites: [
      "3rd or 4th Year BSCS / BSIT / BSCpE student",
      "Completed Data Structures & Computer Architecture",
      "Git workflow & automated test script basics",
    ],
    accentTag: "R&D Capstone Partner",
    coordinator: {
      facultyName: "Prof. Lorna C. Abella",
      facultyRole: "CCS Industry Liaison, CIT-U",
      facultyEmail: "ccs.linkages@cit.edu",
      recruiterName: "Engr. Paolo V. Tan",
      recruiterRole: "University R&D Lead, Lexmark Cebu",
      recruiterEmail: "rd.university@lexmark-partner.example",
    },
  },
  {
    id: "upcebu-symph-ai",
    title: "AI-Native Full-Stack & Agentic Product Studio",
    universityId: "up-cebu",
    universityShortName: "UP Cebu",
    department: "Department of Computer Science",
    partnerCompany: "Symph & Cebu Startup Hub",
    trackType: "OJT Track",
    degreeIds: ["cs-it"],
    district: "Lahug",
    officeHub: "Lahug Tech Corridor, Cebu City",
    officeLat: 10.3248,
    officeLng: 123.8998,
    mapX: 416,
    mapY: 362,
    minYearLevel: 3,
    requiredUnits: 90,
    durationHours: 360,
    allowanceIndicator: "Paid Product Fellowship · Hybrid",
    nextCohort: "Midyear 2027 Cohort",
    moaStatus: "Active MOA · Verified 2026",
    techStack: ["React", "TypeScript", "AI / MCP", "Python", "Cloud"],
    summary:
      "Ship production React, Next.js, and Gemini-powered workflows alongside senior Cebu product engineers with real code reviews.",
    prerequisites: [
      "3rd or 4th Year BS Computer Science student",
      "Portfolio repo demonstrating React or API fundamentals",
      "Strong grasp of software engineering fundamentals",
    ],
    accentTag: "2026 AI Frontier Studio",
    coordinator: {
      facultyName: "Assoc. Prof. Miguel R. Cruz",
      facultyRole: "Internship Adviser, UP Cebu DCS",
      facultyEmail: "dcs.internship@upcebu.edu.ph",
      recruiterName: "Bea K. Sarmiento",
      recruiterRole: "Engineering Operations, Symph Cebu",
      recruiterEmail: "fellowships@symph-partner.example",
    },
  },
  {
    id: "uc-chonghua-ehr",
    title: "Interoperable EHR & Clinical Triage Rotation",
    universityId: "uc",
    universityShortName: "UC",
    department: "College of Nursing",
    partnerCompany: "Chong Hua Hospital · Digital Health Unit",
    trackType: "Clinical Rotation",
    degreeIds: ["nursing"],
    district: "Mandaue",
    officeHub: "Chong Hua Medical Arts, Mandaue City",
    officeLat: 10.3282,
    officeLng: 123.9295,
    mapX: 690,
    mapY: 325,
    minYearLevel: 3,
    requiredUnits: 110,
    durationHours: 400,
    allowanceIndicator: "Accredited RLE Clinical Hours",
    nextCohort: "January 2027 Rotation",
    moaStatus: "Active MOA · Verified 2026",
    techStack: ["EHR / BCMA", "AHA 2026 CPR", "Clinical Triage", "Telehealth"],
    summary:
      "Bridges legacy bedside charting labs into live electronic health records, barcode medication checks, and 2025–2026 AHA resuscitation protocols.",
    prerequisites: [
      "3rd or 4th Year BS Nursing student with cleared RLE",
      "Current Basic Life Support (AHA aligned) check-off",
      "Updated clinical immunization & UC Nursing endorsement",
    ],
    accentTag: "Verified Clinical Partner",
    coordinator: {
      facultyName: "Prof. Marisol D. Uy, RN, MAN",
      facultyRole: "Clinical Affiliation Coordinator, UC Banilad",
      facultyEmail: "nursing.rle@uc.edu.ph",
      recruiterName: "Nurse Dir. Teresa L. Ong, RN",
      recruiterRole: "Nursing Informatics Preceptor, Chong Hua",
      recruiterEmail: "clinical.training@chh-partner.example",
    },
  },
  {
    id: "usc-sgv-audit",
    title: "Cloud ERP Continuous Close & IFRS Digital Audit",
    universityId: "usc",
    universityShortName: "USC",
    department: "School of Business & Economics (Accountancy)",
    partnerCompany: "SGV & Co. (EY Cebu)",
    trackType: "Audit Immersion",
    degreeIds: ["accountancy"],
    district: "Cebu Business Park",
    officeHub: "Insular Life Cebu Business Centre",
    officeLat: 10.3189,
    officeLng: 123.9061,
    mapX: 486,
    mapY: 406,
    minYearLevel: 4,
    requiredUnits: 132,
    durationHours: 400,
    allowanceIndicator: "Paid Assurance Internship + CPA Track",
    nextCohort: "January 2027 Busy Season",
    moaStatus: "Active MOA · Verified 2026",
    techStack: ["IFRS / XBRL", "SAP", "Audit Analytics", "BIR e-Tax", "SQL"],
    summary:
      "Transition from textbook worksheets into full-population audit analytics, IFRS S1/S2 disclosures, and digital BIR compliance in Cebu Business Park.",
    prerequisites: [
      "4th Year BS Accountancy standing",
      "Completed Intermediate Accounting & Auditing Theory",
      "Strong spreadsheet modeling & journal entry fluency",
    ],
    accentTag: "Big 4 Cebu Assurance",
    coordinator: {
      facultyName: "Prof. Arnel G. Bautista, CPA",
      facultyRole: "BSA Internship Coordinator, USC",
      facultyEmail: "bsa.internship@usc.edu.ph",
      recruiterName: "Denise P. Yu, CPA",
      recruiterRole: "Cebu Campus Talent Lead, SGV & Co.",
      recruiterEmail: "cebu.internships@sgv-partner.example",
    },
  },
];

export const DISTRICT_COORDS: Record<
  CebuPartnership["district"],
  { lat: number; lng: number; mapX: number; mapY: number }
> = {
  "Cebu IT Park": { lat: 10.3301, lng: 123.9061, mapX: 485, mapY: 324 },
  "Cebu Business Park": { lat: 10.3182, lng: 123.9053, mapX: 478, mapY: 414 },
  Lahug: { lat: 10.3256, lng: 123.9008, mapX: 424, mapY: 356 },
  Talamban: { lat: 10.3518, lng: 123.9116, mapX: 508, mapY: 170 },
  Mandaue: { lat: 10.3286, lng: 123.9298, mapX: 692, mapY: 324 },
  "Fuente Osmeña": { lat: 10.3103, lng: 123.8936, mapX: 368, mapY: 468 },
};

export function getCampusById(id: string): CebuCampus {
  return CEBU_CAMPUSES.find((c) => c.id === id) ?? CEBU_CAMPUSES[0];
}

/**
 * Haversine distance in kilometers + realistic Metro Cebu Move It / Modern Jeepney estimates.
 */
export function estimateCebuCommute(
  fromLat: number,
  fromLng: number,
  toLat: number,
  toLng: number
): {
  distanceKm: number;
  moveItMins: number;
  jeepneyMins: number;
  walkingFriendly: boolean;
} {
  const R = 6371;
  const dLat = ((toLat - fromLat) * Math.PI) / 180;
  const dLng = ((toLng - fromLng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((fromLat * Math.PI) / 180) *
      Math.cos((toLat * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  // Multiply straight-line by 1.32 road factor for Metro Cebu street grid
  const rawKm = R * c * 1.32;
  const distanceKm = Math.max(0.4, Number(rawKm.toFixed(1)));
  const moveItMins = Math.max(4, Math.round(distanceKm * 3.4 + 3));
  const jeepneyMins = Math.max(8, Math.round(distanceKm * 6.2 + 6));
  return {
    distanceKm,
    moveItMins,
    jeepneyMins,
    walkingFriendly: distanceKm <= 1.2,
  };
}
