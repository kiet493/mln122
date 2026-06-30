"use client";

import { Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { CopyButton } from "@/components/common/copy-button";
import { Markdown } from "@/components/common/markdown";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AnalyzeResultPanelProps {
  result: string | null;
  loading: boolean;
}

export function AnalyzeResultPanel({ result, loading }: AnalyzeResultPanelProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-11/12" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-10/12" />
      </div>
    );
  }

  if (!result) {
    return (
      <div className="rounded-lg border border-dashed bg-muted/30 p-8 text-center text-sm text-muted-foreground">
        <Sparkles className="mx-auto h-8 w-8 text-primary/70" />
        <p className="mt-3">Kết quả phân tích sẽ hiển thị ở đây.</p>
        <p className="mt-1">Nhập câu hỏi rồi nhấn <strong>Phân tích với Gemini</strong>.</p>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
        <CardTitle className="text-base">Phân tích của Gemini</CardTitle>
        <CopyButton value={result} />
      </CardHeader>
      <CardContent>
        <Markdown content={result} />
      </CardContent>
    </Card>
  );
}
