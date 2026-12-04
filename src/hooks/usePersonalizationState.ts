"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CEBU_CAMPUSES,
  CEBU_PARTNERSHIPS,
  DISTRICT_COORDS,
  getCampusById,
} from "@/data/cebuPathways";
import type {
  ApplicationStage,
  CebuPartnership,
  StudentProfile,
} from "@/types/curriculum";

const PROFILE_KEY = "curriculum-bridge:student-profile:v1";
const SAVED_STAGES_KEY = "curriculum-bridge:saved-stages:v1";
const CUSTOM_PARTNERSHIPS_KEY = "curriculum-bridge:custom-partnerships:v1";

export const DEMO_STUDENT_PROFILE: StudentProfile = {
  name: "Alex Rivera",
  email: "alex.rivera@uspf.edu.ph",
  universityId: "uspf",
  degreeId: "cs-it",
  yearLevel: 4,
  isDemo: true,
};

export type WorkspaceTab = "curriculum" | "pathways";
export type PathwaysSubTab = "all" | "saved" | "eligible";

export interface NewPartnershipInput {
  title: string;
  universityId: string;
  department: string;
  partnerCompany: string;
  trackType: CebuPartnership["trackType"];
  degreeId: string;
  district: CebuPartnership["district"];
  officeHub: string;
  minYearLevel: 2 | 3 | 4;
  allowanceIndicator: string;
  techStack: string[];
  summary: string;
  facultyName: string;
  recruiterName: string;
}

export function checkStudentEligibility(
  profile: StudentProfile | null,
  partnership: CebuPartnership
): {
  eligible: boolean;
  degreeMatch: boolean;
  yearMatch: boolean;
  universityMatch: boolean;
  summary: string;
} {
  if (!profile) {
    return {
      eligible: false,
      degreeMatch: false,
      yearMatch: false,
      universityMatch: false,
      summary: "Sign in to verify eligibility against your degree and year level.",
    };
  }
  const degreeMatch = partnership.degreeIds.includes(profile.degreeId);
  const yearMatch = profile.yearLevel >= partnership.minYearLevel;
  const universityMatch = partnership.universityId === profile.universityId;
  const eligible = degreeMatch && yearMatch;

  if (eligible && universityMatch) {
    return {
      eligible: true,
      degreeMatch,
      yearMatch,
      universityMatch,
      summary: `Direct ${partnership.universityShortName} institutional match — you meet the degree and year-level prerequisites.`,
    };
  }
  if (eligible) {
    return {
      eligible: true,
      degreeMatch,
      yearMatch,
      universityMatch,
      summary: `Degree & Year ${profile.yearLevel} eligible (open cross-campus track; primary MOA anchored at ${partnership.universityShortName}).`,
    };
  }
  return {
    eligible: false,
    degreeMatch,
    yearMatch,
    universityMatch,
    summary: !degreeMatch
      ? `Targeted for ${partnership.degreeIds.join(" / ").toUpperCase()} tracks.`
      : `Requires Year ${partnership.minYearLevel}+ standing (you are Year ${profile.yearLevel}).`,
  };
}

export function usePersonalizationState() {
  const [hasHydrated, setHasHydrated] = useState(false);
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(
    null
  );
  const [activeWorkspaceTab, setActiveWorkspaceTab] =
    useState<WorkspaceTab>("curriculum");

  // Pathways filters
  const [subTab, setSubTab] = useState<PathwaysSubTab>("all");
  const [universityFilter, setUniversityFilter] = useState<string>("ALL");
  const [districtFilter, setDistrictFilter] = useState<string>("ALL");
  const [skillFilter, setSkillFilter] = useState<string | null>(null);
  const [pathwaySearch, setPathwaySearch] = useState("");

  // Bookmarks & Application Tracker
  const [savedStages, setSavedStages] = useState<
    Record<string, ApplicationStage>
  >({
    "uspf-accenture-sap": "Interested",
  });

  // Custom added partnerships (dropped live on map)
  const [customPartnerships, setCustomPartnerships] = useState<
    CebuPartnership[]
  >([]);

  // Selection, Drawer, Compare Tray & Modals
  const [selectedPartnershipId, setSelectedPartnershipId] = useState<string>(
    CEBU_PARTNERSHIPS[0].id
  );
  const [drawerPartnershipId, setDrawerPartnershipId] = useState<string | null>(
    null
  );
  const [compareIds, setCompareIds] = useState<string[]>([
    "uspf-accenture-sap",
    "usc-kyndryl-cloud",
  ]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isAddPartnershipOpen, setIsAddPartnershipOpen] = useState(false);

  // Hydrate persisted state cleanly on client
  useEffect(() => {
    try {
      const savedProfile = window.localStorage.getItem(PROFILE_KEY);
      if (savedProfile) {
        setStudentProfile(JSON.parse(savedProfile) as StudentProfile);
      }
      const stagesRaw = window.localStorage.getItem(SAVED_STAGES_KEY);
      if (stagesRaw) {
        setSavedStages(JSON.parse(stagesRaw) as Record<string, ApplicationStage>);
      }
      const customRaw = window.localStorage.getItem(CUSTOM_PARTNERSHIPS_KEY);
      if (customRaw) {
        setCustomPartnerships(JSON.parse(customRaw) as CebuPartnership[]);
      }
    } catch {
      // Ignore storage access failures
    } finally {
      setHasHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      if (studentProfile) {
        window.localStorage.setItem(PROFILE_KEY, JSON.stringify(studentProfile));
      } else {
        window.localStorage.removeItem(PROFILE_KEY);
      }
    } catch {
      // ignore
    }
  }, [studentProfile, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(SAVED_STAGES_KEY, JSON.stringify(savedStages));
    } catch {
      // ignore
    }
  }, [savedStages, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(
        CUSTOM_PARTNERSHIPS_KEY,
        JSON.stringify(customPartnerships)
      );
    } catch {
      // ignore
    }
  }, [customPartnerships, hasHydrated]);

  const allPartnerships = useMemo(
    () => [...customPartnerships, ...CEBU_PARTNERSHIPS],
    [customPartnerships]
  );

  const allSkills = useMemo(() => {
    const set = new Set<string>();
    allPartnerships.forEach((p) => p.techStack.forEach((s) => set.add(s)));
    return Array.from(set);
  }, [allPartnerships]);

  const filteredPartnerships = useMemo(() => {
    const q = pathwaySearch.trim().toLowerCase();
    return allPartnerships.filter((p) => {
      if (subTab === "saved" && !savedStages[p.id]) return false;
      if (subTab === "eligible") {
        const res = checkStudentEligibility(studentProfile, p);
        if (!res.eligible) return false;
      }
      if (universityFilter !== "ALL" && p.universityId !== universityFilter) {
        return false;
      }
      if (districtFilter !== "ALL" && p.district !== districtFilter) {
        return false;
      }
      if (
        skillFilter &&
        !p.techStack.some((s) => s.toLowerCase() === skillFilter.toLowerCase())
      ) {
        return false;
      }
      if (!q) return true;
      const hay = [
        p.title,
        p.universityShortName,
        p.department,
        p.partnerCompany,
        p.district,
        p.officeHub,
        p.summary,
        ...p.techStack,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [
    allPartnerships,
    subTab,
    savedStages,
    studentProfile,
    universityFilter,
    districtFilter,
    skillFilter,
    pathwaySearch,
  ]);

  const selectedPartnership = useMemo(
    () =>
      allPartnerships.find((p) => p.id === selectedPartnershipId) ??
      filteredPartnerships[0] ??
      allPartnerships[0],
    [allPartnerships, selectedPartnershipId, filteredPartnerships]
  );

  const drawerPartnership = useMemo(
    () =>
      drawerPartnershipId
        ? allPartnerships.find((p) => p.id === drawerPartnershipId) ?? null
        : null,
    [allPartnerships, drawerPartnershipId]
  );

  const comparedPartnerships = useMemo(
    () =>
      compareIds
        .map((id) => allPartnerships.find((p) => p.id === id))
        .filter((p): p is CebuPartnership => Boolean(p)),
    [compareIds, allPartnerships]
  );

  const toggleSavePartnership = useCallback((id: string) => {
    setSavedStages((prev) => {
      const next = { ...prev };
      if (next[id]) {
        delete next[id];
      } else {
        next[id] = "Interested";
      }
      return next;
    });
  }, []);

  const updateApplicationStage = useCallback(
    (id: string, stage: ApplicationStage) => {
      setSavedStages((prev) => ({ ...prev, [id]: stage }));
    },
    []
  );

  const toggleCompareId = useCallback((id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  }, []);

  const addPartnership = useCallback((input: NewPartnershipInput) => {
    const campus = getCampusById(input.universityId);
    const districtBase = DISTRICT_COORDS[input.district];
    // Slight deterministic offset so new pin never overlaps existing pins
    const jitterX = ((Date.now() % 5) - 2) * 14;
    const jitterY = (((Date.now() >> 2) % 5) - 2) * 12;

    const newItem: CebuPartnership = {
      id: `cebu-custom-${Date.now()}`,
      title: input.title.trim(),
      universityId: campus.id,
      universityShortName: campus.shortName,
      department: input.department.trim() || "Academic Department",
      partnerCompany: input.partnerCompany.trim(),
      trackType: input.trackType,
      degreeIds: [input.degreeId],
      district: input.district,
      officeHub: input.officeHub.trim() || input.district,
      officeLat: districtBase.lat,
      officeLng: districtBase.lng,
      mapX: Math.max(120, Math.min(880, districtBase.mapX + jitterX)),
      mapY: Math.max(110, Math.min(660, districtBase.mapY + jitterY)),
      minYearLevel: input.minYearLevel,
      requiredUnits: input.minYearLevel === 4 ? 120 : 90,
      durationHours: 480,
      allowanceIndicator: input.allowanceIndicator.trim() || "Verified OJT Stipend",
      nextCohort: "2027 Cohort Open",
      moaStatus: "Active MOA · Verified 2026",
      techStack:
        input.techStack.length > 0 ? input.techStack : ["Industry Track"],
      summary: input.summary.trim(),
      prerequisites: [
        `Year ${input.minYearLevel}+ standing at ${campus.shortName}`,
        "Departmental endorsement & active curriculum standing",
      ],
      accentTag: "Newly Added Live",
      coordinator: {
        facultyName: input.facultyName.trim() || `${campus.shortName} OJT Coordinator`,
        facultyRole: `Industry Linkage Lead, ${campus.shortName}`,
        facultyEmail: `ojt@${campus.id}.edu.ph`,
        recruiterName: input.recruiterName.trim() || `${input.partnerCompany} Campus Lead`,
        recruiterRole: `University Relations, ${input.partnerCompany}`,
        recruiterEmail: "campus.partners@cebu-industry.example",
      },
      isUserSubmitted: true,
    };

    setCustomPartnerships((prev) => [newItem, ...prev]);
    setSelectedPartnershipId(newItem.id);
    setSubTab("all");
    setUniversityFilter("ALL");
    setDistrictFilter("ALL");
    setSkillFilter(null);
    return newItem;
  }, []);

  const signIn = useCallback(
    (profile: StudentProfile, initialTab?: WorkspaceTab) => {
      setStudentProfile(profile);
      if (initialTab) setActiveWorkspaceTab(initialTab);
    },
    []
  );

  const signOut = useCallback(() => {
    setStudentProfile(null);
  }, []);

  return {
    hasHydrated,
    studentProfile,
    setStudentProfile,
    signIn,
    signOut,
    campuses: CEBU_CAMPUSES,

    activeWorkspaceTab,
    setActiveWorkspaceTab,

    subTab,
    setSubTab,
    universityFilter,
    setUniversityFilter,
    districtFilter,
    setDistrictFilter,
    skillFilter,
    setSkillFilter,
    pathwaySearch,
    setPathwaySearch,

    allPartnerships,
    filteredPartnerships,
    allSkills,
    selectedPartnership,
    selectedPartnershipId,
    setSelectedPartnershipId,
    drawerPartnership,
    setDrawerPartnershipId,

    savedStages,
    savedCount: Object.keys(savedStages).length,
    toggleSavePartnership,
    updateApplicationStage,

    compareIds,
    comparedPartnerships,
    toggleCompareId,
    clearCompareIds: () => setCompareIds([]),
    isCompareModalOpen,
    setIsCompareModalOpen,
    isAddPartnershipOpen,
    setIsAddPartnershipOpen,
    addPartnership,
  };
}
