"use client";

import { useEffect, useState } from "react";
import { Trash2, BookHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/use-current-user";
import {
  saveReflection,
  listReflections,
  deleteReflection,
} from "@/services/firestore.service";
import { useReflectionStore } from "@/store";
import { formatDate } from "@/lib/utils";
import { toast } from "@/components/common/toast";

export function ReflectionJournal() {
  const { user, loading: userLoading } = useCurrentUser();
  const { notes, addNote, removeNote } = useReflectionStore();
  const [prompt, setPrompt] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    listReflections(user.uid)
      .then((items) => {
        if (!cancelled) useReflectionStore.getState().setNotes(items);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [user]);

  async function handleSave() {
    if (!user) {
      toast({
        title: "Bạn cần đăng nhập trước",
        description: "Ghi chép cá nhân được đồng bộ lên Firestore.",
        variant: "destructive",
      });
      return;
    }
    if (!content.trim()) return;
    setSaving(true);
    try {
      const id = await saveReflection(user.uid, {
        prompt: prompt || "Tự do",
        content,
      });
      addNote({
        id,
        userId: user.uid,
        prompt: prompt || "Tự do",
        content,
        createdAt: Date.now(),
      });
      setPrompt("");
      setContent("");
      toast({ title: "Đã lưu ghi chép" });
    } catch (err) {
      toast({
        title: "Lỗi lưu",
        description: err instanceof Error ? err.message : "Không xác định",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteReflection(id);
    } catch {
      /* ignore */
    }
    removeNote(id);
  }

  if (userLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-40" />
        <Skeleton className="h-24" />
        <Skeleton className="h-24" />
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Viết suy ngẫm mới</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Textarea
          placeholder="Câu hỏi gợi mở (tuỳ chọn)"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <Textarea
          placeholder="Cảm nhận, liên hệ, hay câu hỏi của bạn..."
          rows={5}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="flex items-center justify-between">
          {user ? (
            <span className="text-xs text-muted-foreground">
              Đồng bộ cho {user.email ?? "tài khoản của bạn"}
            </span>
          ) : (
            <span className="text-xs text-muted-foreground">Đăng nhập để lưu.</span>
          )}
          <Button onClick={handleSave} disabled={saving || !content.trim()}>
            {saving ? "Đang lưu..." : "Lưu suy ngẫm"}
          </Button>
        </div>

        <div className="mt-6 space-y-3">
          {notes.length === 0 ? (
            <div className="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
              <BookHeart className="mx-auto h-8 w-8 text-primary/70" />
              <p className="mt-2">Chưa có ghi chép nào.</p>
            </div>
          ) : (
            notes.map((n) => (
              <article
                key={n.id}
                className="rounded-md border bg-muted/30 p-4 transition-colors hover:bg-accent/5"
              >
                <header className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium">{n.prompt}</p>
                    <p className="text-[11px] text-muted-foreground">{formatDate(n.createdAt)}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(n.id)}
                    aria-label="Xoá"
                  >
                    <Trash2 className="h-3.5 w-3.5 text-destructive" />
                  </Button>
                </header>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-foreground/80">
                  {n.content}
                </p>
              </article>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
