import Link from "next/link";
import { BookMarked } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { THEORY_MODULES } from "@/data/theory";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function TheoryOverviewPage() {
  return (
    <>
      <PageHero
        eyebrow="Lý thuyết"
        title="Hệ thống lý thuyết MLN122"
        description="Tổng hợp các chương lý thuyết Mác - Lênin, từ hàng hoá tiền tệ đến thời kỳ quá độ."
      />

      <section className="container py-10 space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          {THEORY_MODULES.map((m) => (
            <Link key={m.slug} href={`/theory/${m.slug}`} className="block">
              <Card className="h-full transition-all hover:-translate-y-0.5 hover:shadow-md">
                <CardHeader>
                  <Badge variant="outline" className="w-fit">
                    Chương {m.chapter}
                  </Badge>
                  <CardTitle className="mt-2 text-base">{m.title}</CardTitle>
                  <CardDescription className="line-clamp-3">{m.summary}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {m.keyTerms.slice(0, 3).map((k) => (
                      <span
                        key={k.term}
                        className="rounded-md bg-muted px-2 py-1 text-[11px] font-medium"
                      >
                        {k.term}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/analyze"
            className="inline-flex items-center gap-2 rounded-md border bg-card px-4 py-2 text-sm hover:bg-accent/10"
          >
            <BookMarked className="h-4 w-4 text-primary" />
            Bạn muốn AI giải thích khái niệm? Chuyển đến phân tích ngay
          </Link>
        </div>
      </section>
    </>
  );
}
