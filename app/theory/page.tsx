"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { BookMarked, Loader2 } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { getTheoryModules } from "@/lib/theory-firestore";
import type { TheoryModule } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function TheoryContent() {
  const [modules, setModules] = useState<TheoryModule[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTheoryModules()
      .then(setModules)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Lý thuyết"
        title="Hệ thống lý thuyết MLN122"
        description="Tổng hợp các chương lý thuyết Mác - Lênin, từ hàng hoá tiền tệ đến thời kỳ quá độ."
      />

      <section className="container py-10 space-y-6">
        {modules.length === 0 ? (
          <p className="text-center text-muted-foreground">Chưa có chương lý thuyết nào.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {modules.map((m) => (
              <Link key={m.id} href={`/theory/${m.slug}`} className="block">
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
        )}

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

export default function TheoryOverviewPage() {
  return <TheoryContent />;
}
