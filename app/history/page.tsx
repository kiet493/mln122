import { PageHero } from "@/components/common/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HISTORY_TIMELINE } from "@/data/history";
import { Separator } from "@/components/ui/separator";
import { History as HistoryIcon, Milestone } from "lucide-react";

export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Dòng thời gian"
        title="Mốc lịch sử Kinh tế chính trị Mác - Lênin"
        description="Từ Tuyên ngôn Đảng Cộng sản 1848 đến chiến lược 2021 - 2030 ở Việt Nam."
      />
      <section className="container py-12">
        <ol className="relative space-y-8 border-l border-dashed border-border pl-6">
          {HISTORY_TIMELINE.map((entry, idx) => (
            <li key={entry.year + idx} className="relative">
              <span className="absolute -left-[34px] grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground shadow">
                <Milestone className="h-3.5 w-3.5" />
              </span>
              <Card className="bg-card/80">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{entry.title}</CardTitle>
                    <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                      {entry.year}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{entry.excerpt}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
        <Separator className="my-12" />
        <div className="rounded-lg border bg-accent/10 p-5 text-sm text-muted-foreground">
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
