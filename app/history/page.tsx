import { PageHero } from "@/components/common/page-hero";
import { InteractiveTimeline } from "@/components/history/interactive-timeline";
import { History as HistoryIcon } from "lucide-react";

export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Dòng thời gian"
        title="Mốc lịch sử Kinh tế chính trị Mác - Lênin"
        description="Từ Tuyên ngôn Đảng Cộng sản 1848 đến Chiến lược 2021-2030 ở Việt Nam. Click vào sự kiện để xem chi tiết."
      />
      <section className="container py-12">
        <InteractiveTimeline />
        
        {/* Footer Note */}
        <div className="mt-16 rounded-lg border bg-accent/10 p-5 text-sm text-muted-foreground">
          <p className="inline-flex items-center gap-2 font-medium text-foreground">
            <HistoryIcon className="h-4 w-4 text-primary" /> Ghi chú
          </p>
          <p className="mt-1">
            MarxLens cung cấp dòng thời gian tóm tắt, không thay thế tài liệu chính thống
            của giảng viên. Hãy xem thêm ở phần Lý thuyết.
          </p>
        </div>
      </section>
    </>
  );
}
