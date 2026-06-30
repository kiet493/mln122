"use client";

import { useState } from "react";
import { useAuthActions } from "@/hooks/use-auth-actions";
import { LogIn, LogOut, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useCurrentUser } from "@/hooks/use-current-user";

export function UserMenu() {
  const { user, loading } = useCurrentUser();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const { login, register, google, logout, busy, error } = useAuthActions();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok =
      mode === "login"
        ? await login(email, password)
        : await register(email, password, name);
    if (ok) {
      setOpen(false);
      setEmail("");
      setPassword("");
      setName("");
    }
  }

  if (loading) {
    return <div className="h-9 w-9 rounded-full bg-muted animate-pulse" />;
  }

  if (user) {
    return (
      <div className="flex items-center gap-2">
        <Avatar className="h-9 w-9 ring-1 ring-border">
          {user.photoURL ? <AvatarImage src={user.photoURL} alt={user.displayName ?? ""} /> : null}
          <AvatarFallback>
            {user.displayName?.[0] ?? user.email?.[0]?.toUpperCase() ?? <UserIcon className="h-4 w-4" />}
          </AvatarFallback>
        </Avatar>
        <Button variant="ghost" size="sm" onClick={() => logout()} className="gap-1">
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Đăng xuất</span>
        </Button>
      </div>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-1">
          <LogIn className="h-4 w-4" />
          <span className="hidden sm:inline">Đăng nhập</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}</DialogTitle>
          <DialogDescription>
            Lưu lịch sử phân tích và suy ngẫm cá nhân trên Firebase Firestore.
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-3" onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="space-y-1.5">
              <Label htmlFor="name">Họ và tên</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nguyễn Văn A"
                required
              />
            </div>
          )}
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Mật khẩu</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Tối thiểu 6 ký tự"
              required
              minLength={6}
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" disabled={busy} className="w-full">
            {busy ? "Đang xử lý..." : mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}
          </Button>
          <Separator />
          <Button
            type="button"
            variant="outline"
            className="w-full"
            disabled={busy}
            onClick={() => google()}
          >
            Tiếp tục với Google
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            {mode === "login" ? (
              <>
                Chưa có tài khoản?{" "}
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => setMode("register")}
                >
                  Đăng ký
                </button>
              </>
            ) : (
              <>
                Đã có tài khoản?{" "}
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => setMode("login")}
                >
                  Đăng nhập
                </button>
              </>
            )}
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
