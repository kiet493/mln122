"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Upload, Database, AlertCircle, CheckCircle } from "lucide-react";
import { toast } from "@/components/common/toast";

interface Stats {
  currentCount: number;
  fileCount: number;
}

export default function SeedQuizPage() {
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  async function fetchStats() {
    try {
      const secretKey = prompt("Nhập Secret Key để xem thống kê:");
      if (!secretKey) return;

      const res = await fetch(`/api/seed-quiz?key=${secretKey}`);
      const data = await res.json();

      if (res.ok) {
        setStats(data);
      } else {
        toast({ title: "Lỗi: " + data.error, variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Lỗi khi lấy thống kê", variant: "destructive" });
    }
  }

  async function seedQuiz() {
    const secretKey = prompt("Nhập Secret Key để seed dữ liệu:");
    if (!secretKey) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/seed-quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-secret-key": secretKey,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setResult({ success: true, message: data.message });
        toast({ title: "Thành công!", description: `Đã seed ${data.newCount} câu hỏi` });
        fetchStats();
      } else {
        setResult({ success: false, message: data.error });
        toast({ title: "Lỗi: " + data.error, variant: "destructive" });
      }
    } catch (err) {
      setResult({ success: false, message: String(err) });
      toast({ title: "Lỗi khi seed dữ liệu", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container py-10 max-w-2xl space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Seed Quiz Data</h1>
        <p className="text-muted-foreground">
          Tải câu hỏi từ file quiz.md lên Firebase Firestore
        </p>
      </div>

      {/* Stats Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Thống kê
          </CardTitle>
          <CardDescription>
            Số lượng câu hỏi hiện tại và trong file
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button variant="outline" onClick={fetchStats} disabled={loading}>
            <Database className="h-4 w-4 mr-2" />
            Kiểm tra số lượng câu hỏi
          </Button>

          {stats && (
            <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">{stats.currentCount}</p>
                <p className="text-sm text-muted-foreground">Câu hỏi trong Firestore</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">{stats.fileCount}</p>
                <p className="text-sm text-muted-foreground">Câu hỏi trong quiz.md</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Seed Card */}
      <Card className="border-amber-200 bg-amber-50/50 dark:bg-amber-950/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
            <AlertCircle className="h-5 w-5" />
            Cảnh báo
          </CardTitle>
          <CardDescription>
            Thao tác này sẽ xóa toàn bộ câu hỏi cũ và thay thế bằng dữ liệu mới
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={seedQuiz}
            disabled={loading}
            className="w-full"
            variant="destructive"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Đang seed...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4 mr-2" />
                Seed Quiz từ quiz.md
              </>
            )}
          </Button>

          {result && (
            <div
              className={`mt-4 p-3 rounded-lg flex items-center gap-2 ${
                result.success
                  ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                  : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
              }`}
            >
              {result.success ? (
                <CheckCircle className="h-5 w-5 shrink-0" />
              ) : (
                <AlertCircle className="h-5 w-5 shrink-0" />
              )}
              <span className="text-sm">{result.message}</span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
