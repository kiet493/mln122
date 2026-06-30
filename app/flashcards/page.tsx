"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, Bookmark, Check, BookmarkCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getFlashcardsByChapter, FLASHCARDS } from "@/data/quiz";
import { getTheoryModules } from "@/lib/theory-firestore";
import { useProgressStore } from "@/store/progress";
import type { TheoryModule } from "@/types";

export default function FlashcardsPage() {
  const [theoryModules, setTheoryModules] = useState<TheoryModule[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedChapter, setSelectedChapter] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewed, setReviewed] = useState<Set<string>>(new Set());

  const { addBookmark, removeBookmark, isBookmarked, bookmarks } = useProgressStore();

  useEffect(() => {
    getTheoryModules()
      .then(setTheoryModules)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const flashcards = selectedChapter ? getFlashcardsByChapter(selectedChapter) : FLASHCARDS;
  const currentCard = flashcards[currentIndex];

  function selectChapter(slug: string) {
    setSelectedChapter(slug);
    setCurrentIndex(0);
    setIsFlipped(false);
  }

  function showAllCards() {
    setSelectedChapter(null);
    setCurrentIndex(0);
    setIsFlipped(false);
  }

  function nextCard() {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((i) => (i + 1) % flashcards.length);
    }, 150);
  }

  function prevCard() {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((i) => (i - 1 + flashcards.length) % flashcards.length);
    }, 150);
  }

  function markReviewed() {
    if (!currentCard) return;
    setReviewed((prev) => new Set([...prev, currentCard.id]));
    nextCard();
  }

  function shuffleCards() {
    setCurrentIndex(Math.floor(Math.random() * flashcards.length));
    setIsFlipped(false);
  }

  function toggleBookmark() {
    if (!currentCard) return;
    const bookmarkId = `flashcard-${currentCard.id}`;
    if (isBookmarked("flashcard", bookmarkId)) {
      const bookmark = bookmarks.find((b) => b.type === "flashcard" && b.refId === bookmarkId);
      if (bookmark) removeBookmark(bookmark.id);
    } else {
      addBookmark("flashcard", bookmarkId);
    }
  }

  if (loading) {
    return (
      <div className="container py-10 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!selectedChapter) {
    return (
      <div className="container py-10 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Flashcards</h1>
          <p className="text-muted-foreground">
            Học và ôn tập các khái niệm quan trọng qua flashcards
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* All Cards */}
          <Card className="cursor-pointer hover:border-primary/50 transition-colors" onClick={showAllCards}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Badge variant="outline">Tất cả</Badge>
                Tất cả flashcards
              </CardTitle>
              <CardDescription>
                {FLASHCARDS.length} thẻ từ tất cả các chương
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">Xem tất cả</Button>
            </CardContent>
          </Card>

          {/* By Chapter */}
          {theoryModules.map((chapter) => {
            const chapterCards = getFlashcardsByChapter(chapter.slug);
            return (
              <Card
                key={chapter.id}
                className="cursor-pointer hover:border-primary/50 transition-colors"
                onClick={() => selectChapter(chapter.slug)}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Badge variant="outline">Ch.{chapter.chapter}</Badge>
                    {chapter.title}
                  </CardTitle>
                  <CardDescription>
                    {chapterCards.length} thẻ
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">Học chương này</Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  // Flashcard view
  return (
    <div className="container py-10 max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={showAllCards}>
          <ChevronLeft className="h-4 w-4 mr-1" />
          Quay lại
        </Button>
        <Badge>
          {currentIndex + 1} / {flashcards.length}
        </Badge>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" onClick={toggleBookmark} title="Bookmark">
            {isBookmarked("flashcard", `flashcard-${currentCard?.id}`) ? (
              <BookmarkCheck className="h-4 w-4 text-primary" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
          </Button>
          <Button variant="ghost" size="icon" onClick={shuffleCards} title="Xáo trộn">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="text-center">
        <Badge variant="outline">
          {theoryModules.find((m) => m.slug === selectedChapter)?.title}
        </Badge>
      </div>

      {/* Flashcard */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="cursor-pointer"
      >
        <Card className={`min-h-[300px] transition-all duration-500 ${isFlipped ? "bg-primary/5" : ""}`}>
          <CardContent className="flex items-center justify-center min-h-[300px] p-8">
            <div className="text-center space-y-4">
              <Badge
                className={`mb-4 ${
                  currentCard?.difficulty === "hard"
                    ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800"
                    : ""
                }`}
              >
                {currentCard?.difficulty === "easy" ? "Dễ" : currentCard?.difficulty === "medium" ? "Trung bình" : "Khó"}
              </Badge>
              <p className="text-xl font-medium leading-relaxed">
                {isFlipped ? currentCard?.back : currentCard?.front}
              </p>
              <p className="text-sm text-muted-foreground">
                {isFlipped ? "← Mặt trước" : "Mặt sau →"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <p className="text-center text-sm text-muted-foreground">
        Nhấn vào thẻ để lật
      </p>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-4">
        <Button
          variant="outline"
          onClick={prevCard}
          disabled={flashcards.length <= 1}
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Trước
        </Button>

        <Button
          variant={reviewed.has(currentCard?.id ?? "") ? "default" : "outline"}
          onClick={markReviewed}
          className="gap-2"
        >
          <Check className="h-4 w-4" />
          Đã ôn ({reviewed.size})
        </Button>

        <Button
          variant="outline"
          onClick={nextCard}
          disabled={flashcards.length <= 1}
        >
          Tiếp
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Tiến độ ôn tập</span>
          <span>{reviewed.size} / {flashcards.length}</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${(reviewed.size / flashcards.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
