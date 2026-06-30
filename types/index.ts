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
  id: string;
  slug: string;
  title: string;
  chapter: number;
  summary: string;
  keyTerms: { term: string; definition: string }[];
  sections: { heading: string; body: string }[];
}

export type HistoryCategory = "theory" | "revolution" | "vietnam" | "economics";

export interface HistoryEntry {
  id: string;
  year: string;
  title: string;
  excerpt: string;
  category: HistoryCategory;
  content: string;
  relatedIds?: string[];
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
  role?: "admin" | "user";
}

// Progress tracking types
export type AchievementId =
  | "first_analysis"
  | "ten_analyses"
  | "fifty_analyses"
  | "first_reflection"
  | "five_reflections"
  | "all_chapters_read"
  | "streak_3"
  | "streak_7"
  | "streak_30"
  | "quiz_perfect"
  | "flashcard_master";

export interface Achievement {
  id: AchievementId;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: number;
}

export interface UserProgress {
  readChapters: string[];
  completedQuizzes: { chapter: string; score: number }[];
  streakDays: number;
  lastActiveDate: string;
  totalAnalyses: number;
  totalReflections: number;
  achievements: Achievement[];
  weeklyActivity: { date: string; count: number }[];
}

export interface FlashcardData {
  id: string;
  chapter: string;
  front: string;
  back: string;
  difficulty: "easy" | "medium" | "hard";
  nextReview?: number;
  reviewCount: number;
}

export interface QuizQuestion {
  id: string;
  chapter?: string;
  question: string;
  options: string[];
  correctIndex: number | number[];
  explanation: string;
  difficulty?: "easy" | "medium" | "hard";
  multiSelect?: boolean;
}

export interface Bookmark {
  id: string;
  type: "theory" | "case" | "history" | "flashcard";
  refId: string;
  createdAt: number;
}
