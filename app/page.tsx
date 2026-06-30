import Link from "next/link";
import { ArrowRight, Sparkles, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CASES } from "@/data/cases";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  const featuredCases = CASES.slice(0, 3);

  return (
    <div className="container py-8 space-y-16">
      {/* Hero */}
      <section className="text-center max-w-2xl mx-auto py-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            MarxLens
          </span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Học Mác - Lênin hiệu quả hơn cùng AI. Phân tích tình huống, ôn tập lý thuyết, và theo dõi tiến độ học tập.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/analyze" className="gap-2">
              <Sparkles className="h-4 w-4" /> Phân tích với AI
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/theory" className="gap-2">
              <BookOpen className="h-4 w-4" /> Lý thuyết
            </Link>
          </Button>
        </div>
      </section>

      {/* Cases */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold tracking-tight">Tình huống</h2>
          <Button asChild variant="ghost" size="sm">
            <Link href="/cases" className="gap-1">
              Tất cả <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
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
                  <CardDescription className="line-clamp-2">{c.context}</CardDescription>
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
    </div>
  );
}
