import { NextResponse } from "next/server";
import { sanitizeInput } from "@/lib/security";

interface CommunityReflection {
  id: string;
  authorName: string;
  prompt: string;
  content: string;
  createdAt: number;
  likes: number;
}

// In-memory store (use a real database in production)
const reflections: CommunityReflection[] = [
  {
    id: "demo-1",
    authorName: "Sinh viên CTCT1",
    prompt: "Tại sao giá trị thặng dư lại quan trọng trong CNTB?",
    content: "Giá trị thặng dư là nguồn lợi nhuận của nhà tư bản. Nhà tư bản bóc lột lao động bằng cách trả công cho sức lao động thấp hơn giá trị mà lao động tạo ra. Điều này giải thích bản chất bóc lột của CNTB.",
    createdAt: Date.now() - 86400000,
    likes: 12,
  },
  {
    id: "demo-2",
    authorName: "SV Kinh tế",
    prompt: "Quan điểm của Marx về kinh tế thị trường?",
    content: "Marx thừa nhận vai trò của thị trường trong phân bổ nguồn lực, nhưng ông cho rằng thị trường tự do dẫn đến bất bình đẳng ngày càng tăng. Hệ thống kinh tế thị trường định hướng XHCN ở Việt Nam là sự kết hợp giữa cơ chế thị trường và vai trò quản lý của nhà nước.",
    createdAt: Date.now() - 172800000,
    likes: 8,
  },
];

export async function GET() {
  return NextResponse.json({ reflections });
}

export async function POST(req: Request) {
  let body: { authorName?: string; prompt?: string; content?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const authorName = sanitizeInput(body.authorName?.trim() ?? "Anonymous");
  const prompt = sanitizeInput(body.prompt?.trim() ?? "");
  const content = sanitizeInput(body.content?.trim() ?? "");

  if (!content || content.length < 10) {
    return NextResponse.json({ error: "Nội dung quá ngắn" }, { status: 400 });
  }

  if (content.length > 2000) {
    return NextResponse.json({ error: "Nội dung quá dài (tối đa 2000 ký tự)" }, { status: 400 });
  }

  const reflection: CommunityReflection = {
    id: `ref-${Date.now()}`,
    authorName,
    prompt,
    content,
    createdAt: Date.now(),
    likes: 0,
  };

  reflections.unshift(reflection);
  return NextResponse.json({ reflection }, { status: 201 });
}
