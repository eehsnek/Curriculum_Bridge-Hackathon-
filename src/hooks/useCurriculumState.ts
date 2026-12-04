"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { DEGREE_PROGRAMS, getDegreeById } from "@/data/degrees";
import type {
  AnchorTag,
  CurriculumPair,
  DegreeProgram,
  FrontierTag,
} from "@/types/curriculum";

const STORAGE_KEY = "curriculum-bridge:custom-pairs:v1";

type CustomPairsByDegree = Record<string, CurriculumPair[]>;

export interface CurriculumState {
  degrees: DegreeProgram[];
  activeDegree: DegreeProgram;
  activeDegreeId: string;
  setActiveDegreeId: (id: string) => void;

  selectedAnchorTag: AnchorTag | "ALL";
  setSelectedAnchorTag: (tag: AnchorTag | "ALL") => void;
  selectedFrontierTag: FrontierTag | "ALL";
  setSelectedFrontierTag: (tag: FrontierTag | "ALL") => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  clearFilters: () => void;
  hasActiveFilters: boolean;

  allPairsForDegree: CurriculumPair[];
  filteredPairs: CurriculumPair[];
  customPairsCount: number;

  addSyllabusPairs: (degreeId: string, newPairs: CurriculumPair[]) => void;
  resetCustomPairsForActiveDegree: () => void;
  lastUploadNotice: string | null;
  setLastUploadNotice: (notice: string | null) => void;

  selectedPair: CurriculumPair | null;
  setSelectedPair: (pair: CurriculumPair | null) => void;
  isUploadModalOpen: boolean;
  setIsUploadModalOpen: (open: boolean) => void;
}

export function useCurriculumState(): CurriculumState {
  const [activeDegreeId, setActiveDegreeIdState] = useState<string>(
    DEGREE_PROGRAMS[0].id
  );
  const [selectedAnchorTag, setSelectedAnchorTag] = useState<AnchorTag | "ALL">(
    "ALL"
  );
  const [selectedFrontierTag, setSelectedFrontierTag] = useState<
    FrontierTag | "ALL"
  >("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [customPairsByDegree, setCustomPairsByDegree] =
    useState<CustomPairsByDegree>({});
  const [hasHydratedStorage, setHasHydratedStorage] = useState(false);

  const [selectedPair, setSelectedPair] = useState<CurriculumPair | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [lastUploadNotice, setLastUploadNotice] = useState<string | null>(null);

  // Hydrate custom P1 syllabus pairs from localStorage on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CustomPairsByDegree;
        if (parsed && typeof parsed === "object") {
          setCustomPairsByDegree(parsed);
        }
      }
    } catch {
      // Ignore storage access errors in private browsing
    } finally {
      setHasHydratedStorage(true);
    }
  }, []);

  // Persist custom syllabus pairs whenever updated
  useEffect(() => {
    if (!hasHydratedStorage) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(customPairsByDegree)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [customPairsByDegree, hasHydratedStorage]);

  const activeDegree = useMemo(
    () => getDegreeById(activeDegreeId),
    [activeDegreeId]
  );

  const setActiveDegreeId = useCallback((id: string) => {
    setActiveDegreeIdState(id);
    setSelectedAnchorTag("ALL");
    setSelectedFrontierTag("ALL");
    setSearchQuery("");
    setSelectedPair(null);
    setLastUploadNotice(null);
  }, []);

  const customPairsForDegree = useMemo(
    () => customPairsByDegree[activeDegree.id] ?? [],
    [customPairsByDegree, activeDegree.id]
  );

  // Prepend P1 uploaded syllabus pairs ahead of curated preset pairs
  const allPairsForDegree = useMemo(
    () => [...customPairsForDegree, ...activeDegree.pairs],
    [customPairsForDegree, activeDegree.pairs]
  );

  const filteredPairs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allPairsForDegree.filter((pair) => {
      if (
        selectedAnchorTag !== "ALL" &&
        pair.anchor.tag !== selectedAnchorTag
      ) {
        return false;
      }
      if (
        selectedFrontierTag !== "ALL" &&
        pair.frontier.tag !== selectedFrontierTag
      ) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        pair.anchor.subject,
        pair.anchor.summary,
        pair.anchor.tag,
        pair.anchor.source.domain,
        pair.frontier.topic,
        pair.frontier.summary,
        pair.frontier.tag,
        pair.frontier.source.domain,
        pair.syllabusLabel ?? "",
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [allPairsForDegree, selectedAnchorTag, selectedFrontierTag, searchQuery]);

  const hasActiveFilters =
    selectedAnchorTag !== "ALL" ||
    selectedFrontierTag !== "ALL" ||
    searchQuery.trim().length > 0;

  const clearFilters = useCallback(() => {
    setSelectedAnchorTag("ALL");
    setSelectedFrontierTag("ALL");
    setSearchQuery("");
  }, []);

  const addSyllabusPairs = useCallback(
    (degreeId: string, newPairs: CurriculumPair[]) => {
      setCustomPairsByDegree((prev) => ({
        ...prev,
        [degreeId]: [...newPairs, ...(prev[degreeId] ?? [])],
      }));
    },
    []
  );

  const resetCustomPairsForActiveDegree = useCallback(() => {
    setCustomPairsByDegree((prev) => {
      const next = { ...prev };
      delete next[activeDegree.id];
      return next;
    });
    setLastUploadNotice(null);
  }, [activeDegree.id]);

  return {
    degrees: DEGREE_PROGRAMS,
    activeDegree,
    activeDegreeId: activeDegree.id,
    setActiveDegreeId,

    selectedAnchorTag,
    setSelectedAnchorTag,
    selectedFrontierTag,
    setSelectedFrontierTag,
    searchQuery,
    setSearchQuery,
    clearFilters,
    hasActiveFilters,

    allPairsForDegree,
    filteredPairs,
    customPairsCount: customPairsForDegree.length,

    addSyllabusPairs,
    resetCustomPairsForActiveDegree,
    lastUploadNotice,
    setLastUploadNotice,

    selectedPair,
    setSelectedPair,
    isUploadModalOpen,
    setIsUploadModalOpen,
  };
}
