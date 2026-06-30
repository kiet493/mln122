import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  BookOpen,
  Brain,
  Compass,
  History,
  NotebookPen,
  ShieldCheck,
  Users,
  BookMarked,
  Target,
  Flame,
  Bookmark,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TopicGrid } from "@/components/common/topic-grid";
import { CASES } from "@/data/cases";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Phân tích AI tức thì",
    description:
      "Câu trả lời có cấu trúc theo 4 phần cho mỗi tình huống MLN122.",
  },
  {
    icon: BookMarked,
    title: "Quiz & Flashcards",
    description:
      "Ôn tập với câu hỏi trắc nghiệm theo chương và flashcards cho các khái niệm quan trọng.",
  },
  {
    icon: BookOpen,
    title: "Lý thuyết chuẩn hoá",
    description:
      "Các chương Mác - Lênin được hệ thống hoá kèm thuật ngữ - định nghĩa.",
  },
  {
    icon: Target,
    title: "Theo dõi tiến độ",
    description:
      "Streak học tập, đánh dấu chương đã đọc và mở khóa achievements.",
  },
  {
    icon: Compass,
    title: "Tình huống Việt Nam hoá",
    description:
      "Tình huống gắn với thực tiễn Việt Nam: kinh tế thị trường, đổi mới, hội nhập.",
  },
  {
    icon: Bookmark,
    title: "Bookmark & Suy ngẫm",
    description:
      "Lưu lại bài học yêu thích và chia sẻ suy ngẫm cùng cộng đồng.",
  },
  {
    icon: History,
    title: "Dòng thời gian lịch sử",
    description: "Tổng hợp mốc lịch sử từ Tuyên ngôn Đảng Cộng sản 1848 đến 2026.",
  },
  {
    icon: ShieldCheck,
    title: "Lưu trữ riêng tư",
    description:
      "Đăng nhập Firebase để đồng bộ lịch sử học tập lên Firestore cá nhân.",
  },
  {
    icon: Flame,
    title: "Streak học tập",
    description: "Xây dựng thói quen học tập hàng ngày với streak và achievements.",
  },
];

export default function HomePage() {
  const featuredCases = CASES.slice(0, 3);
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container grid gap-10 py-20 md:grid-cols-2 md:py-28">
          <div className="animate-fade-in">
            <Badge className="mb-4">MLN122 · Kinh tế chính trị Mác - Lênin</Badge>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              <span className="block">MarxLens</span>
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Lý thuyết rõ hơn cùng AI.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground">
              MarxLens giúp sinh viên tiếp cận các khái niệm cốt lõi, làm rõ tình huống
              và tự học bằng AI - tất cả trong một giao diện lấy cảm hứng từ
              phong cách học thuật Mác - Lênin.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/analyze" className="gap-2">
                  <Sparkles className="h-4 w-4" /> Phân tích với AI
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/theory" className="gap-2">
                  <BookOpen className="h-4 w-4" /> Khám phá lý thuyết
                </Link>
              </Button>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">Chủ đề</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight">8+</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Tình huống mẫu</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight">{CASES.length}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Mô hình</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight">AI</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-transparent blur-2xl" />
            <Card className="relative overflow-hidden">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Minh hoạ</CardTitle>
                  <Badge variant="outline">Demo</Badge>
                </div>
                <CardDescription>Một phân tích mẫu được tạo tự động.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm leading-relaxed">
                <p>
                  <strong>Câu hỏi:</strong> Giá xăng tăng nhưng giá trị lao động không
                  đổi - phân tích theo Mác - Lênin?
                </p>
                <div className="rounded-md border bg-muted/40 p-3">
                  <p className="font-medium">Khái niệm</p>
                  <p>
                    Giá trị hàng hoá là do lao động xã hội cần thiết quy định; giá cả là
                    biểu hiện tiền tệ của giá trị, dao động quanh giá trị...
                  </p>
                </div>
                <div className="rounded-md border bg-accent/10 p-3">
                  <p className="font-medium">Liên hệ Việt Nam</p>
                  <p>
                    Quỹ bình ổn giá xăng dầu là công cụ quản lý vĩ mô phù hợp vai trò
                    nhà nước định hướng XHCN...
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Chủ đề trọng tâm
            </h2>
            <p className="mt-2 text-muted-foreground">
              Lựa chọn chủ đề để AI tập trung phân tích đúng mảng bạn cần.
            </p>
          </div>
          <Button asChild variant="ghost">
            <Link href="/theory" className="gap-1">
              Xem lý thuyết <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-8">
          <TopicGrid />
        </div>
      </section>

      <section className="container py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Tính năng nổi bật
            </h2>
            <p className="mt-2 text-muted-foreground">
              Công cụ học tập toàn diện cho môn MLN122
            </p>
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Card key={f.title} className="group hover:border-primary/50 transition-all duration-200">
              <CardHeader className="pb-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <f.icon className="h-5 w-5" />
                </span>
                <CardTitle className="mt-3 text-base">{f.title}</CardTitle>
                <CardDescription className="line-clamp-2">{f.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="container py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Tình huống tiêu biểu
            </h2>
            <p className="mt-2 text-muted-foreground">
              Những case study được biên soạn gắn liền thực tiễn Việt Nam.
            </p>
          </div>
          <Button asChild variant="ghost">
            <Link href="/cases" className="gap-1">
              Tất cả <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {featuredCases.map((c) => (
            <Link
              key={c.id}
              href={`/analyze?topic=${c.topics[0]}&q=${encodeURIComponent(c.question)}`}
              className="block"
            >
              <Card className="h-full transition-all hover:-translate-y-0.5 hover:shadow-md">
                <CardHeader>
                  <Badge variant="outline" className="w-fit">{c.topics[0]}</Badge>
                  <CardTitle className="mt-2 text-base">{c.title}</CardTitle>
                  <CardDescription className="line-clamp-3">{c.context}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-medium text-primary inline-flex items-center gap-1">
                    Phân tích <ArrowRight className="h-4 w-4" />
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="container py-20">
        <Card className="bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 border-primary/20">
          <CardContent className="grid items-center gap-6 p-8 md:grid-cols-2 md:p-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Bắt đầu hành trình ngay hôm nay
              </h2>
              <p className="mt-3 text-muted-foreground">
                Đặt câu hỏi cho AI, lưu lại vào lịch sử cá nhân và dần dần bạn sẽ xây dựng bộ
                tài liệu ôn thi MLN122 cho riêng mình.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Button asChild size="lg">
                <Link href="/analyze" className="gap-2">
                  <Brain className="h-4 w-4" /> Hỏi AI ngay
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/reflection" className="gap-2">
                  <Users className="h-4 w-4" /> Suy ngẫm cộng đồng
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
