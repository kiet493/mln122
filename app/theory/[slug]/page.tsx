import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import { THEORY_MODULES, getTheoryBySlug } from "@/data/theory";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function generateStaticParams() {
  return THEORY_MODULES.map((m) => ({ slug: m.slug }));
}

export default function TheoryModulePage({ params }: { params: { slug: string } }) {
  const module = getTheoryBySlug(params.slug);
  if (!module) return notFound();

  return (
    <article className="container max-w-4xl py-10">
      <Link
        href="/theory"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" /> Quay lại danh sách
      </Link>

      <header className="mt-6">
        <Badge variant="accent" className="mb-3">Chương {module.chapter}</Badge>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{module.title}</h1>
        <p className="mt-3 text-muted-foreground">{module.summary}</p>
      </header>

      <Separator className="my-8" />

      <section>
        <h2 className="text-xl font-semibold tracking-tight flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" /> Nội dung chính
        </h2>
        <div className="mt-6 space-y-6">
          {module.sections.map((sec) => (
            <div key={sec.heading}>
              <h3 className="text-lg font-semibold">{sec.heading}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{sec.body}</p>
            </div>
          ))}
        </div>
      </section>

      <Separator className="my-8" />

      <section>
        <h2 className="text-xl font-semibold tracking-tight">Thuật ngữ trọng tâm</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {module.keyTerms.map((t) => (
            <Card key={t.term}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{t.term}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{t.definition}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </article>
  );
}
