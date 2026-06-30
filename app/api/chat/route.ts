import { NextResponse } from "next/server";
import { callAI } from "@/services/ai.service";

export const runtime = "nodejs";

const requestCounts = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 20;
const RATE_WINDOW = 60 * 1000;

interface ChatBody {
  title: string;
  content: string;
  keyTerms: string;
  question: string;
}

export async function POST(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";
  const now = Date.now();

  const record = requestCounts.get(ip);
  if (record && now < record.resetAt && record.count >= RATE_LIMIT) {
    return NextResponse.json(
      { error: "Quá nhiều yêu cầu. Vui lòng chờ một chút." },
      { status: 429 }
    );
  }

  if (!record || now > record.resetAt) {
    requestCounts.set(ip, { count: 1, resetAt: now + RATE_WINDOW });
  } else {
    record.count++;
  }

  let body: ChatBody;
  try {
    body = (await req.json()) as ChatBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.question?.trim()) {
    return NextResponse.json({ error: "Câu hỏi không được trống" }, { status: 400 });
  }

  const prompt = `Bạn là gia sư riêng của sinh viên, giảng dạy môn Kinh tế Chính trị Mác-Lênin (MLN122).

## NỘI DUNG CHƯƠNG
**Chương:** ${body.title}

**Nội dung:**
${body.content}

**Thuật ngữ:**
${body.keyTerms}

## CÂU HỎI
${body.question}

## YÊU CẦU TRẢ LỜI
LUÔN trả lời theo format SAU (dùng Markdown):

🚀 5 MINUTES BEFORE THE EXAM

✅ **Things to Remember**
(List 3-5 điểm quan trọng nhất, dùng bullet points, **bold** từ khóa)

---

🧠 **Quick Explanation**
(2-3 câu ngắn giải thích, dễ hiểu, tránh textbook)

---

📌 **Example**
(1 ví dụ thực tế Việt Nam hoặc ví dụ đời thường)

---

⚠️ **Common Mistakes**
(List 2-3 lỗi sai thường gặp và cách tránh)

---

🎯 **Memory Trick**
(1 mnemonic, acronym, hoặc câu nhớ dễ)

---

📝 **30-Second Summary**
(3-5 bullet points cuối cùng ôn nhanh)

---

## LƯU Ý
- Trả lời NGẮN GỌN, tối đa 15-20 dòng total
- Dùng bullet points THAY vì đoạn văn dài
- **Bold** từ khóa quan trọng
- Nếu câu hỏi đơn giản, có thể bỏ bớt section không cần thiết
- Ngôn ngữ thân thiện như đang nói chuyện với bạn`;

  try {
    const result = await callAI({
      topic: body.title,
      question: prompt,
      level: "intermediate",
    });

    return NextResponse.json({
      answer: result.text,
      provider: result.provider,
      model: result.model,
    });
  } catch (err) {
    console.error("[chat] AI error", err);
    const message = err instanceof Error ? err.message : "AI call failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
