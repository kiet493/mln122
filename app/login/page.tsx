"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, updateProfile } from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { GraduationCap, Loader2, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

function isAdminEmail(email: string): boolean {
  const adminEmails = process.env.NEXT_PUBLIC_ADMIN_EMAILS?.split(",").map((e) => e.trim().toLowerCase()) || [];
  return adminEmails.includes(email.toLowerCase());
}

async function saveUserToFirestore(userId: string, email: string, displayName: string | null) {
  const userRef = doc(db, "users", userId);
  const userDoc = await getDoc(userRef);

  // Chỉ tạo mới nếu chưa có
  if (!userDoc.exists()) {
    await setDoc(userRef, {
      email: email,
      displayName: displayName || "Người dùng",
      role: isAdminEmail(email) ? "admin" : "user",
      createdAt: serverTimestamp(),
      lastLogin: serverTimestamp(),
    });
  } else {
    // Cập nhật lastLogin nếu đã có
    await setDoc(userRef, { lastLogin: serverTimestamp() }, { merge: true });
  }
}

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      await saveUserToFirestore(result.user.uid, email, result.user.displayName);
      // Admin điều hướng về /admin, user thường về trang chủ
      router.push(isAdminEmail(email) ? "/admin" : "/");
    } catch (err: unknown) {
      const errorCode = (err as { code?: string })?.code;
      if (errorCode === "auth/invalid-credential" || errorCode === "auth/wrong-password") {
        setError("Email hoặc mật khẩu không đúng");
      } else if (errorCode === "auth/user-not-found") {
        setError("Tài khoản không tồn tại");
      } else {
        setError("Đăng nhập thất bại. Vui lòng thử lại.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(result.user, { displayName: name });
      await saveUserToFirestore(result.user.uid, email, name);
      router.push("/");
    } catch (err: unknown) {
      const errorCode = (err as { code?: string })?.code;
      if (errorCode === "auth/email-already-in-use") {
        setError("Email đã được sử dụng");
      } else if (errorCode === "auth/weak-password") {
        setError("Mật khẩu phải có ít nhất 6 ký tự");
      } else {
        setError("Đăng ký thất bại. Vui lòng thử lại.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setLoading(true);
    setError("");

    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const userEmail = result.user.email || "";
      const displayName = result.user.displayName;
      await saveUserToFirestore(result.user.uid, userEmail, displayName);
      router.push(isAdminEmail(userEmail) ? "/admin" : "/");
    } catch (err: unknown) {
      const errorCode = (err as { code?: string })?.code;
      if (errorCode === "auth/popup-closed-by-user") {
        // User cancelled, do nothing
      } else {
        setError("Đăng nhập Google thất bại. Vui lòng thử lại.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="grid h-14 w-14 place-items-center rounded-xl bg-primary text-primary-foreground shadow-lg">
              <GraduationCap className="h-7 w-7" />
            </div>
          </div>
          <div>
            <CardTitle className="text-2xl">MarxLens</CardTitle>
            <CardDescription>
              {mode === "login" ? "Đăng nhập tài khoản của bạn" : "Tạo tài khoản mới"}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={mode === "login" ? handleLogin : handleRegister} className="space-y-4">
            {mode === "register" && (
              <div className="space-y-2">
                <Label htmlFor="name">Họ và tên</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Nguyễn Văn A"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mật khẩu</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Tối thiểu 6 ký tự"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              {mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}
            </Button>

            <Separator />

            <Button type="button" variant="outline" className="w-full" onClick={handleGoogle} disabled={loading}>
              Tiếp tục với Google
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              {mode === "login" ? (
                <>
                  Chưa có tài khoản?{" "}
                  <button type="button" className="text-primary hover:underline" onClick={() => setMode("register")}>
                    Đăng ký
                  </button>
                </>
              ) : (
                <>
                  Đã có tài khoản?{" "}
                  <button type="button" className="text-primary hover:underline" onClick={() => setMode("login")}>
                    Đăng nhập
                  </button>
                </>
              )}
            </p>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">
              ← Quay về trang chủ
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
