import type { DegreeProgram, ExternalSource } from "@/types/curriculum";

/**
 * Normalizes a hostname by stripping leading "www." and lowercasing.
 */
export function normalizeHostname(host: string): string {
  return host.trim().toLowerCase().replace(/^www\./, "");
}

/**
 * Checks whether a given URL belongs strictly to one of the degree's allowedDomains
 * (exact match or subdomain match, HTTPS/HTTP only).
 */
export function isUrlWhitelisted(
  rawUrl: string,
  allowedDomains: string[]
): { valid: boolean; hostname: string | null } {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return { valid: false, hostname: null };
    }
    const host = normalizeHostname(parsed.hostname);
    const matched = allowedDomains.some((allowed) => {
      const normalizedAllowed = normalizeHostname(allowed);
      return host === normalizedAllowed || host.endsWith(`.${normalizedAllowed}`);
    });
    return { valid: matched, hostname: host };
  } catch {
    return { valid: false, hostname: null };
  }
}

/**
 * Enforces the degree's strict allowedDomains whitelist on an ExternalSource.
 * If the URL is malformed or outside allowedDomains, remaps it to the closest
 * curated whitelisted root source for the degree so zero hallucinated or
 * unverified domains ever reach the UI.
 */
export function enforceWhitelistedSource(
  candidate: Partial<ExternalSource> | undefined,
  degree: DegreeProgram,
  hintText = ""
): { source: ExternalSource; wasRemapped: boolean } {
  const verifiedDate = "Dec 2026";

  if (candidate?.url) {
    const check = isUrlWhitelisted(candidate.url, degree.allowedDomains);
    if (check.valid && check.hostname) {
      return {
        source: {
          label: candidate.label?.trim() || `${check.hostname} Primary Source`,
          url: candidate.url.trim(),
          domain: check.hostname,
          verifiedDate: candidate.verifiedDate?.trim() || verifiedDate,
        },
        wasRemapped: false,
      };
    }
  }

  // Pick closest curated fallback source by keyword overlap with label/domain/hint
  const haystack = `${candidate?.label ?? ""} ${candidate?.domain ?? ""} ${hintText}`.toLowerCase();
  const matchedFallback =
    degree.fallbackSources.find((src) => {
      const domainRoot = src.domain.split(".")[0];
      return (
        haystack.includes(domainRoot) ||
        src.label
          .toLowerCase()
          .split(/\s+/)
          .some((word) => word.length > 3 && haystack.includes(word))
      );
    }) ?? degree.fallbackSources[0];

  return {
    source: {
      ...matchedFallback,
      verifiedDate,
    },
    wasRemapped: true,
  };
}
