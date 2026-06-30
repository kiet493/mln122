"use client";

import { useState } from "react";
import type { TopicKey } from "@/types";
import { useAnalysisStore } from "@/store";

interface AnalyzePayload {
  topic: TopicKey;
  question: string;
  context?: string;
  level?: "beginner" | "intermediate" | "advanced";
}

interface AnalyzeResponse {
  response: string;
  durationMs: number;
}

export function useAnalyze() {
  const [error, setError] = useState<string | null>(null);
  const setLoading = useAnalysisStore((s) => s.setLoading);
  const setResult = useAnalysisStore((s) => s.setResult);

  async function analyze(payload: AnalyzePayload): Promise<AnalyzeResponse | null> {
    setError(null);
    setLoading(true);
    const start = performance.now();
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error ?? "Analyze request failed");
      }
      const durationMs = Math.round(performance.now() - start);
      const text: string = data.response ?? "";
      setResult(text);
      return { response: text, durationMs };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      setResult(null);
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { analyze, error };
}
