"use client";

import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  className?: string;
}

export function LoadingSkeleton({ className }: LoadingSkeletonProps) {
  return (
    <div className={cn("space-y-3 animate-pulse", className)}>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-muted" />
        <div className="h-5 w-32 bg-muted rounded" />
      </div>
      <div className="space-y-2 pl-8">
        <div className="h-3 w-full bg-muted rounded" />
        <div className="h-3 w-5/6 bg-muted rounded" />
        <div className="h-3 w-4/6 bg-muted rounded" />
      </div>
      <div className="h-3 w-full bg-muted rounded" />
      <div className="h-3 w-3/4 bg-muted rounded" />
    </div>
  );
}
