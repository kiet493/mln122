"use client";

import { useState } from "react";
import { Moon, Sun, Globe, Bell, Trash2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "next-themes";
import { useProgressStore, DEFAULT_ACHIEVEMENTS } from "@/store/progress";
import { toast } from "@/components/common/toast";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [defaultLevel, setDefaultLevel] = useState("intermediate");

  const { progress, bookmarks } = useProgressStore();

  function handleExportData() {
    const data = {
      progress,
      bookmarks,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `marxlens-progress-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({ title: "Đã xuất dữ liệu thành công!" });
  }

  function handleClearProgress() {
    if (confirm("Bạn có chắc muốn xóa toàn bộ tiến độ học tập? Hành động này không thể hoàn tác.")) {
      localStorage.removeItem("marxlens-progress");
      // Use reload with a flag to prevent loop
      window.location.href = window.location.pathname;
    }
  }

  return (
    <div className="container py-10 max-w-2xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Cài đặt</h1>
        <p className="text-muted-foreground mt-1">Quản lý tùy chọn và tiến độ học tập</p>
      </div>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sun className="h-5 w-5" />
            Giao diện
          </CardTitle>
          <CardDescription>Tùy chỉnh giao diện ứng dụng</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Chế độ tối</Label>
              <p className="text-sm text-muted-foreground">Bật chế độ tối để giảm mỏi mắt</p>
            </div>
            <Switch
              checked={theme === "dark"}
              onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Ngôn ngữ</Label>
              <p className="text-sm text-muted-foreground">Chọn ngôn ngữ hiển thị</p>
            </div>
            <Select value="vi" disabled>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vi">Tiếng Việt</SelectItem>
                <SelectItem value="en" disabled>English (Soon)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Tùy chọn
          </CardTitle>
          <CardDescription>Cấu hình mặc định cho AI phân tích</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Cấp độ mặc định</Label>
              <p className="text-sm text-muted-foreground">Cấp độ phân tích mặc định</p>
            </div>
            <Select value={defaultLevel} onValueChange={setDefaultLevel}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Cơ bản</SelectItem>
                <SelectItem value="intermediate">Trung bình</SelectItem>
                <SelectItem value="advanced">Nâng cao</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Tự động lưu</Label>
              <p className="text-sm text-muted-foreground">Tự động lưu phân tích vào Firestore</p>
            </div>
            <Switch checked={autoSave} onCheckedChange={setAutoSave} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Thông báo</Label>
              <p className="text-sm text-muted-foreground">Nhận thông báo về streak và thành tựu</p>
            </div>
            <Switch checked={notifications} onCheckedChange={setNotifications} />
          </div>
        </CardContent>
      </Card>

      {/* Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Tiến độ học tập
          </CardTitle>
          <CardDescription>Xem và quản lý tiến độ của bạn</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border p-3 text-center">
              <div className="text-2xl font-bold">{progress.totalAnalyses}</div>
              <p className="text-xs text-muted-foreground">Phân tích đã hoàn thành</p>
            </div>
            <div className="rounded-lg border p-3 text-center">
              <div className="text-2xl font-bold">{progress.totalReflections}</div>
              <p className="text-xs text-muted-foreground">Suy ngẫm đã viết</p>
            </div>
            <div className="rounded-lg border p-3 text-center">
              <div className="text-2xl font-bold">{progress.streakDays}</div>
              <p className="text-xs text-muted-foreground">Ngày streak hiện tại</p>
            </div>
            <div className="rounded-lg border p-3 text-center">
              <div className="text-2xl font-bold">{progress.achievements.length}/{DEFAULT_ACHIEVEMENTS.length}</div>
              <p className="text-xs text-muted-foreground">Thành tựu đã mở khóa</p>
            </div>
          </div>

          {progress.achievements.length > 0 && (
            <div className="space-y-2">
              <Label className="text-sm">Thành tựu đã mở khóa:</Label>
              <div className="flex flex-wrap gap-2">
                {progress.achievements.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-sm"
                    title={a.description}
                  >
                    <span>{a.icon}</span>
                    <span>{a.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Separator />

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 gap-2" onClick={handleExportData}>
              <Download className="h-4 w-4" />
              Xuất dữ liệu
            </Button>
            <Button variant="destructive" className="flex-1 gap-2" onClick={handleClearProgress}>
              <Trash2 className="h-4 w-4" />
              Xóa tiến độ
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card>
        <CardHeader>
          <CardTitle>Về MarxLens</CardTitle>
          <CardDescription>Thông tin về ứng dụng</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p><strong>MarxLens</strong> - AI Study Lens for MLN122</p>
          <p>Phiên bản: 1.0.0</p>
          <p>Xây dựng với Next.js, Firebase và AI</p>
        </CardContent>
      </Card>
    </div>
  );
}
