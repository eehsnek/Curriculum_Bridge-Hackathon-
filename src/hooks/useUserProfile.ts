"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { StudentStage, UserProfile, UserRole } from "@/types/curriculum";

/** Zero-auth storage key mandated by the onboarding spec. */
export const PROFILE_STORAGE_KEY = "curriculumBridge_profile";

export interface ProfileDraft {
  name?: string;
  role: UserRole;
  studentStage?: StudentStage;
  degreeId: string;
}

export interface UserProfileState {
  profile: UserProfile | null;
  isHydrated: boolean;
  isOnboardingOpen: boolean;
  openOnboarding: () => void;
  closeOnboarding: () => void;
  saveProfile: (draft: ProfileDraft) => UserProfile;
  updateProfileDegree: (degreeId: string) => void;
  resetProfile: () => void;
}

function sanitizeProfile(raw: unknown): UserProfile | null {
  if (!raw || typeof raw !== "object") return null;
  const candidate = raw as Record<string, unknown>;

  const role: UserRole | null =
    candidate.role === "faculty"
      ? "faculty"
      : candidate.role === "student"
        ? "student"
        : null;
  if (!role) return null;

  const name =
    typeof candidate.name === "string" && candidate.name.trim()
      ? candidate.name.trim().slice(0, 40)
      : undefined;

  const studentStage: StudentStage | undefined =
    candidate.studentStage === "early"
      ? "early"
      : candidate.studentStage === "senior"
        ? "senior"
        : undefined;

  return {
    ...(name ? { name } : {}),
    role,
    ...(role === "student" ? { studentStage: studentStage ?? "senior" } : {}),
    degreeId:
      typeof candidate.degreeId === "string" && candidate.degreeId.trim()
        ? candidate.degreeId
        : "cs-it",
    onboardedAt:
      typeof candidate.onboardedAt === "string"
        ? candidate.onboardedAt
        : new Date().toISOString(),
  };
}

export function useUserProfile(): UserProfileState {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const hasCheckedFirstVisit = useRef(false);

  // Hydrate the zero-auth profile from localStorage on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
      if (raw) setProfile(sanitizeProfile(JSON.parse(raw)));
    } catch {
      // Ignore storage access errors in private browsing
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // First visit (no profile) opens onboarding automatically, once
  useEffect(() => {
    if (!isHydrated || hasCheckedFirstVisit.current) return;
    hasCheckedFirstVisit.current = true;
    if (!profile) setIsOnboardingOpen(true);
  }, [isHydrated, profile]);

  // Persist whenever the profile changes (never persist a cleared profile)
  useEffect(() => {
    if (!isHydrated || !profile) return;
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile, isHydrated]);

  const saveProfile = useCallback((draft: ProfileDraft) => {
    const role = draft.role;
    const trimmedName = draft.name?.trim().slice(0, 40);
    const next: UserProfile = {
      ...(trimmedName ? { name: trimmedName } : {}),
      role,
      ...(role === "student"
        ? { studentStage: draft.studentStage ?? "senior" }
        : {}),
      degreeId: draft.degreeId || "cs-it",
      onboardedAt: new Date().toISOString(),
    };

    setProfile(next);
    setIsOnboardingOpen(false);
    return next;
  }, []);

  const updateProfileDegree = useCallback((degreeId: string) => {
    setProfile((prev) =>
      prev && prev.degreeId !== degreeId ? { ...prev, degreeId } : prev
    );
  }, []);

  const openOnboarding = useCallback(() => setIsOnboardingOpen(true), []);

  const closeOnboarding = useCallback(() => {
    // Never trap a first-time visitor without a profile
    if (!profile) return;
    setIsOnboardingOpen(false);
  }, [profile]);

  const resetProfile = useCallback(() => {
    setProfile(null);
    setIsOnboardingOpen(true);
    try {
      window.localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  return {
    profile,
    isHydrated,
    isOnboardingOpen,
    openOnboarding,
    closeOnboarding,
    saveProfile,
    updateProfileDegree,
    resetProfile,
  };
}
