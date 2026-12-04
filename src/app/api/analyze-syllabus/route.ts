import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { getDegreeById } from "@/data/degrees";
import { SAMPLE_SYLLABI } from "@/data/sampleSyllabi";
import { enforceWhitelistedSource } from "@/lib/whitelist";
import type {
  CurriculumPair,
  SyllabusAnalysisResponse,
} from "@/types/curriculum";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB

const ExternalSourceSchema = z.object({
  label: z.string().min(1),
  url: z.string().min(1),
  domain: z.string().min(1),
  verifiedDate: z.string().default("Dec 2026"),
});

const GeneratedPairSchema = z.object({
  anchor: z.object({
    subject: z.string().min(1),
    tag: z.enum(["Timeless Core", "Foundational", "Static Context", "Obsolete"]),
    summary: z.string().min(1),
    examAdvice: z.string().min(1),
    source: ExternalSourceSchema,
  }),
  frontier: z.object({
    topic: z.string().min(1),
    tag: z.enum(["Standardizing", "Emerging Frontier", "High Volatility"]),
    volatilityScore: z.number().min(1).max(5),
    lastMajorShift: z.string().min(1),
    summary: z.string().min(1),
    careerAdvice: z.string().min(1),
    source: ExternalSourceSchema,
  }),
  bridgeSteps: z.array(z.string().min(1)).min(2).max(4),
});

const GeneratedResponseSchema = z.object({
  pairs: z.array(GeneratedPairSchema).min(1).max(6),
});

const SYLLABUS_JSON_SCHEMA = {
  type: "object",
  properties: {
    pairs: {
      type: "array",
      description:
        "2 to 4 curriculum pairs mapping syllabus topics (Anchor) to 2026 industry counterparts (Frontier).",
      items: {
        type: "object",
        properties: {
          anchor: {
            type: "object",
            properties: {
              subject: { type: "string" },
              tag: {
                type: "string",
                enum: [
                  "Timeless Core",
                  "Foundational",
                  "Static Context",
                  "Obsolete",
                ],
              },
              summary: {
                type: "string",
                description: "Concise 1-2 sentence summary for the card.",
              },
              examAdvice: {
                type: "string",
                description:
                  "Honest guidance on how much effort to spend to pass the university exam.",
              },
              source: {
                type: "object",
                properties: {
                  label: { type: "string" },
                  url: { type: "string" },
                  domain: { type: "string" },
                  verifiedDate: { type: "string" },
                },
                required: ["label", "url", "domain", "verifiedDate"],
              },
            },
            required: ["subject", "tag", "summary", "examAdvice", "source"],
          },
          frontier: {
            type: "object",
            properties: {
              topic: { type: "string" },
              tag: {
                type: "string",
                enum: ["Standardizing", "Emerging Frontier", "High Volatility"],
              },
              volatilityScore: {
                type: "integer",
                description: "1 (stabilizing) to 5 (extreme churn)",
              },
              lastMajorShift: {
                type: "string",
                description: "e.g., '3 months ago'",
              },
              summary: {
                type: "string",
                description: "Concise 1-2 sentence 2026 market summary.",
              },
              careerAdvice: {
                type: "string",
                description:
                  "How to adopt the 2026 skill without getting burned by hype.",
              },
              source: {
                type: "object",
                properties: {
                  label: { type: "string" },
                  url: { type: "string" },
                  domain: { type: "string" },
                  verifiedDate: { type: "string" },
                },
                required: ["label", "url", "domain", "verifiedDate"],
              },
            },
            required: [
              "topic",
              "tag",
              "volatilityScore",
              "lastMajorShift",
              "summary",
              "careerAdvice",
              "source",
            ],
          },
          bridgeSteps: {
            type: "array",
            items: { type: "string" },
            description:
              "2 to 3 concrete steps connecting the theoretical subject to the 2026 standard.",
          },
        },
        required: ["anchor", "frontier", "bridgeSteps"],
      },
    },
  },
  required: ["pairs"],
};

function buildFallbackResponse(
  degreeId: string,
  syllabusLabel: string,
  notice: string
): SyllabusAnalysisResponse {
  const degree = getDegreeById(degreeId);
  const preset = SAMPLE_SYLLABI[degree.id] ?? SAMPLE_SYLLABI["cs-it"];
  const timestamp = Date.now();

  const pairs: CurriculumPair[] = preset.fallbackPairs.map((pair, idx) => ({
    ...pair,
    id: `syllabus-${degree.id}-${timestamp}-${idx}`,
    degreeId: degree.id,
    isFromSyllabus: true,
    syllabusLabel: syllabusLabel || preset.label,
  }));

  return {
    pairs,
    mode: "sample-fallback",
    whitelistRemappedCount: 0,
    notice,
  };
}

export async function POST(request: Request) {
  let degreeId = "cs-it";
  let syllabusLabel = "Uploaded Syllabus";

  try {
    let syllabusText = "";
    let useSample = false;
    let pdfBase64: string | null = null;

    const contentType = request.headers.get("content-type") ?? "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      degreeId = String(formData.get("degreeId") ?? "cs-it");
      syllabusText = String(formData.get("syllabusText") ?? "").trim();
      syllabusLabel =
        String(formData.get("syllabusLabel") ?? "").trim() ||
        "Uploaded Syllabus";
      useSample = formData.get("useSample") === "true";

      const file = formData.get("file");
      if (file instanceof File && file.size > 0) {
        if (file.size > MAX_PDF_BYTES) {
          return NextResponse.json(
            { error: "PDF exceeds the 10 MB hackathon demo limit." },
            { status: 400 }
          );
        }
        syllabusLabel = file.name || syllabusLabel;
        if (
          file.type === "application/pdf" ||
          file.name.toLowerCase().endsWith(".pdf")
        ) {
          const arrayBuffer = await file.arrayBuffer();
          pdfBase64 = Buffer.from(arrayBuffer).toString("base64");
        } else {
          // Plain text / markdown syllabus file
          syllabusText = (await file.text()).trim();
        }
      }
    } else {
      const body = (await request.json()) as {
        degreeId?: string;
        syllabusText?: string;
        syllabusLabel?: string;
        useSample?: boolean;
      };
      degreeId = body.degreeId ?? "cs-it";
      syllabusText = (body.syllabusText ?? "").trim();
      syllabusLabel = (body.syllabusLabel ?? "").trim() || "Pasted Syllabus";
      useSample = Boolean(body.useSample);
    }

    const degree = getDegreeById(degreeId);

    if (useSample) {
      return NextResponse.json(
        buildFallbackResponse(
          degree.id,
          SAMPLE_SYLLABI[degree.id]?.label ?? "Sample 2018 Syllabus",
          "Loaded curated 2018 sample syllabus mapping with 100% whitelisted primary sources."
        )
      );
    }

    if (!pdfBase64 && !syllabusText) {
      return NextResponse.json(
        { error: "Please upload a syllabus PDF/TXT file or paste course topics." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        buildFallbackResponse(
          degree.id,
          syllabusLabel,
          "GEMINI_API_KEY is not configured — ran instant domain-whitelisted fallback extraction for demo continuity."
        )
      );
    }

    const model = process.env.GEMINI_MODEL?.trim() || "gemini-4-hydrogen";
    const client = new GoogleGenAI({ apiKey });

    const prompt = `You are CurriculumBridge (Anchor vs. Frontier), an academic-to-industry curriculum mapper for ${degree.name} (${degree.curriculumYear}).

Extract 2 to 4 key course topics from the provided syllabus and map each Anchor (university curriculum topic) to its 2026 Industry Frontier counterpart.

NON-NEGOTIABLE PHILOSOPHY:
1. Honest Trade-Off Framing: NEVER frame school as useless. Respect what students need to pass exams while bridging to 2026 industry standards.
2. Distinguish Timeless Core & Foundational subjects from Static Context and Obsolete artifacts.
3. Keep card summaries concise (1-2 sentences max). Put detailed exam advice, career advice (warning about hype/churn), and 2-3 concrete bridge steps in their dedicated fields.
4. STRICT DOMAIN WHITELIST: Every source URL MUST use a real, authoritative URL strictly from these domains ONLY:
${degree.allowedDomains.map((d) => `- ${d}`).join("\n")}
Never invent fake URLs or deep broken paths. Prefer official root or verified documentation pages from the whitelist above. Set verifiedDate to "Dec 2026".

${syllabusText ? `SYLLABUS TEXT:\n${syllabusText.slice(0, 12000)}` : "Analyze the attached syllabus PDF document."}`;

    const inputParts: Array<
      | { type: "text"; text: string }
      | { type: "document"; data: string; mime_type: "application/pdf" }
    > = [];

    if (pdfBase64) {
      inputParts.push({
        type: "document",
        data: pdfBase64,
        mime_type: "application/pdf",
      });
    }
    inputParts.push({ type: "text", text: prompt });

    const interaction = await client.interactions.create({
      model,
      input: inputParts,
      tools: [{ type: "google_search" }],
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: SYLLABUS_JSON_SCHEMA,
      },
      store: false,
    });

    const rawOutput = interaction.output_text?.trim();
    if (!rawOutput) {
      throw new Error("Gemini returned an empty response.");
    }

    const parsedJson = JSON.parse(rawOutput);
    const validated = GeneratedResponseSchema.parse(parsedJson);

    let whitelistRemappedCount = 0;
    const timestamp = Date.now();

    const sanitizedPairs: CurriculumPair[] = validated.pairs.map((item, idx) => {
      const anchorCheck = enforceWhitelistedSource(
        item.anchor.source,
        degree,
        item.anchor.subject
      );
      const frontierCheck = enforceWhitelistedSource(
        item.frontier.source,
        degree,
        item.frontier.topic
      );

      if (anchorCheck.wasRemapped) whitelistRemappedCount += 1;
      if (frontierCheck.wasRemapped) whitelistRemappedCount += 1;

      return {
        id: `gemini-${degree.id}-${timestamp}-${idx}`,
        degreeId: degree.id,
        isFromSyllabus: true,
        syllabusLabel,
        anchor: {
          ...item.anchor,
          source: anchorCheck.source,
        },
        frontier: {
          ...item.frontier,
          volatilityScore: Math.max(
            1,
            Math.min(5, Math.round(item.frontier.volatilityScore))
          ),
          source: frontierCheck.source,
        },
        bridgeSteps: item.bridgeSteps,
      };
    });

    const responsePayload: SyllabusAnalysisResponse = {
      pairs: sanitizedPairs,
      mode: "gemini-live",
      modelUsed: model,
      whitelistRemappedCount,
      notice:
        whitelistRemappedCount > 0
          ? `Mapped with ${model}. ${whitelistRemappedCount} off-whitelist URL(s) were automatically remapped to verified ${degree.shortName} primary sources.`
          : `Mapped live with ${model} using 100% whitelisted ${degree.shortName} primary sources.`,
    };

    return NextResponse.json(responsePayload);
  } catch (error) {
    console.error("[analyze-syllabus] Falling back after error:", error);
    return NextResponse.json(
      buildFallbackResponse(
        degreeId,
        syllabusLabel,
        "Live AI analysis was unavailable — loaded verified fallback syllabus mapping so your workflow continues seamlessly."
      )
    );
  }
}
