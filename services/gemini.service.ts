import type { AnalysisResult, ReflectionNote } from "@/types";

interface GeminiPayload {
  topic: string;
  question: string;
  context?: string;
  level?: string;
}

const PROMPT_TEMPLATE = `Bạn là một trợ lý học tập chuyên về Kinh tế Chính trị Mác-Lênin (MLN122).
Hãy phân tích câu hỏi/tình huống của sinh viên theo cấu trúc sau (bằng tiếng Việt, dùng Markdown):

## 1. Khái niệm lý thuyết liên quan
## 2. Phân tích theo quan điểm Mác-Lênin
## 3. Liên hệ thực tiễn Việt Nam / quốc tế
## 4. Kết luận & gợi ý tự học

Chủ đề: {{topic}}
Cấp độ: {{level}}
Câu hỏi: {{question}}
Bối cảnh bổ sung: {{context}}
`;

export async function callGemini(payload: GeminiPayload): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL ?? "gemini-2.0-flash";

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const prompt = PROMPT_TEMPLATE.replace("{{topic}}", payload.topic)
    .replace("{{level}}", payload.level ?? "intermediate")
    .replace("{{question}}", payload.question)
    .replace("{{context}}", payload.context ?? "(không có)");

  const url = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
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

  return text.trim();
}

export type { GeminiPayload, AnalysisResult, ReflectionNote };
