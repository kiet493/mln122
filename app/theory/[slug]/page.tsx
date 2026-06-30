"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Bookmark, BookmarkCheck, CheckCircle, Loader2 } from "lucide-react";
import { getTheoryBySlug, getTheoryModules } from "@/lib/theory-firestore";
import type { TheoryModule } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useProgressStore } from "@/store/progress";
import { toast } from "@/components/common/toast";

export default function TheoryModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const [module, setModule] = useState<TheoryModule | null>(null);
  const [loading, setLoading] = useState(true);

  const { markChapterRead, addBookmark, removeBookmark, isBookmarked, progress } = useProgressStore();
  const bookmarked = module ? isBookmarked("theory", module.slug) : false;
  const hasRead = module ? progress.readChapters.includes(module.slug) : false;

  useEffect(() => {
    params.then(({ slug }) => {
      getTheoryBySlug(slug)
        .then(setModule)
        .catch(console.error)
        .finally(() => setLoading(false));
    });
  }, [params]);

  useEffect(() => {
    if (module && !hasRead) {
      const newAchievements = markChapterRead(module.slug);
      if (newAchievements.length > 0) {
        toast({
          title: "Đã đánh dấu hoàn thành!",
          description: "Bạn đã đọc chương này.",
        });
      }
    }
  }, [module?.slug]);

  function handleBookmark() {
    if (!module) return;
    if (bookmarked) {
      const bookmark = useProgressStore.getState().bookmarks.find(
        (b) => b.type === "theory" && b.refId === module.slug
      );
      if (bookmark) {
        removeBookmark(bookmark.id);
        toast({ title: "Đã bỏ bookmark" });
      }
    } else {
      addBookmark("theory", module.slug);
      toast({ title: "Đã thêm bookmark" });
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!module) {
    return notFound();
  }

  return (
    <article className="container max-w-4xl py-10">
      <div className="flex items-center justify-between">
        <Link
          href="/theory"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Quay lại danh sách
        </Link>
        <div className="flex items-center gap-2">
          {hasRead && (
            <Badge variant="default" className="gap-1 bg-green-600">
              <CheckCircle className="h-3 w-3" /> Đã đọc
            </Badge>
          )}
          <Button variant="ghost" size="icon" onClick={handleBookmark}>
            {bookmarked ? (
              <BookmarkCheck className="h-5 w-5 text-primary" />
            ) : (
              <Bookmark className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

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
          {module.sections.map((sec, idx) => (
            <div key={idx}>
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
          {module.keyTerms.map((t, idx) => (
            <Card key={idx}>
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
