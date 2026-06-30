"use client";

import { useAuthWatcher } from "@/hooks/use-auth-watcher";

export function AuthBootstrap() {
  useAuthWatcher();
  return null;
}
