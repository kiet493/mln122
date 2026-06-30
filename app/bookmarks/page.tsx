"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Bookmark, Trash2, BookOpen, Lightbulb, History, Sparkles, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useProgressStore } from "@/store/progress";
import { CASES } from "@/data/cases";
import { HISTORY } from "@/data/history";
import { getTheoryModules } from "@/lib/theory-firestore";
import { toast } from "@/components/common/toast";
import { formatDate } from "@/lib/utils";
import type { TheoryModule } from "@/types";

export default function BookmarksPage() {
  const { bookmarks, removeBookmark } = useProgressStore();
  const [theoryModules, setTheoryModules] = useState<TheoryModule[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTheoryModules()
      .then(setTheoryModules)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  function handleDelete(id: string) {
    removeBookmark(id);
    toast({ title: "Đã xóa bookmark" });
  }

  function getBookmarkContent(bookmark: (typeof bookmarks)[0]) {
    switch (bookmark.type) {
      case "theory": {
        const module = theoryModules.find((m) => m.slug === bookmark.refId);
        return {
          title: module ? `Chương ${module.chapter}: ${module.title}` : "Lý thuyết",
          description: module?.summary || "",
          icon: <BookOpen className="h-5 w-5" />,
          href: `/theory/${bookmark.refId}`,
          badge: "Lý thuyết",
        };
      }
      case "case": {
        const caseStudy = CASES.find((c) => c.id === bookmark.refId);
        return {
          title: caseStudy?.title || "Tình huống",
          description: caseStudy?.question || "",
          icon: <Lightbulb className="h-5 w-5" />,
          href: "/cases",
          badge: "Tình huống",
        };
      }
      case "history": {
        const entry = HISTORY.find((h) => h.year === bookmark.refId);
        return {
          title: entry ? `${entry.year}: ${entry.title}` : "Lịch sử",
          description: entry?.excerpt || "",
          icon: <History className="h-5 w-5" />,
          href: "/history",
          badge: "Lịch sử",
        };
      }
      case "flashcard": {
        return {
          title: "Flashcard",
          description: bookmark.refId,
          icon: <Sparkles className="h-5 w-5" />,
          href: "/flashcards",
          badge: "Flashcard",
        };
      }
      default:
        return {
          title: "Bookmark",
          description: "",
          icon: <Bookmark className="h-5 w-5" />,
          href: "/",
          badge: "Khác",
        };
    }
  }

  if (bookmarks.length === 0) {
    return (
      <div className="container py-10 max-w-2xl">
        <h1 className="text-3xl font-bold mb-6">Bookmarks</h1>
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Bookmark className="h-12 w-12 text-muted-foreground mb-4" />
            <h2 className="text-lg font-medium mb-2">Chưa có bookmark nào</h2>
            <p className="text-muted-foreground text-sm mb-6">
              Đánh dấu các bài học, tình huống hoặc flashcards yêu thích để xem lại sau.
            </p>
            <div className="flex gap-3">
              <Link href="/theory">
                <Button variant="outline">Học lý thuyết</Button>
              </Link>
              <Link href="/cases">
                <Button variant="outline">Xem tình huống</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-10 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">Bookmarks</h1>
      <p className="text-muted-foreground mb-6">
        {bookmarks.length} bookmark{bookmarks.length > 1 ? "s" : ""} đã lưu
      </p>

      <div className="space-y-3">
        {bookmarks.map((bookmark) => {
          const content = getBookmarkContent(bookmark);
          return (
            <Card key={bookmark.id} className="group">
              <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="mt-0.5 text-primary shrink-0">{content.icon}</div>
                  <div className="min-w-0 flex-1">
                    <Link href={content.href} className="hover:underline">
                      <CardTitle className="text-base leading-tight hover:text-primary transition-colors">
                        {content.title}
                      </CardTitle>
                    </Link>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {content.description}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">
                        {content.badge}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(bookmark.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => handleDelete(bookmark.id)}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
