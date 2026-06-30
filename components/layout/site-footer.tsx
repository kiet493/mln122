import Link from "next/link";
import { GraduationCap, Github, Mail, Sparkles } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/40">
      <div className="container py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span>MarxLens</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm">
            MarxLens hỗ trợ sinh viên học Kinh tế chính trị Mác - Lênin (MLN122) với
            phân tích từ Google Gemini, lý thuyết & tình huống Việt Nam.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-medium mb-2">Học tập</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li><Link href="/theory">Lý thuyết</Link></li>
              <li><Link href="/cases">Tình huống</Link></li>
              <li><Link href="/analyze">Phân tích AI</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Khác</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li><Link href="/history">Dòng thời gian</Link></li>
              <li><Link href="/reflection">Suy ngẫm</Link></li>
            </ul>
          </div>
        </div>

        <div className="text-sm text-muted-foreground">
          <h4 className="font-medium mb-2 text-foreground">Liên hệ</h4>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              contact@marxlens.app
            </li>
            <li className="flex items-center gap-2">
              <Github className="h-4 w-4" />
              github.com/marxlens
            </li>
            <li className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              Phân tích bằng Gemini 1.5 Flash
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} MarxLens · Tài liệu tham khảo phục vụ học tập, không phải sách giáo khoa chính thống.
      </div>
    </footer>
  );
}
