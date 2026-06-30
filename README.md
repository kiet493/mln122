# MarxLens · MLN122 Study Companion

MarxLens là website hỗ trợ sinh viên học **Kinh tế Chính trị Mác - Lênin (MLN122)** với tính năng phân tích câu hỏi / tình huống bằng **Google Gemini**, kho lý thuyết, tình huống mẫu và không gian suy ngẫm cá nhân đồng bộ qua **Firebase**.

## Tính năng chính

- **Phân tích AI** - đặt câu hỏi, chọn chủ đề, mức độ và bối cảnh để Gemini sinh phân tích 4 phần.
- **Lý thuyết Mác - Lênin** - 5 chương trọng tâm cùng thuật ngữ định nghĩa.
- **Tình huống mẫu** - các case study gắn liền thực tiễn Việt Nam, mỗi cái đều có chủ đề, mức độ và gợi ý.
- **Dòng thời gian lịch sử** - 1848 đến 2026.
- **Suy ngẫm cá nhân** - ghi chép và lưu trên Firestore.
- **Đăng nhập** Firebase (email/password hoặc Google) để đồng bộ lịch sử phân tích và suy ngẫm.
- **Light/Dark** với Tailwind + shadcn-style components, Lucide React icons.

## Tech stack

- [Next.js 14](https://nextjs.org) App Router (RSC + Server Actions không bắt buộc)
- [TypeScript](https://www.typescriptlang.org/) 5.6
- [Tailwind CSS](https://tailwindcss.com/) 3.4
- [shadcn/ui](https://ui.shadcn.com/) (copy cục bộ dưới `components/ui/`)
- [Lucide React](https://lucide.dev/)
- [Zustand](https://github.com/pmndrs/zustand) cho state quản lý (analysis, auth, reflection)
- [Firebase](https://firebase.google.com/) - Auth + Firestore
- [Groq](https://console.groq.com) (llama-3.3-70b-versatile, primary) + [Google Gemini](https://ai.google.dev/) (fallback) qua REST thuần

## Cấu trúc thư mục

```text
marxlens/
├── app/
│   ├── page.tsx                  # Trang chủ
│   ├── analyze/page.tsx          # Phân tích AI
│   ├── cases/page.tsx            # Tình huống mẫu
│   ├── theory/page.tsx           # Lý thuyết (danh sách)
│   ├── theory/[slug]/page.tsx    # Chi tiết chương lý thuyết
│   ├── history/page.tsx          # Dòng thời gian lịch sử
│   ├── reflection/page.tsx       # Suy ngẫm cá nhân
│   ├── api/analyze/route.ts      # Endpoint gọi Gemini
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                       # shadcn-style components
│   ├── analyze/                  # AnalyzeWorkspace, ResultPanel, HistoryPanel
│   ├── reflection/               # ReflectionJournal, ReflectionPrompts
│   ├── common/                   # TopicCard, PageHero, Markdown, Toast...
│   └── layout/                   # Header, Footer, UserMenu, AuthBootstrap
├── services/
│   ├── ai.service.ts             # Unified AI service (Groq + Gemini)
│   ├── firestore.service.ts      # CRUD analyses, reflections
│   └── auth.service.ts           # Đăng nhập Firebase
├── lib/
│   ├── firebase.ts               # Khởi tạo Firebase client
│   ├── utils.ts                  # cn(), formatDate(), slugify...
│   └── constants.ts              # NAV_ITEMS, siteConfig
├── data/                         # topics, cases, theory, history, reflections
├── hooks/                        # useAnalyze, useCurrentUser, useAuthActions...
├── store/index.ts                # Zustand stores
├── types/index.ts                # Cấu trúc dữ liệu
└── public/                       # Static assets
```

## Bắt đầu

### 1. Cài dependencies

```bash
npm install
# hoặc pnpm install / yarn
```

### 2. Tạo project Firebase

1. Tạo project mới tại [console.firebase.google.com](https://console.firebase.google.com/).
2. Bật **Authentication**: bật provider *Email/Password* và *Google*.
3. Bật **Firestore** (chế độ test hoặc production tuỳ nhu cầu).
4. Tạo **Web app** và sao chép config.
5. (Tuỳ chọn) bật **Firebase Admin SDK** nếu muốn gọi từ phía server.

### 3. Tạo API key AI

**Khuyến nghị: Groq** (miễn phí, nhanh, không giới hạn quota)

1. Vào [console.groq.com/keys](https://console.groq.com/keys)
2. Tạo API key mới và copy.

**Fallback: Google Gemini**

1. Vào [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Tạo API key mới và copy.

### 4. Cấu hình `.env.local`

Copy `.env.example` sang `.env.local` và điền các giá trị:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...

# AI Provider (Groq khuyến nghị - nhanh, rẻ, không quota)
GROQ_API_KEY=gsk_...
GROQ_MODEL=llama-3.3-70b-versatile

# Gemini là fallback nếu Groq không có
GEMINI_API_KEY=...
GEMINI_MODEL=gemini-2.0-flash
```

### 5. Chạy dev

```bash
npm run dev
```

App chạy tại [http://localhost:3000](http://localhost:3000).

### 6. Build production

```bash
npm run build
npm start
```

## Firestore schema (gợi ý)

```text
users/
  {uid}/
    analyses/{analysisId} {
      userId: string
      topic: TopicKey
      question: string
      context?: string
      response: string
      createdAt: Timestamp
      durationMs?: number
      level?: "beginner" | "intermediate" | "advanced"
    }
    reflections/{reflectionId} {
      userId: string
      prompt: string
      content: string
      createdAt: Timestamp
    }
```

## API phân tích

`POST /api/analyze`

```json
{
  "topic": "gia-tri",
  "question": "Phân tích giá xăng theo quan điểm Mác - Lênin?",
  "context": "Bối cảnh bổ sung...",
  "level": "intermediate"
}
```

Trả về:

```json
{
  "response": "## 1. Khái niệm lý thuyết liên quan\n...",
  "topic": "gia-tri"
}
```

Endpoint `GET /api/analyze` mô tả schema và danh sách topic.

## Đóng góp

1. Fork dự án & tạo nhánh: `git checkout -b feat/my-feature`.
2. Commit & tạo Pull Request mô tả rõ thay đổi.

## License

MIT © MarxLens. Tài liệu tham khảo phục vụ học tập, không thay thế giáo trình chính thống.
