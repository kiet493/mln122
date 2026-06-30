"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Bookmark, BookmarkCheck, CheckCircle, Loader2, MessageCircle, Send, X, Bot } from "lucide-react";
import { getTheoryBySlug, getTheoryModules } from "@/lib/theory-firestore";
import type { TheoryModule } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useProgressStore } from "@/store/progress";
import { toast } from "@/components/common/toast";
import { AnswerRenderer } from "@/components/chat/answer-renderer";
import { LoadingSkeleton } from "@/components/chat/loading-skeleton";

export default function TheoryModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const [module, setModule] = useState<TheoryModule | null>(null);
  const [loading, setLoading] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: "user" | "ai"; content: string }[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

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

  function openChat() {
    setShowChat(true);
    setChatMessages([{
      role: "ai",
      content: `🚀 **Sẵn sàng ôn thi!**

Mình là trợ lý học tập chuyên về **${module?.title}**.

Hỏi mình ngay về:
• Khái niệm, định nghĩa
• Giải thích thuật ngữ khó
• Ví dụ thực tế Việt Nam
• Soạn câu trả lời thi
• Mẹo nhớ nhanh`
    }]);
  }

  async function sendMessage() {
    if (!chatInput.trim() || !module || chatLoading) return;

    const userMessage = chatInput.trim();
    setChatInput("");
    setChatMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setChatLoading(true);

    try {
      const contentText = module.sections.map(s => `${s.heading}: ${s.body}`).join("\n\n");
      const keyTermsText = module.keyTerms.map(k => `- ${k.term}: ${k.definition}`).join("\n");

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: module.title,
          content: contentText,
          keyTerms: keyTermsText,
          question: userMessage,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed");
      }

      const data = await response.json();
      setChatMessages(prev => [...prev, { role: "ai", content: data.answer }]);
    } catch (error) {
      console.error("Chat error:", error);
      setChatMessages(prev => [...prev, {
        role: "ai",
        content: "Xin lỗi, mình chưa trả lời được. Bạn thử hỏi lại nhé."
      }]);
    } finally {
      setChatLoading(false);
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

      <Separator className="my-8" />

      {/* AI Chat Assistant */}
      <section>
        {!showChat ? (
          <Card className="cursor-pointer hover:border-primary transition-colors" onClick={openChat}>
            <CardContent className="py-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bot className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Hỏi AI về chương này</h3>
                  <p className="text-sm text-muted-foreground">
                    Bạn có thắc mắc gì về nội dung, thuật ngữ hay cần giải thích thêm?
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="fixed bottom-4 right-4 w-[28rem] max-w-[calc(100vw-2rem)] h-[36rem] max-h-[80vh] shadow-2xl flex flex-col z-50">
            <CardHeader className="pb-3 border-b flex-row items-center justify-between space-y-0 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-base">Trợ lý học tập</CardTitle>
                  <p className="text-xs text-muted-foreground">{module?.title}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setShowChat(false)} className="h-8 w-8">
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-4 flex flex-col gap-3">
              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {msg.role === "ai" && (
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    <div
                      className={`rounded-2xl px-4 py-3 max-w-[85%] ${
                        msg.role === "ai"
                          ? "bg-background border"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      {msg.role === "ai" ? (
                        <AnswerRenderer content={msg.content} className="text-sm" />
                      ) : (
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      )}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex gap-2 justify-start">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                    <div className="bg-background border rounded-2xl px-4 py-3">
                      <LoadingSkeleton />
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
              <div className="pt-2 border-t shrink-0">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Hỏi về chương này..."
                    className="flex-1 rounded-lg border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    disabled={chatLoading}
                  />
                  <Button size="icon" onClick={sendMessage} disabled={chatLoading || !chatInput.trim()}>
                    {chatLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </section>
    </article>
  );
}
