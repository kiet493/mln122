import { NextResponse } from "next/server";
import { callAI } from "@/services/ai.service";

export const runtime = "nodejs";

const requestCounts = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 10;
const RATE_WINDOW = 60 * 1000;

interface SummarizeBody {
  title: string;
  content: string;
  keyTerms: string;
  userQuestion?: string;
}

export async function POST(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";
  const now = Date.now();

  const record = requestCounts.get(ip);
  if (record && now < record.resetAt && record.count >= RATE_LIMIT) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment." },
      { status: 429 }
    );
  }

  if (!record || now > record.resetAt) {
    requestCounts.set(ip, { count: 1, resetAt: now + RATE_WINDOW });
  } else {
    record.count++;
  }

  let body: SummarizeBody;
  try {
    body = (await req.json()) as SummarizeBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.content) {
    return NextResponse.json({ error: "Content is required" }, { status: 400 });
  }

  let prompt: string;

  if (body.userQuestion) {
    // AI Chat mode - answer user question about the chapter content
    prompt = `Bạn là trợ lý học tập chuyên về Kinh tế Chính trị Mác-Lênin. Hãy trả lời câu hỏi của người dùng dựa trên nội dung chương được cung cấp.

**Chương:** ${body.title}

**Nội dung chương:**
${body.content}

**Thuật ngữ trọng tâm:**
${body.keyTerms}

**Câu hỏi của người dùng:** ${body.userQuestion}

Yêu cầu:
- Trả lời BẰNG TIẾNG VIỆT, dùng Markdown
- Dựa vào nội dung chương để trả lời, không bịa đặt
- Giải thích rõ ràng, có thể dùng ví dụ
- Nếu câu hỏi nằm ngoài phạm vi chương, hãy nói rõ và gợi ý hướng trả lời`;
  } else {
    // Original summary mode
    prompt = `Hãy tóm tắt nội dung chương sau thành 5-7 điểm chính (bằng tiếng Việt, dùng Markdown):

**Chương:** ${body.title}

**Nội dung:**
${body.content}

**Thuật ngữ trọng tâm:**
${body.keyTerms}

Yêu cầu:
- Tóm tắt ngắn gọn, dễ nhớ
- Tập trung vào các khái niệm quan trọng nhất
- Có thể liệt kê thành bullet points`;
  }

  try {
    const result = await callAI({
      topic: body.title,
      question: prompt,
      level: "intermediate",
    });

    return NextResponse.json({
      summary: result.text,
      provider: result.provider,
      model: result.model,
    });
  } catch (err) {
    console.error("[summarize] AI error", err);
    const message = err instanceof Error ? err.message : "AI call failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
