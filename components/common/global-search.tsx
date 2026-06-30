"use client";

import { useState, useEffect, useRef } from "react";
import { Search, X, BookOpen, History, Lightbulb, Sparkles, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CASES } from "@/data/cases";
import { HISTORY } from "@/data/history";
import { QUIZ_QUESTIONS } from "@/data/quiz";
import { TOPICS } from "@/data/topics";
import { getTheoryModules } from "@/lib/theory-firestore";
import type { TheoryModule } from "@/types";

interface SearchResult {
  type: "theory" | "case" | "history" | "quiz";
  title: string;
  excerpt: string;
  slug?: string;
  id?: string;
  chapter?: number;
  url: string;
}

export function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [theoryModules, setTheoryModules] = useState<TheoryModule[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    getTheoryModules().then(setTheoryModules).catch(console.error);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase().trim();
    const searchResults: SearchResult[] = [];

    theoryModules.forEach((module) => {
      const titleMatch = module.title.toLowerCase().includes(q);
      const contentMatch =
        module.summary.toLowerCase().includes(q) ||
        module.sections.some((s) => s.heading.toLowerCase().includes(q) || s.body.toLowerCase().includes(q)) ||
        module.keyTerms.some((t) => t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q));

      if (titleMatch || contentMatch) {
        searchResults.push({
          type: "theory",
          title: `Chương ${module.chapter}: ${module.title}`,
          excerpt: module.summary.slice(0, 80) + "...",
          slug: module.slug,
          chapter: module.chapter,
          url: `/theory/${module.slug}`,
        });
      }
    });

    CASES.forEach((caseStudy) => {
      if (
        caseStudy.title.toLowerCase().includes(q) ||
        caseStudy.question.toLowerCase().includes(q) ||
        caseStudy.context.toLowerCase().includes(q)
      ) {
        searchResults.push({
          type: "case",
          title: caseStudy.title,
          excerpt: caseStudy.question.slice(0, 80) + "...",
          id: caseStudy.id,
          url: "/cases",
        });
      }
    });

    HISTORY.forEach((entry) => {
      if (
        entry.title.toLowerCase().includes(q) ||
        entry.excerpt.toLowerCase().includes(q)
      ) {
        searchResults.push({
          type: "history",
          title: entry.year + ": " + entry.title,
          excerpt: entry.excerpt.slice(0, 80) + "...",
          url: "/history",
        });
      }
    });

    QUIZ_QUESTIONS.forEach((quiz) => {
      if (
        quiz.question.toLowerCase().includes(q) ||
        quiz.explanation.toLowerCase().includes(q)
      ) {
        searchResults.push({
          type: "quiz",
          title: quiz.question.slice(0, 50) + (quiz.question.length > 50 ? "..." : ""),
          excerpt: quiz.explanation.slice(0, 80) + "...",
          url: "/quiz",
        });
      }
    });

    setResults(searchResults.slice(0, 8));
    setSelectedIndex(0);
  }, [query]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[selectedIndex]) {
      navigateTo(results[selectedIndex]);
    }
  }

  function navigateTo(result: SearchResult) {
    router.push(result.url);
    setIsOpen(false);
    setQuery("");
  }

  function getTypeIcon(type: SearchResult["type"]) {
    switch (type) {
      case "theory": return <BookOpen className="h-4 w-4" />;
      case "case": return <Lightbulb className="h-4 w-4" />;
      case "history": return <History className="h-4 w-4" />;
      case "quiz": return <Sparkles className="h-4 w-4" />;
    }
  }

  function getTypeLabel(type: SearchResult["type"]) {
    switch (type) {
      case "theory": return "Lý thuyết";
      case "case": return "Tình huống";
      case "history": return "Lịch sử";
      case "quiz": return "Quiz";
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 h-9 px-3 text-sm text-muted-foreground rounded-md border border-transparent hover:border-border hover:bg-muted/50 transition-all"
      >
        <Search className="h-4 w-4" />
        <span className="hidden xl:inline">Tìm kiếm...</span>
        <kbd className="hidden xl:inline pointer-events-none h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium">
          ⌘K
        </kbd>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
          <Card className="w-full max-w-xl mx-4 relative z-10 shadow-xl">
            <CardContent className="p-0">
              <div className="flex items-center gap-2 border-b px-4 py-3">
                <Search className="h-5 w-5 text-muted-foreground shrink-0" />
                <Input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Tìm kiếm..."
                  className="border-0 focus-visible:ring-0 p-0 h-10 text-base"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {results.length > 0 && (
                <div className="max-h-[50vh] overflow-auto p-2">
                  {results.map((result, i) => (
                    <button
                      key={`${result.type}-${result.slug || result.id}`}
                      onClick={() => navigateTo(result)}
                      className={`w-full text-left p-3 rounded-lg flex items-start gap-3 transition-colors ${
                        i === selectedIndex ? "bg-muted" : "hover:bg-muted/50"
                      }`}
                    >
                      <div className={`mt-0.5 shrink-0 ${i === selectedIndex ? "text-primary" : "text-muted-foreground"}`}>
                        {getTypeIcon(result.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="font-medium text-sm truncate">{result.title}</span>
                          <Badge variant="outline" className="text-[10px] px-1.5 py-0 shrink-0">
                            {getTypeLabel(result.type)}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-1">{result.excerpt}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {query && results.length === 0 && (
                <div className="p-8 text-center text-muted-foreground text-sm">
                  Không tìm thấy kết quả cho &quot;{query}&quot;
                </div>
              )}

              {!query && (
                <div className="p-4 text-xs text-muted-foreground text-center">
                  Nhập để tìm kiếm trong lý thuyết, tình huống, lịch sử và quiz
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
