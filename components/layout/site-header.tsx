"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Menu, X, GraduationCap, ChevronDown, BookMarked, Bookmark, Settings, History, BrainCircuit } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { UserMenu } from "@/components/layout/user-menu";
import { GlobalSearch } from "@/components/common/global-search";
import { useIsAdmin } from "@/components/layout/admin-context";

const MAIN_NAV = [
  { label: "Trang chủ", href: "/" },
  { label: "Phân tích AI", href: "/analyze" },
  { label: "Tình huống", href: "/cases" },
  { label: "Lý thuyết", href: "/theory" },
];

const MORE_NAV: { label: string; href: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: "Suy ngẫm", href: "/reflection", icon: BrainCircuit },
  { label: "Lịch sử", href: "/history", icon: History },
  { label: "Quiz & Flashcards", href: "/quiz", icon: BookMarked },
  { label: "Bookmarks", href: "/bookmarks", icon: Bookmark },
  { label: "Cài đặt", href: "/settings", icon: Settings },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const { isAdmin, loading } = useIsAdmin();

  // Chỉ ẩn header khi đã load xong VÀ là admin (admin có header riêng)
  if (!loading && isAdmin) return null;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <GraduationCap className="h-4 w-4" />
          </span>
          <span className="font-semibold tracking-tight hidden sm:block">MarxLens</span>
        </Link>

        {/* Main Navigation - Desktop */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {MAIN_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                pathname === item.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              )}
            >
              {item.label}
            </Link>
          ))}

          {/* More Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowMore(!showMore)}
              className={cn(
                "flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                MORE_NAV.some((item) => pathname === item.href)
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              )}
            >
              Thêm
              <ChevronDown className={cn("h-3 w-3 transition-transform", showMore && "rotate-180")} />
            </button>

            {showMore && (
              <>
                <div className="fixed inset-0" onClick={() => setShowMore(false)} />
                <div className="absolute top-full left-0 mt-1 w-48 rounded-lg border bg-background shadow-lg animate-in fade-in-0 zoom-in-95 slide-in-from-top-2">
                  <div className="p-1">
                    {MORE_NAV.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setShowMore(false)}
                          className={cn(
                            "flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors",
                            pathname === item.href
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                          )}
                        >
                          <Icon className="h-4 w-4" />
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </nav>

        {/* Quick Actions - Desktop */}
        <div className="hidden lg:flex items-center gap-2">
          <GlobalSearch />
          <Link href="/analyze">
            <Button size="sm" className="gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Phân tích</span>
            </Button>
          </Link>
          <Link href="/quiz">
            <Button size="sm" variant="outline" className="gap-1.5">
              <BookMarked className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Quiz</span>
            </Button>
          </Link>
          <ThemeToggle />
          <UserMenu />
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-1.5">
          <GlobalSearch />
          <Link href="/analyze">
            <Button size="sm" className="gap-1">
              <Sparkles className="h-3.5 w-3.5" />
            </Button>
          </Link>
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted/50 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background animate-in slide-in-from-top-2">
          <nav className="container py-3 space-y-0.5">
            {[...MAIN_NAV, ...MORE_NAV].map((item) => {
              const Icon = "icon" in item ? (item.icon as React.ComponentType<{ className?: string }>) : null;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-md transition-colors",
                    pathname === item.href
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                  )}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="container py-3 border-t border-border/60 flex items-center justify-between">
            <ThemeToggle />
            <UserMenu />
          </div>
        </div>
      )}
    </header>
  );
}
