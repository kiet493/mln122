/**
 * Topic focus tags used to constrain the AI analysis scope.
 */
export type TopicKey =
  | "ha-tang"
  | "gia-tri"
  | "tien-te"
  | "tu-ban"
  | "canh-tranh"
  | "tu-buyen"
  | "xa-hoi"
  | "cong-san";

export interface Topic {
  key: TopicKey;
  label: string;
  short: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  context: string;
  question: string;
  hint: string;
  topics: TopicKey[];
  difficulty: "beginner" | "intermediate" | "advanced";
}

export interface TheoryModule {
  slug: string;
  title: string;
  chapter: number;
  summary: string;
  keyTerms: { term: string; definition: string }[];
  sections: { heading: string; body: string }[];
}

export interface HistoryEntry {
  year: string;
  title: string;
  excerpt: string;
}

export interface AnalysisResult {
  id: string;
  userId?: string;
  topic: TopicKey;
  question: string;
  context?: string;
  response: string;
  reflection?: string;
  level?: "beginner" | "intermediate" | "advanced";
  createdAt: number;
  durationMs?: number;
}

export interface ReflectionNote {
  id: string;
  userId: string;
  prompt: string;
  content: string;
  createdAt: number;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL?: string | null;
}
