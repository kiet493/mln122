"use client";

import { useEffect } from "react";
import { useAuthStore, useAnalysisStore } from "@/store";
import { listUserAnalyses } from "@/services/firestore.service";

export function useAnalysisHistory() {
  const user = useAuthStore((s) => s.user);
  const history = useAnalysisStore((s) => s.history);
  const setHistory = useAnalysisStore((s) => s.setHistory);

  useEffect(() => {
    if (!user) {
      setHistory([]);
      return;
    }
    let cancelled = false;
    listUserAnalyses(user.uid)
      .then((items) => {
        if (!cancelled) setHistory(items);
      })
      .catch(() => {
        if (!cancelled) setHistory([]);
      });
    return () => {
      cancelled = true;
    };
  }, [user, setHistory]);

  return { history, hasUser: !!user };
}
