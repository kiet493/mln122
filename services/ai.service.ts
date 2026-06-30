/**
 * AI Service - Unified interface for multiple AI providers
 * Currently supports: Groq (primary), Gemini (fallback)
 * 
 * Usage:
 * - Set GROQ_API_KEY for Groq (recommended - faster, cheaper)
 * - Set GEMINI_API_KEY as fallback
 * - AI_PROVIDER can be "groq" or "gemini" (auto-detect if not set)
 */

import type { AnalysisResult, ReflectionNote } from "@/types";

// ============================================================================
// Types
// ============================================================================

export interface AIPayload {
  topic: string;
  question: string;
  context?: string;
  level?: string;
}

export type AIProvider = "groq" | "gemini";

interface AIResponse {
  text: string;
  provider: AIProvider;
  model?: string;
}

// ============================================================================
// Prompt Template - MLN122 specific
// ============================================================================

const SYSTEM_PROMPT = `Bạn là một trợ lý học tập chuyên về Kinh tế Chính trị Mác-Lênin (MLN122) cho sinh viên đại học Việt Nam.

**Nguyên tắc quan trọng:**
- Trả lời BẰNG TIẾNG VIỆT, dùng định dạng Markdown
- Sử dụng thuật ngữ chuyên ngành chính xác: giá trị thặng dư, tư bản, lao động thặng dư, phương thức sản xuất, v.v.
- Kết hợp lý thuyết với thực tiễn Việt Nam và quốc tế
- Giải thích rõ ràng, phù hợp với cấp độ người học
- KHÔNG bịa đặt số liệu cụ thể (nếu cần dùng, ghi rõ "theo số liệu chính thức...")`;

const PROMPT_TEMPLATE = `Hãy phân tích câu hỏi/tình huống sau theo cấu trúc 4 phần (bằng tiếng Việt, dùng Markdown):

## 1. Khái niệm lý thuyết liên quan
- Giải thích các khái niệm cốt lõi từ Kinh tế Chính trị Mác-Lênin
- Trình bày ngắn gọn nhưng đầy đủ ý chính

## 2. Phân tích theo quan điểm Mác-Lênin
- Vận dụng các nguyên lý, quy luật kinh tế đã học
- Phân tích bản chất, mâu thuẫn (nếu có)
- So sánh với quan điểm tư sản (nếu phù hợp)

## 3. Liên hệ thực tiễn Việt Nam / quốc tế
- Ví dụ cụ thể từ Việt Nam (chính sách, thực trạng)
- Ví dụ quốc tế có liên quan
- Chỉ ra xu hướng, bài học kinh nghiệm

## 4. Kết luận & gợi ý tự học
- Tóm tắt quan điểm chính (2-3 câu)
- Gợi ý tài liệu, cách học hiệu quả
- Câu hỏi ôn tập gợi ý (nếu phù hợp)

---
**Thông tin câu hỏi:**
- **Chủ đề:** {{topic}}
- **Cấp độ:** {{level}}
- **Câu hỏi:** {{question}}
- **Bối cảnh bổ sung:** {{context}}`;

function buildPrompt(payload: AIPayload): string {
  return PROMPT_TEMPLATE.replace("{{topic}}", payload.topic)
    .replace("{{level}}", payload.level ?? "intermediate")
    .replace("{{question}}", payload.question)
    .replace("{{context}}", payload.context ?? "(không có)");
}

// ============================================================================
// Provider Selection
// ============================================================================

function detectProvider(): AIProvider {
  const provider = process.env.AI_PROVIDER?.toLowerCase();
  if (provider === "groq" || provider === "gemini") {
    return provider;
  }
  // Auto-detect: prefer Groq if available
  if (process.env.GROQ_API_KEY) {
    return "groq";
  }
  if (process.env.GEMINI_API_KEY) {
    return "gemini";
  }
  throw new Error("No AI provider configured. Set GROQ_API_KEY or GEMINI_API_KEY");
}

// ============================================================================
// Groq Implementation
// ============================================================================

async function callGroq(payload: AIPayload): Promise<AIResponse> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY is not configured");
  }

  const model = process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile";
  const prompt = buildPrompt(payload);

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2048,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Groq request failed: ${response.status} - ${error}`);
  }

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
    model?: string;
  };

  const text = data.choices?.[0]?.message?.content ?? "";

  return {
    text: text.trim(),
    provider: "groq",
    model: data.model ?? model,
  };
}

// ============================================================================
// Gemini Implementation
// ============================================================================

async function callGemini(payload: AIPayload): Promise<AIResponse> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const model = process.env.GEMINI_MODEL ?? "gemini-2.0-flash";
  const prompt = buildPrompt(payload);
  const url = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        topP: 0.9,
        maxOutputTokens: 2048,
      },
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Gemini request failed: ${response.status} - ${text}`);
  }

  const data = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };

  const text =
    data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";

  return {
    text: text.trim(),
    provider: "gemini",
    model,
  };
}

// ============================================================================
// Main API Function
// ============================================================================

/**
 * Call AI with automatic provider detection
 * Priority: GROQ_API_KEY > GEMINI_API_KEY
 */
export interface AIResult {
  text: string;
  provider: AIProvider;
  model: string;
}

export async function callAI(payload: AIPayload): Promise<AIResult> {
  const provider = detectProvider();

  if (provider === "groq") {
    const result = await callGroq(payload);
    console.log(`[AI] Using Groq (${result.model})`);
    return { text: result.text, provider: "groq", model: result.model ?? "llama-3.3-70b-versatile" };
  }

  const result = await callGemini(payload);
  console.log(`[AI] Using Gemini (${result.model})`);
  return { text: result.text, provider: "gemini", model: result.model ?? "gemini-2.0-flash" };
}

/**
 * Call specific provider explicitly
 */
export async function callSpecificProvider(
  provider: AIProvider,
  payload: AIPayload
): Promise<string> {
  if (provider === "groq") {
    return (await callGroq(payload)).text;
  }
  return (await callGemini(payload)).text;
}
