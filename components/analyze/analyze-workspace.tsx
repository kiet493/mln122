"use client";

import { useEffect, useMemo } from "react";
import { Sparkles, Save, Trash2 } from "lucide-react";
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
  const { analyze, error: analyzeError } = useAnalyze();
  const { user } = useCurrentUser();
  const addHistory = useAnalysisStore((s) => s.addHistory);
  const history = useAnalysisStore((s) => s.history);
  const setHistory = useAnalysisStore((s) => s.setHistory);

  const topicMeta = useMemo(() => TOPICS.find((t) => t.key === topic), [topic]);

  function handleSelectTopic(value: string) {
    setTopic(value as typeof topic);
  }

  function handleSelectLevel(value: string) {
    setLevel(value as typeof level);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim()) return;
    const startedAt = performance.now();
    const res = await analyze({ topic, question, context, level });
    if (!res) return;
    const entry = {
      id: `local-${Date.now()}`,
      topic,
      question,
      context,
      response: res.response,
      durationMs: Math.round(performance.now() - startedAt),
      createdAt: Date.now(),
      userId: user?.uid,
    };
    addHistory(entry);
    if (user) {
      try {
        const id = await saveAnalysis(user.uid, {
          topic,
          question,
          context,
          response: res.response,
          durationMs: entry.durationMs,
          level,
        });
        addHistory({ ...entry, id });
      } catch (err) {
        toast({
          title: "Không lưu được lịch sử",
          description: err instanceof Error ? err.message : "Lỗi không xác định",
          variant: "destructive",
        });
      }
    } else {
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
                MarxLens sử dụng Google Gemini để phân tích các câu hỏi/tình huống kinh tế chính trị Mác - Lênin.
              </CardDescription>
            </div>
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
                {loading ? "Đang phân tích..." : "Phân tích với Gemini"}
              </Button>
              <Button type="button" variant="outline" onClick={reset}>
                <Trash2 className="h-4 w-4" /> Đặt lại
              </Button>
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
              <p className="text-sm text-destructive" role="alert">
                {analyzeError}
              </p>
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
    </div>
  );
}
