import { NextResponse } from "next/server";
import { callAI } from "@/services/ai.service";
import { TOPICS } from "@/data/topics";
import { sanitizeInput } from "@/lib/security";

export const runtime = "nodejs";

interface AnalyzeBody {
  topic?: string;
  question?: string;
  context?: string;
  level?: "beginner" | "intermediate" | "advanced";
}

const MAX_QUESTION_LENGTH = 2000;
const MAX_CONTEXT_LENGTH = 4000;

// Simple in-memory rate limiter (use Redis in production)
const requestCounts = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 10; // requests
const RATE_WINDOW = 60 * 1000; // per minute

function getRateLimitKey(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";
  return ip;
}

function checkRateLimit(req: Request): { allowed: boolean; remaining: number; resetIn: number } {
  const key = getRateLimitKey(req);
  const now = Date.now();
  const record = requestCounts.get(key);

  if (!record || now > record.resetAt) {
    requestCounts.set(key, { count: 1, resetAt: now + RATE_WINDOW });
    return { allowed: true, remaining: RATE_LIMIT - 1, resetIn: RATE_WINDOW };
  }

  if (record.count >= RATE_LIMIT) {
    return { allowed: false, remaining: 0, resetIn: record.resetAt - now };
  }

  record.count++;
  return { allowed: true, remaining: RATE_LIMIT - record.count, resetIn: record.resetAt - now };
}

// Simple response cache (use Redis in production)
const responseCache = new Map<string, { response: string; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

function getCacheKey(body: AnalyzeBody): string {
  return `${body.topic ?? ""}|${body.question ?? ""}|${body.context ?? ""}|${body.level ?? "intermediate"}`;
}

function getCachedResponse(key: string): string | null {
  const cached = responseCache.get(key);
  if (!cached) return null;
  if (Date.now() - cached.timestamp > CACHE_TTL) {
    responseCache.delete(key);
    return null;
  }
  return cached.response;
}

export async function POST(req: Request) {
  // Rate limiting
  const rateLimit = checkRateLimit(req);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: "Too many requests. Please wait a moment.",
        retryAfter: Math.ceil(rateLimit.resetIn / 1000),
      },
      { status: 429, headers: { "Retry-After": String(Math.ceil(rateLimit.resetIn / 1000)) } },
    );
  }

  let body: AnalyzeBody;
  try {
    body = (await req.json()) as AnalyzeBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const topicKey = body.topic;
  const question = sanitizeInput(body.question?.trim() ?? "");
  const context = sanitizeInput(body.context?.trim() ?? "");
  const level = (body.level && ["beginner", "intermediate", "advanced"].includes(body.level))
    ? body.level
    : "intermediate";

  if (!question) {
    return NextResponse.json({ error: "Question is required" }, { status: 400 });
  }
  if (question.length > MAX_QUESTION_LENGTH) {
    return NextResponse.json(
      { error: `Question exceeds ${MAX_QUESTION_LENGTH} characters` },
      { status: 400 },
    );
  }
  if (context && context.length > MAX_CONTEXT_LENGTH) {
    return NextResponse.json(
      { error: `Context exceeds ${MAX_CONTEXT_LENGTH} characters` },
      { status: 400 },
    );
  }

  // Check cache
  const cacheKey = getCacheKey(body);
  const cachedResponse = getCachedResponse(cacheKey);
  if (cachedResponse) {
    return NextResponse.json({
      response: cachedResponse,
      topic: TOPICS.find((t) => t.key === topicKey)?.key ?? null,
      provider: "cache",
      model: "cached",
      cached: true,
    });
  }

  const topicMeta = TOPICS.find((t) => t.key === topicKey);
  const topicLabel = topicMeta?.label ?? topicKey ?? "Tổng quát";

  try {
    const result = await callAI({
      topic: topicLabel,
      question,
      context,
      level,
    });

    // Cache the response
    responseCache.set(cacheKey, { response: result.text, timestamp: Date.now() });

    return NextResponse.json({
      response: result.text,
      topic: topicMeta?.key ?? null,
      provider: result.provider,
      model: result.model,
    });
  } catch (err) {
    console.error("[analyze] AI error", err);
    const message = err instanceof Error ? err.message : "AI call failed";
    const errorResponse: { error: string; retryable?: boolean } = { error: message };

    if (message.includes("429") || message.includes("quota") || message.includes("RESOURCE_EXHAUSTED")) {
      errorResponse.error = "API quota exceeded. Please try again in a few minutes.";
      errorResponse.retryable = true;
    } else if (message.includes("fetch failed") || message.includes("network")) {
      errorResponse.error = "Network error. Please check your internet connection.";
      errorResponse.retryable = true;
    }

    return NextResponse.json(errorResponse, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    status: "ok",
    endpoint: "/api/analyze",
    method: "POST",
    schema: {
      topic: "string (TopicKey)",
      question: "string (required, <=2000 chars)",
      context: "string (<=4000 chars)",
      level: "beginner | intermediate | advanced",
    },
    topics: TOPICS.map((t) => ({ key: t.key, label: t.label })),
  });
}
