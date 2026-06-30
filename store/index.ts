import { create } from "zustand";
import type { TopicKey, AnalysisResult, ReflectionNote } from "@/types";
import type { UserProfile } from "@/types";

interface AnalysisState {
  topic: TopicKey;
  question: string;
  context: string;
  level: "beginner" | "intermediate" | "advanced";
  loading: boolean;
  result: string | null;
  history: AnalysisResult[];
  error: string | null;
  setTopic: (topic: TopicKey) => void;
  setQuestion: (q: string) => void;
  setContext: (c: string) => void;
  setLevel: (l: AnalysisState["level"]) => void;
  setLoading: (l: boolean) => void;
  setResult: (r: string | null) => void;
  setError: (e: string | null) => void;
  addHistory: (entry: AnalysisResult) => void;
  removeHistory: (id: string) => void;
  setHistory: (h: AnalysisResult[]) => void;
  reset: () => void;
}

export const useAnalysisStore = create<AnalysisState>((set) => ({
  topic: "ha-tang",
  question: "",
  context: "",
  level: "intermediate",
  loading: false,
  result: null,
  history: [],
  error: null,
  setTopic: (topic) => set({ topic }),
  setQuestion: (question) => set({ question }),
  setContext: (context) => set({ context }),
  setLevel: (level) => set({ level }),
  setLoading: (loading) => set({ loading }),
  setResult: (result) => set({ result }),
  setError: (error) => set({ error }),
  addHistory: (entry) => set((s) => ({ history: [entry, ...s.history].slice(0, 50) })),
  removeHistory: (id) => set((s) => ({ history: s.history.filter((h) => h.id !== id) })),
  setHistory: (history) => set({ history }),
  reset: () =>
    set({
      question: "",
      context: "",
      result: null,
      loading: false,
      error: null,
    }),
}));

interface AuthState {
  user: UserProfile | null;
  initializing: boolean;
  setUser: (u: UserProfile | null) => void;
  setInitializing: (v: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  initializing: true,
  setUser: (user) => set({ user }),
  setInitializing: (initializing) => set({ initializing }),
}));

interface ReflectionState {
  notes: ReflectionNote[];
  loading: boolean;
  setNotes: (n: ReflectionNote[]) => void;
  addNote: (n: ReflectionNote) => void;
  removeNote: (id: string) => void;
  setLoading: (l: boolean) => void;
}

export const useReflectionStore = create<ReflectionState>((set) => ({
  notes: [],
  loading: false,
  setNotes: (notes) => set({ notes }),
  addNote: (n) => set((s) => ({ notes: [n, ...s.notes].slice(0, 100) })),
  removeNote: (id) => set((s) => ({ notes: s.notes.filter((n) => n.id !== id) })),
  setLoading: (loading) => set({ loading }),
}));
