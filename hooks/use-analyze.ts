"use client";

import { useState, useCallback } from "react";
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
  provider?: string;
  model?: string;
}

interface AnalyzeError {
  message: string;
  retryable: boolean;
}

function parseError(data: unknown): AnalyzeError {
  if (typeof data === "object" && data !== null) {
    const d = data as Record<string, unknown>;
    if (typeof d.error === "string") {
      return {
        message: d.error,
        retryable: d.retryable === true,
      };
    }
  }
  return { message: "Unknown error", retryable: true };
}

export function useAnalyze() {
  const [error, setError] = useState<string | null>(null);
  const [retryable, setRetryable] = useState(false);
  const [provider, setProvider] = useState<string | null>(null);
  const [model, setModel] = useState<string | null>(null);
  const setLoading = useAnalysisStore((s) => s.setLoading);
  const setResult = useAnalysisStore((s) => s.setResult);

  const analyze = useCallback(
    async (payload: AnalyzePayload): Promise<AnalyzeResponse | null> => {
      setError(null);
      setRetryable(false);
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
          const parsed = parseError(data);
          setError(parsed.message);
          setRetryable(parsed.retryable);
          setResult(null);
          return null;
        }

        const durationMs = Math.round(performance.now() - start);
        const text: string = data.response ?? "";

        setResult(text);
        setProvider(data.provider ?? null);
        setModel(data.model ?? null);

        return { response: text, durationMs, provider: data.provider, model: data.model };
      } catch (err) {
        const message = err instanceof Error ? err.message : "Network error";
        setError(message);
        setRetryable(true);
        setResult(null);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setResult]
  );

  const clearError = useCallback(() => {
    setError(null);
    setRetryable(false);
  }, []);

  return { analyze, error, retryable, clearError, provider, model };
}
