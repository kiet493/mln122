import { PageHero } from "@/components/common/page-hero";
import { CASES } from "@/data/cases";
import { TOPICS } from "@/data/topics";
import { DifficultyBadge } from "@/components/common/difficulty-badge";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb } from "lucide-react";

export default function CasesPage() {
  return (
    <>
      <PageHero
        eyebrow="Tình huống"
        title="Kho tình huống Việt Nam & quốc tế"
        description="Các case được biên soạn bám sát chương trình MLN122 và tình hình kinh tế - xã hội."
      />

      <section className="container grid gap-4 pb-16 md:grid-cols-2">
        {CASES.map((c) => {
          const topicMeta = TOPICS.filter((t) => c.topics.includes(t.key));
          return (
            <Card key={c.id} className="h-full transition-all hover:-translate-y-0.5 hover:shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {topicMeta.map((t) => (
                      <span
                        key={t.key}
                        className="rounded-full border bg-card px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                      >
                        {t.short}
                      </span>
                    ))}
                  </div>
                  <DifficultyBadge level={c.difficulty} />
                </div>
                <CardTitle className="text-lg">{c.title}</CardTitle>
                <CardDescription className="line-clamp-2">{c.context}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="rounded-md border bg-accent/10 p-3 text-sm">
                  <p className="font-medium text-foreground">Câu hỏi</p>
                  <p className="text-muted-foreground">{c.question}</p>
                </div>
                <div className="rounded-md border bg-muted/30 p-3 text-sm">
                  <p className="inline-flex items-center gap-1 font-medium">
                    <Lightbulb className="h-4 w-4 text-amber-500" /> Gợi ý
                  </p>
                  <p className="text-muted-foreground">{c.hint}</p>
                </div>
                <Link
                  href={`/analyze?topic=${c.topics[0]}&q=${encodeURIComponent(c.question)}`}
                >
                  <Button className="w-full gap-2">
                    Phân tích <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </section>
    </>
  );
}
