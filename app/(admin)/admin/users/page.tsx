"use client";

import { useState, useEffect } from "react";
import { collection, getDocs, query, orderBy, doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Loader2, Search, Shield, User as UserIcon, Mail, Calendar, Edit2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/common/toast";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface AdminUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL?: string | null;
  role: "admin" | "user";
  createdAt?: string;
  lastLogin?: string;
}

const ADMIN_EMAILS = [
  "admin@marxlens.app",
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingUser, setEditingUser] = useState<string | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      // Get all authenticated users from Firestore
      // Note: For a production app, you'd use Firebase Admin SDK or Cloud Functions
      // to list users from Authentication, not Firestore
      
      // For now, we try to get users from a "users" collection
      // that gets created when users first sign in (via Cloud Functions or client code)
      const usersRef = collection(db, "users");
      const q = query(usersRef, orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      
      const loadedUsers: AdminUser[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          uid: doc.id,
          email: data.email || null,
          displayName: data.displayName || null,
          photoURL: data.photoURL || null,
          role: ADMIN_EMAILS.includes(data.email?.toLowerCase() ?? "") ? "admin" : "user",
          createdAt: data.createdAt?.toDate?.()?.toLocaleDateString("vi-VN") || "",
          lastLogin: data.lastLogin?.toDate?.()?.toLocaleDateString("vi-VN") || "",
        };
      });

      setUsers(loadedUsers);
    } catch (err) {
      console.error("Error loading users:", err);
      toast({ title: "Lỗi khi tải danh sách người dùng", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  async function updateUserRole(uid: string, newRole: "admin" | "user") {
    try {
      const userRef = doc(db, "users", uid);
      await updateDoc(userRef, { role: newRole });
      
      setUsers((prev) =>
        prev.map((u) => (u.uid === uid ? { ...u, role: newRole } : u))
      );
      
      toast({ title: `Đã cập nhật quyền thành ${newRole === "admin" ? "Admin" : "User"}` });
      setEditingUser(null);
    } catch (err) {
      console.error("Error updating user role:", err);
      toast({ title: "Lỗi khi cập nhật quyền", variant: "destructive" });
    }
  }

  // Filter users by search term
  const filteredUsers = users.filter(
    (u) =>
      (u.email?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
      (u.displayName?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
      u.uid.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Quản lý Users</h1>
          <p className="text-muted-foreground">
            Xem và quản lý tài khoản người dùng ({filteredUsers.length} người dùng)
          </p>
        </div>
        <Button variant="outline" onClick={loadUsers} className="gap-2">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Làm mới
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Tìm kiếm theo email, tên hoặc UID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Users List */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách người dùng</CardTitle>
          <CardDescription>
            Quản lý quyền truy cập của người dùng
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredUsers.length === 0 ? (
            <div className="text-center py-12">
              <UserIcon className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground">
                {searchTerm
                  ? "Không tìm thấy người dùng nào."
                  : "Chưa có người dùng nào đăng ký."}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredUsers.map((user) => (
                <div
                  key={user.uid}
                  className="flex items-center gap-4 p-4 rounded-lg border bg-card"
                >
                  <Avatar className="h-10 w-10">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName ?? ""} className="h-full w-full object-cover rounded-full" />
                    ) : (
                      <AvatarFallback>
                        {user.displayName?.[0] ?? user.email?.[0]?.toUpperCase() ?? "?"}
                      </AvatarFallback>
                    )}
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium truncate">
                        {user.displayName || "Không có tên"}
                      </p>
                      <Badge
                        variant={user.role === "admin" ? "default" : "outline"}
                        className="text-xs"
                      >
                        {user.role === "admin" ? (
                          <><Shield className="h-3 w-3 mr-1" />Admin</>
                        ) : "User"}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                      <span className="flex items-center gap-1 truncate">
                        <Mail className="h-3 w-3" />
                        {user.email || "Không có email"}
                      </span>
                      {user.createdAt && (
                        <span className="flex items-center gap-1 shrink-0">
                          <Calendar className="h-3 w-3" />
                          {user.createdAt}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {editingUser === user.uid ? (
                      <>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => updateUserRole(user.uid, "admin")}
                        >
                          <Shield className="h-4 w-4 mr-1" />
                          Admin
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => updateUserRole(user.uid, "user")}
                        >
                          <UserIcon className="h-4 w-4 mr-1" />
                          User
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setEditingUser(null)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </>
                    ) : (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setEditingUser(user.uid)}
                      >
                        <Edit2 className="h-4 w-4 mr-1" />
                        Sửa
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Thông tin</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>
            - Danh sách người dùng được lấy từ Firestore collection <code className="bg-muted px-1 rounded">users</code>.
          </p>
          <p>
            - Để tự động tạo document khi user đăng ký, bạn có thể thêm Cloud Function hoặc tạo document khi user đăng nhập lần đầu.
          </p>
          <p>
            - Admin được xác định bằng email trong danh sách <code className="bg-muted px-1 rounded">ADMIN_EMAILS</code>.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
