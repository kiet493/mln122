"use client";

import { useEffect, useMemo, useState } from "react";
import { Sparkles, Save, Trash2, RefreshCw, Cpu, AlertCircle, MessageSquare, GitCompare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAnalysisStore } from "@/store";
import { TOPICS } from "@/data/topics";
import { useAnalyze } from "@/hooks/use-analyze";
import { AnalyzeResultPanel } from "@/components/analyze/result-panel";
import { HistoryPanel } from "@/components/analyze/history-panel";
import { useCurrentUser } from "@/hooks/use-current-user";
import { saveAnalysis, deleteAnalysis } from "@/services/firestore.service";
import { toast } from "@/components/common/toast";
import { Markdown } from "@/components/common/markdown";

interface CompareQuestion {
  topic: string;
  question: string;
  context: string;
  level: string;
  response: string;
  durationMs: number;
}

export function AnalyzeWorkspace() {
  const {
    topic,
    question,
    context,
    level,
    result,
    loading,
    setTopic,
    setQuestion,
    setContext,
    setLevel,
    reset,
  } = useAnalysisStore();
  const { analyze, error: analyzeError, retryable, clearError, provider, model } = useAnalyze();
  const { user } = useCurrentUser();
  const addHistory = useAnalysisStore((s) => s.addHistory);
  const history = useAnalysisStore((s) => s.history);
  const setHistory = useAnalysisStore((s) => s.setHistory);

  const [showRetry, setShowRetry] = useState(false);
  const [followUpQuestion, setFollowUpQuestion] = useState("");
  const [isFollowingUp, setIsFollowingUp] = useState(false);
  const [compareQuestions, setCompareQuestions] = useState<CompareQuestion[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  const topicMeta = useMemo(() => TOPICS.find((t) => t.key === topic), [topic]);

  // Model display name
  const modelDisplay = useMemo(() => {
    if (!provider) return null;
    if (provider === "groq") {
      return model?.includes("llama") ? "Groq Llama 3.3" : "Groq";
    }
    return "AI";
  }, [provider, model]);

  function handleSelectTopic(value: string) {
    setTopic(value as typeof topic);
  }

  function handleSelectLevel(value: string) {
    setLevel(value as typeof level);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim()) return;
    setShowRetry(false);
    const startedAt = performance.now();
    const res = await analyze({ topic, question, context, level });
    if (!res) {
      setShowRetry(true);
      return;
    }
    setShowRetry(false);

    if (user) {
      // User is logged in: save to Firestore first, then add to local history
      try {
        const id = await saveAnalysis(user.uid, {
          topic,
          question,
          context,
          response: res.response,
          durationMs: Math.round(performance.now() - startedAt),
          level,
        });
        addHistory({
          id,
          topic,
          question,
          context,
          response: res.response,
          durationMs: Math.round(performance.now() - startedAt),
          createdAt: Date.now(),
          userId: user.uid,
        });
      } catch (err) {
        toast({
          title: "Không lưu được lịch sử",
          description: err instanceof Error ? err.message : "Lỗi không xác định",
          variant: "destructive",
        });
      }
    } else {
      // Anonymous: add to local history only
      addHistory({
        id: `local-${Date.now()}`,
        topic,
        question,
        context,
        response: res.response,
        durationMs: Math.round(performance.now() - startedAt),
        createdAt: Date.now(),
        userId: undefined,
      });
      toast({
        title: "Phân tích hoàn tất",
        description: "Đăng nhập để đồng bộ lịch sử lên Firestore.",
      });
    }
  }

  async function handleDelete(id: string) {
    const local = id.startsWith("local-");
    if (!local) {
      try {
        await deleteAnalysis(id);
      } catch {
        /* ignore */
      }
    }
    setHistory(history.filter((h) => h.id !== id));
  }

  async function handleFollowUp(e: React.FormEvent) {
    e.preventDefault();
    if (!followUpQuestion.trim() || !result) return;

    setIsFollowingUp(true);
    const res = await analyze({
      topic,
      question: followUpQuestion,
      context: `Câu hỏi trước: ${question}\n\nPhân tích trước:\n${result}\n\nCâu hỏi tiếp theo: ${followUpQuestion}`,
      level: level as "beginner" | "intermediate" | "advanced",
    });
    setIsFollowingUp(false);

    if (res) {
      setQuestion(question + "\n\n" + followUpQuestion);
      setFollowUpQuestion("");
      toast({ title: "Đã thêm câu hỏi tiếp theo vào lịch sử" });
    }
  }

  function handleRegenerateWithLevel(newLevel: "beginner" | "intermediate" | "advanced") {
    setLevel(newLevel);
    analyze({
      topic,
      question,
      context,
      level: newLevel,
    });
  }

  function handleAddToCompare() {
    if (!result) return;
    setCompareQuestions((prev) => [
      ...prev,
      {
        topic,
        question,
        context,
        level,
        response: result,
        durationMs: 0,
      },
    ]);
    toast({ title: "Đã thêm vào danh sách so sánh" });
  }

  async function handleCompareAll() {
    if (compareQuestions.length < 2) {
      toast({ title: "Cần ít nhất 2 câu hỏi để so sánh", variant: "destructive" });
      return;
    }
    setShowCompare(true);
  }

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const t = params.get("topic") as typeof topic | null;
      if (t && TOPICS.some((tp) => tp.key === t)) {
        setTopic(t);
      }
      const q = params.get("q");
      if (q) setQuestion(q);
    }
  }, [setQuestion, setTopic]);

  return (
    <div className="container py-10 grid gap-6 lg:grid-cols-[1fr_360px]">
      <Card className="animate-fade-in">
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle>Phân tích tình huống bằng AI</CardTitle>
              <CardDescription>
                MarxLens sử dụng AI để phân tích các câu hỏi/tình huống kinh tế chính trị Mác - Lênin.
              </CardDescription>
            </div>
            {modelDisplay && (
              <Badge variant="secondary" className="shrink-0 flex items-center gap-1">
                <Cpu className="h-3 w-3" />
                {modelDisplay}
              </Badge>
            )}
            <Badge variant="accent" className="shrink-0">{topicMeta?.short ?? "Chủ đề"}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="topic">Chủ đề</Label>
                <Select value={topic} onValueChange={handleSelectTopic}>
                  <SelectTrigger id="topic">
                    <SelectValue placeholder="Chọn chủ đề" />
                  </SelectTrigger>
                  <SelectContent>
                    {TOPICS.map((t) => (
                      <SelectItem key={t.key} value={t.key}>
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="level">Cấp độ</Label>
                <Select value={level} onValueChange={handleSelectLevel}>
                  <SelectTrigger id="level">
                    <SelectValue placeholder="Chọn cấp độ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Cơ bản</SelectItem>
                    <SelectItem value="intermediate">Trung bình</SelectItem>
                    <SelectItem value="advanced">Nâng cao</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="question">Câu hỏi / tình huống</Label>
              <Textarea
                id="question"
                rows={4}
                placeholder="Ví dụ: Phân tích vai trò của giá trị thặng dư trong nền kinh tế tri thức 2024..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="context">Bối cảnh bổ sung (tuỳ chọn)</Label>
              <Textarea
                id="context"
                rows={3}
                placeholder="Các dữ kiện, số liệu, tình huống bạn muốn AI tham chiếu..."
                value={context}
                onChange={(e) => setContext(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Button type="submit" disabled={loading} className="gap-2">
                <Sparkles className="h-4 w-4" />
                {loading ? "Đang phân tích..." : "Phân tích với AI"}
              </Button>
              <Button type="button" variant="outline" onClick={reset}>
                <Trash2 className="h-4 w-4" /> Đặt lại
              </Button>
              {result && (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleRegenerateWithLevel(level === "beginner" ? "intermediate" : level === "intermediate" ? "advanced" : "beginner")}
                    disabled={loading}
                    title="Phân tích lại với cấp độ khác"
                  >
                    <RefreshCw className="h-4 w-4" />
                    <span className="hidden sm:inline">Đổi cấp độ</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleAddToCompare}
                    title="Thêm vào danh sách so sánh"
                  >
                    <GitCompare className="h-4 w-4" />
                    <span className="hidden sm:inline">So sánh</span>
                  </Button>
                </>
              )}
              {compareQuestions.length >= 2 && (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleCompareAll}
                >
                  So sánh ({compareQuestions.length})
                </Button>
              )}
              {user ? (
                <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Save className="h-3 w-3" />
                  Tự động lưu vào Firestore
                </span>
              ) : (
                <span className="ml-auto text-xs text-muted-foreground">
                  Đăng nhập để đồng bộ lịch sử
                </span>
              )}
            </div>

            {analyzeError && (
              <div className="flex items-start gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-3" role="alert">
                <AlertCircle className="h-4 w-4 mt-0.5 text-destructive shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-destructive">{analyzeError}</p>
                  {retryable && showRetry && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="mt-2 gap-1"
                      onClick={() => { clearError(); handleSubmit({ preventDefault: () => {} } as React.FormEvent); }}
                    >
                      <RefreshCw className="h-3 w-3" /> Thử lại
                    </Button>
                  )}
                </div>
              </div>
            )}
          </form>

          <div className="mt-8">
            <Tabs defaultValue="result" className="w-full">
              <TabsList>
                <TabsTrigger value="result">Kết quả</TabsTrigger>
                <TabsTrigger value="theory">Tham chiếu lý thuyết</TabsTrigger>
              </TabsList>
              <TabsContent value="result">
                <AnalyzeResultPanel result={result} loading={loading} />

                {result && !loading && (
                  <div className="mt-6 space-y-4">
                    <div className="rounded-lg border bg-card p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <MessageSquare className="h-4 w-4 text-primary" />
                        <Label className="text-sm font-medium">Hỏi tiếp</Label>
                      </div>
                      <form onSubmit={handleFollowUp} className="flex gap-2">
                        <Textarea
                          value={followUpQuestion}
                          onChange={(e) => setFollowUpQuestion(e.target.value)}
                          placeholder="Đặt câu hỏi tiếp theo để mở rộng phân tích..."
                          rows={2}
                          className="flex-1"
                        />
                        <Button type="submit" disabled={isFollowingUp || !followUpQuestion.trim()} size="sm">
                          {isFollowingUp ? "..." : "Gửi"}
                        </Button>
                      </form>
                    </div>
                  </div>
                )}
              </TabsContent>
              <TabsContent value="theory">
                <div className="rounded-lg border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
                  {topicMeta?.description}
                  <p className="mt-3">
                    Mẹo: Kết hợp khái niệm lý thuyết Mác - Lênin với số liệu thực tế sẽ
                    giúp câu trả lời phong phú hơn.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      <HistoryPanel history={history} onDelete={handleDelete} />

      {/* Compare Modal */}
      {showCompare && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="max-w-4xl w-full max-h-[80vh] overflow-auto">
            <CardHeader className="sticky top-0 bg-background z-10">
              <div className="flex items-center justify-between">
                <CardTitle>So sánh câu hỏi</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowCompare(false)}>
                  Đóng
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {compareQuestions.map((q, i) => (
                <div key={i} className="rounded-lg border p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="outline">{i + 1}</Badge>
                    <Badge>{q.level}</Badge>
                    <span>{TOPICS.find(t => t.key === q.topic)?.label}</span>
                  </div>
                  <p className="font-medium">{q.question}</p>
                  <div className="text-sm text-muted-foreground border-l-2 pl-3">
                    <Markdown content={q.response} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
