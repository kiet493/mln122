import { NextResponse } from "next/server";
import { callGemini } from "@/services/gemini.service";
import { TOPICS } from "@/data/topics";

export const runtime = "nodejs";

interface AnalyzeBody {
  topic?: string;
  question?: string;
  context?: string;
  level?: "beginner" | "intermediate" | "advanced";
}

const MAX_QUESTION_LENGTH = 2000;
const MAX_CONTEXT_LENGTH = 4000;

export async function POST(req: Request) {
  let body: AnalyzeBody;
  try {
    body = (await req.json()) as AnalyzeBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const topicKey = body.topic;
  const question = body.question?.trim();
  const context = body.context?.trim();
  const level = body.level ?? "intermediate";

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

  const topicMeta = TOPICS.find((t) => t.key === topicKey);
  const topicLabel = topicMeta?.label ?? topicKey ?? "Tổng quát";

  try {
    const response = await callGemini({
      topic: topicLabel,
      question,
      context,
      level,
    });
    return NextResponse.json({ response, topic: topicMeta?.key ?? null });
  } catch (err) {
    console.error("[analyze] Gemini error", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gemini call failed" },
      { status: 500 },
    );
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
