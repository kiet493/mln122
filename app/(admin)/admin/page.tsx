"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { getQuizQuestions } from "@/lib/quiz-firestore";
import { getTheoryModules } from "@/lib/theory-firestore";
import { collection, getDocs, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Users, BookOpen, TrendingUp, Activity, FileText, Plus, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { TheoryModule } from "@/types";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalQuizzes: 0,
    totalTheory: 0,
    totalAnalyses: 0,
    totalReflections: 0,
  });
  const [theoryModules, setTheoryModules] = useState<TheoryModule[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const [quizzes, theoryData] = await Promise.all([
          getQuizQuestions(),
          getTheoryModules(),
        ]);

        setTheoryModules(theoryData);
        
        // Count users (from Firestore users collection)
        // Note: In production, you might want to use Firebase Admin SDK or Cloud Functions
        // For now, we'll try to get users from a custom users collection
        let totalUsers = 0;
        try {
          const usersRef = collection(db, "users");
          const usersSnap = await getDocs(query(usersRef));
          totalUsers = usersSnap.size;
        } catch {
          // Collection might not exist
        }
        
        // Count analyses
        let totalAnalyses = 0;
        try {
          const analysesRef = collection(db, "analyses");
          const analysesSnap = await getDocs(query(analysesRef));
          totalAnalyses = analysesSnap.size;
        } catch {
          // Collection might not exist
        }
        
        // Count reflections
        let totalReflections = 0;
        try {
          const reflectionsRef = collection(db, "reflections");
          const reflectionsSnap = await getDocs(query(reflectionsRef));
          totalReflections = reflectionsSnap.size;
        } catch {
          // Collection might not exist
        }

        setStats({
          totalUsers,
          totalQuizzes: quizzes.length,
          totalTheory: theoryModules.length,
          totalAnalyses,
          totalReflections,
        });
      } catch (err) {
        console.error("Error loading stats:", err);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  const statCards = [
    {
      title: "Người dùng",
      value: stats.totalUsers,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      title: "Lý thuyết",
      value: stats.totalTheory,
      icon: FileText,
      color: "text-indigo-600",
      bgColor: "bg-indigo-100 dark:bg-indigo-900/30",
    },
    {
      title: "Câu hỏi Quiz",
      value: stats.totalQuizzes,
      icon: BookOpen,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/30",
    },
    {
      title: "Phân tích",
      value: stats.totalAnalyses,
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
    {
      title: "Suy ngẫm",
      value: stats.totalReflections,
      icon: Activity,
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-900/30",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Chào mừng {auth.currentUser?.email} đến với trang quản trị MarxLens
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="h-8 w-16 bg-muted rounded animate-pulse" />
                ) : (
                  <div className="text-3xl font-bold">{stat.value}</div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Thao tác nhanh</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link
                href="/admin/theory"
                className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
                  <FileText className="h-5 w-5 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Quản lý Lý thuyết</p>
                  <p className="text-sm text-muted-foreground">Thêm, sửa, xoá chương</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/admin/quiz"
                className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                  <BookOpen className="h-5 w-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Quản lý Quiz</p>
                  <p className="text-sm text-muted-foreground">Thêm, sửa, xoá câu hỏi</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/admin/users"
                className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Quản lý Users</p>
                  <p className="text-sm text-muted-foreground">Xem danh sách người dùng</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Thông tin hệ thống</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Phiên bản</span>
                <span className="font-medium">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tài khoản</span>
                <span className="font-medium">{auth.currentUser?.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">UID</span>
                <span className="font-mono text-xs">{auth.currentUser?.uid}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Theory Chapters Panel */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Danh sách chương ({theoryModules.length})</CardTitle>
            <Button size="sm" asChild>
              <Link href="/admin/theory">
                <Plus className="h-4 w-4 mr-1" />
                Thêm
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-16 bg-muted rounded animate-pulse" />
                ))}
              </div>
            ) : theoryModules.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="h-10 w-10 mx-auto mb-2 opacity-50" />
                <p>Chưa có chương nào</p>
                <Button variant="outline" size="sm" className="mt-3" asChild>
                  <Link href="/admin/theory">
                    <Plus className="h-4 w-4 mr-1" />
                    Thêm chương đầu tiên
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {theoryModules.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                  >
                    <Badge variant="outline" className="shrink-0">
                      {m.chapter}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{m.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{m.summary}</p>
                    </div>
                    <Link
                      href="/admin/theory"
                      className="p-1 hover:bg-muted rounded"
                    >
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
