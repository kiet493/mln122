"use client";

import { useEffect } from "react";
import { watchAuth } from "@/services/auth.service";
import { useAuthStore } from "@/store";

export function useAuthWatcher() {
  const setUser = useAuthStore((s) => s.setUser);
  const setInitializing = useAuthStore((s) => s.setInitializing);

  useEffect(() => {
    setInitializing(true);
    const unsub = watchAuth((u) => {
      setUser(u);
      setInitializing(false);
    });
    return () => unsub();
  }, [setUser, setInitializing]);
}
