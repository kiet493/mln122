"use client";

import { useRouter } from "next/navigation";
import { LogOut, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCurrentUser } from "@/hooks/use-current-user";

export function UserMenu() {
  const { user, loading } = useCurrentUser();
  const router = useRouter();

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
        <Button variant="ghost" size="sm" onClick={() => {
          // Import signOut dynamically to avoid circular deps
          import("@/services/auth.service").then(({ signOutCurrent }) => signOutCurrent());
        }} className="gap-1">
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Đăng xuất</span>
        </Button>
      </div>
    );
  }

  return (
    <Button variant="outline" size="sm" className="gap-1" onClick={() => router.push("/login")}>
      <UserIcon className="h-4 w-4" />
      <span className="hidden sm:inline">Đăng nhập</span>
    </Button>
  );
}
