"use client";

import { Trash2, History as HistoryIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAnalysisStore } from "@/store";
import { TOPICS } from "@/data/topics";
import { formatDate, truncateText } from "@/lib/utils";
import { useEffect } from "react";
import { useCurrentUser } from "@/hooks/use-current-user";
import { listUserAnalyses } from "@/services/firestore.service";
import type { AnalysisResult } from "@/types";
import { ScrollArea } from "@/components/ui/scroll-area";

interface HistoryPanelProps {
  history: AnalysisResult[];
  onDelete: (id: string) => void;
}

export function HistoryPanel({ history, onDelete }: HistoryPanelProps) {
  const setHistory = useAnalysisStore((s) => s.setHistory);
  const { user } = useCurrentUser();

  useEffect(() => {
    if (!user) {
      setHistory([]);
      return;
    }
    let cancelled = false;
    listUserAnalyses(user.uid)
      .then((items) => {
        if (!cancelled) setHistory(items);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [user, setHistory]);

  return (
    <aside className="rounded-lg border bg-card/60 animate-fade-in">
      <div className="flex items-center justify-between border-b p-4">
        <div className="flex items-center gap-2 font-semibold">
          <HistoryIcon className="h-4 w-4 text-primary" /> Lịch sử phân tích
        </div>
        <span className="text-xs text-muted-foreground">{history.length} mục</span>
      </div>
      <ScrollArea className="h-[520px]">
        <div className="p-3 space-y-2">
          {!user && (
            <p className="rounded-md bg-muted/60 p-3 text-xs text-muted-foreground">
              Đăng nhập để lưu lịch sử phân tích lên Firestore.
            </p>
          )}
          {history.length === 0 && user && (
            <p className="rounded-md border border-dashed p-4 text-center text-xs text-muted-foreground">
              Chưa có phân tích nào. Hãy tạo một phân tích ở khung bên trái!
            </p>
          )}
          {history.map((item) => {
            const topic = TOPICS.find((t) => t.key === item.topic);
            return (
              <div
                key={item.id}
                className="group rounded-md border bg-background p-3 transition-colors hover:bg-accent/5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {truncateText(item.question, 60)}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {topic?.short ?? item.topic} · {formatDate(item.createdAt)}
                      {item.durationMs ? ` · ${item.durationMs}ms` : null}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 opacity-0 transition-opacity group-hover:opacity-100"
                    onClick={() => onDelete(item.id)}
                    aria-label="Xoá"
                  >
                    <Trash2 className="h-3.5 w-3.5 text-destructive" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </aside>
  );
}
