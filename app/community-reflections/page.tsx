"use client";

import { useState, useEffect } from "react";
import { Heart, Send, MessageSquare, Clock, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/components/common/toast";
import { formatDate } from "@/lib/utils";
import { REFLECTION_PROMPTS } from "@/data/reflections";

interface CommunityReflection {
  id: string;
  authorName: string;
  prompt: string;
  content: string;
  createdAt: number;
  likes: number;
}

export default function CommunityReflectionsPage() {
  const [reflections, setReflections] = useState<CommunityReflection[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [authorName, setAuthorName] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState("");
  const [customPrompt, setCustomPrompt] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    fetchReflections();
  }, []);

  async function fetchReflections() {
    try {
      const res = await fetch("/api/community-reflections");
      const data = await res.json();
      setReflections(data.reflections || []);
    } catch {
      toast({ title: "Không tải được suy ngẫm cộng đồng", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim() || content.length < 10) {
      toast({ title: "Vui lòng nhập nội dung (ít nhất 10 ký tự)", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const prompt = customPrompt.trim() || selectedPrompt;
      const res = await fetch("/api/community-reflections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorName: authorName.trim() || "Anonymous",
          prompt,
          content: content.trim(),
        }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Có lỗi xảy ra");
      }

      const data = await res.json();
      setReflections((prev) => [data.reflection, ...prev]);
      setContent("");
      setCustomPrompt("");
      setSelectedPrompt("");
      toast({ title: "Đã chia sẻ suy ngẫm!" });
    } catch (err) {
      toast({
        title: "Không thể chia sẻ",
        description: err instanceof Error ? err.message : "Có lỗi xảy ra",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container py-10 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Suy ngẫm cộng đồng</h1>
        <p className="text-muted-foreground">
          Chia sẻ suy ngẫm và học hỏi từ những người khác
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Reflections Feed */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Bài viết gần đây</h2>
            <Badge variant="outline">{reflections.length} bài</Badge>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <div className="h-4 bg-muted rounded animate-pulse w-3/4 mb-2" />
                    <div className="h-3 bg-muted rounded animate-pulse w-full mb-1" />
                    <div className="h-3 bg-muted rounded animate-pulse w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : reflections.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="font-medium mb-2">Chưa có bài viết nào</h3>
                <p className="text-sm text-muted-foreground">
                  Hãy là người đầu tiên chia sẻ suy ngẫm của bạn!
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {reflections.map((reflection) => (
                <Card key={reflection.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-sm">{reflection.authorName}</CardTitle>
                          <CardDescription className="flex items-center gap-1 text-xs">
                            <Clock className="h-3 w-3" />
                            {formatDate(reflection.createdAt)}
                          </CardDescription>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground">
                        <Heart className="h-4 w-4" />
                        <span>{reflection.likes}</span>
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {reflection.prompt && (
                      <div className="flex items-start gap-2 p-2 rounded-lg bg-muted/50 text-sm">
                        <MessageSquare className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                        <p className="text-muted-foreground italic">&quot;{reflection.prompt}&quot;</p>
                      </div>
                    )}
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{reflection.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Share Form */}
        <div>
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle className="text-lg">Chia sẻ suy ngẫm</CardTitle>
              <CardDescription>
                Đóng góp ý kiến của bạn cho cộng đồng
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="author">Tên (tuỳ chọn)</Label>
                  <Input
                    id="author"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Tên hiển thị"
                    maxLength={50}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>Câu hỏi suy ngẫm (tuỳ chọn)</Label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {REFLECTION_PROMPTS.slice(0, 4).map((p, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setSelectedPrompt(p);
                          setCustomPrompt("");
                        }}
                        className={`text-xs px-2 py-1 rounded-full border transition-colors ${
                          selectedPrompt === p
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-muted hover:bg-muted/80 border-transparent"
                        }`}
                      >
                        {p.slice(0, 20)}...
                      </button>
                    ))}
                  </div>
                  <Input
                    value={customPrompt}
                    onChange={(e) => {
                      setCustomPrompt(e.target.value);
                      setSelectedPrompt("");
                    }}
                    placeholder="Hoặc nhập câu hỏi của bạn"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="content">Nội dung suy ngẫm *</Label>
                  <Textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Chia sẻ suy nghĩ của bạn..."
                    rows={5}
                    maxLength={2000}
                    required
                  />
                  <p className="text-xs text-muted-foreground text-right">
                    {content.length}/2000
                  </p>
                </div>

                <Separator />

                <Button type="submit" className="w-full gap-2" disabled={submitting}>
                  <Send className="h-4 w-4" />
                  {submitting ? "Đang gửi..." : "Chia sẻ"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
