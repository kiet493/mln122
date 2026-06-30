import { PageHero } from "@/components/common/page-hero";
import { AnalyzeWorkspace } from "@/components/analyze/analyze-workspace";
import { Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default function AnalyzePage() {
  return (
    <>
      <PageHero
        eyebrow="Phân tích AI"
        title="Hỏi & phân tích MLN122"
        description="Nhập câu hỏi hoặc tình huống kinh tế chính trị Mác - Lênin để nhận phân tích cấu trúc gồm 4 phần từ Google Gemini."
      >
        <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-primary">
          <Sparkles className="h-3.5 w-3.5" /> Gemini 1.5 Flash
        </span>
      </PageHero>
      <AnalyzeWorkspace />
    </>
  );
}
