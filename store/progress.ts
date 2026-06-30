import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserProgress, Achievement, AchievementId, Bookmark } from "@/types";

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  { id: "first_analysis", title: "Khởi đầu", description: "Hoàn thành phân tích đầu tiên", icon: "🎯" },
  { id: "ten_analyses", title: "Nghiên cứu chăm chỉ", description: "Hoàn thành 10 phân tích", icon: "📚" },
  { id: "fifty_analyses", title: "Chuyên gia", description: "Hoàn thành 50 phân tích", icon: "🏆" },
  { id: "first_reflection", title: "Suy ngẫm", description: "Viết suy ngẫm đầu tiên", icon: "💭" },
  { id: "five_reflections", title: "Tư duy sâu", description: "Viết 5 suy ngẫm", icon: "🧠" },
  { id: "all_chapters_read", title: "Hoàn thành", description: "Đọc hết 5 chương", icon: "📖" },
  { id: "streak_3", title: "3 ngày liên tiếp", description: "Học 3 ngày liên tiếp", icon: "🔥" },
  { id: "streak_7", title: "1 tuần", description: "Học 7 ngày liên tiếp", icon: "⭐" },
  { id: "streak_30", title: "Tháng này là của ta", description: "Học 30 ngày liên tiếp", icon: "👑" },
  { id: "quiz_perfect", title: "Hoàn hảo", description: "Đạt 100% trong quiz", icon: "💯" },
  { id: "flashcard_master", title: "Flashcard Master", description: "Hoàn thành 100 flashcards", icon: "🃏" },
];

function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

function updateStreak(prev: UserProgress): number {
  const today = getToday();
  const lastActive = prev.lastActiveDate;

  if (!lastActive) return 1;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];

  if (lastActive === today) return prev.streakDays;
  if (lastActive === yesterdayStr) return prev.streakDays + 1;
  return 1;
}

function checkAchievements(progress: UserProgress): AchievementId[] {
  const newlyUnlocked: AchievementId[] = [];

  if (progress.totalAnalyses >= 1 && !progress.achievements.find(a => a.id === "first_analysis")) {
    newlyUnlocked.push("first_analysis");
  }
  if (progress.totalAnalyses >= 10 && !progress.achievements.find(a => a.id === "ten_analyses")) {
    newlyUnlocked.push("ten_analyses");
  }
  if (progress.totalAnalyses >= 50 && !progress.achievements.find(a => a.id === "fifty_analyses")) {
    newlyUnlocked.push("fifty_analyses");
  }
  if (progress.totalReflections >= 1 && !progress.achievements.find(a => a.id === "first_reflection")) {
    newlyUnlocked.push("first_reflection");
  }
  if (progress.totalReflections >= 5 && !progress.achievements.find(a => a.id === "five_reflections")) {
    newlyUnlocked.push("five_reflections");
  }
  if (progress.readChapters.length >= 5 && !progress.achievements.find(a => a.id === "all_chapters_read")) {
    newlyUnlocked.push("all_chapters_read");
  }
  if (progress.streakDays >= 3 && !progress.achievements.find(a => a.id === "streak_3")) {
    newlyUnlocked.push("streak_3");
  }
  if (progress.streakDays >= 7 && !progress.achievements.find(a => a.id === "streak_7")) {
    newlyUnlocked.push("streak_7");
  }
  if (progress.streakDays >= 30 && !progress.achievements.find(a => a.id === "streak_30")) {
    newlyUnlocked.push("streak_30");
  }

  return newlyUnlocked;
}

interface ProgressState {
  progress: UserProgress;
  bookmarks: Bookmark[];

  markChapterRead: (chapterSlug: string) => Achievement[];
  incrementAnalyses: () => Achievement[];
  incrementReflections: () => Achievement[];
  addBookmark: (type: Bookmark["type"], refId: string) => void;
  removeBookmark: (id: string) => void;
  isBookmarked: (type: Bookmark["type"], refId: string) => boolean;
  getAchievementProgress: () => { total: number; unlocked: number };
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      progress: {
        readChapters: [],
        completedQuizzes: [],
        streakDays: 0,
        lastActiveDate: "",
        totalAnalyses: 0,
        totalReflections: 0,
        achievements: [],
        weeklyActivity: [],
      },
      bookmarks: [],

      markChapterRead: (chapterSlug) => {
        const state = get();
        if (state.progress.readChapters.includes(chapterSlug)) return [];

        const newProgress = {
          ...state.progress,
          readChapters: [...state.progress.readChapters, chapterSlug],
        };
        const newAchievementIds = checkAchievements(newProgress);

        if (newAchievementIds.length > 0) {
          newProgress.achievements = [
            ...newProgress.achievements,
            ...newAchievementIds.map((id) => ({
              ...DEFAULT_ACHIEVEMENTS.find((a) => a.id === id)!,
              unlockedAt: Date.now(),
            })),
          ];
        }

        set({ progress: newProgress });
        return newAchievementIds.map((id) => DEFAULT_ACHIEVEMENTS.find((a) => a.id === id)!).filter(Boolean);
      },

      incrementAnalyses: () => {
        const state = get();
        const newStreak = updateStreak(state.progress);
        const newProgress = {
          ...state.progress,
          totalAnalyses: state.progress.totalAnalyses + 1,
          streakDays: newStreak,
          lastActiveDate: getToday(),
          weeklyActivity: updateWeeklyActivity(state.progress.weeklyActivity),
        };
        const newAchievementIds = checkAchievements(newProgress);

        if (newAchievementIds.length > 0) {
          newProgress.achievements = [
            ...newProgress.achievements,
            ...newAchievementIds.map((id) => ({
              ...DEFAULT_ACHIEVEMENTS.find((a) => a.id === id)!,
              unlockedAt: Date.now(),
            })),
          ];
        }

        set({ progress: newProgress });
        return newAchievementIds.map((id) => DEFAULT_ACHIEVEMENTS.find((a) => a.id === id)!).filter(Boolean);
      },

      incrementReflections: () => {
        const state = get();
        const newProgress = {
          ...state.progress,
          totalReflections: state.progress.totalReflections + 1,
          lastActiveDate: getToday(),
        };
        const newAchievementIds = checkAchievements(newProgress);

        if (newAchievementIds.length > 0) {
          newProgress.achievements = [
            ...newProgress.achievements,
            ...newAchievementIds.map((id) => ({
              ...DEFAULT_ACHIEVEMENTS.find((a) => a.id === id)!,
              unlockedAt: Date.now(),
            })),
          ];
        }

        set({ progress: newProgress });
        return newAchievementIds.map((id) => DEFAULT_ACHIEVEMENTS.find((a) => a.id === id)!).filter(Boolean);
      },

      addBookmark: (type, refId) => {
        const bookmark: Bookmark = {
          id: `bookmark-${Date.now()}`,
          type,
          refId,
          createdAt: Date.now(),
        };
        set((s) => ({ bookmarks: [...s.bookmarks, bookmark] }));
      },

      removeBookmark: (id) => {
        set((s) => ({ bookmarks: s.bookmarks.filter((b) => b.id !== id) }));
      },

      isBookmarked: (type, refId) => {
        return get().bookmarks.some((b) => b.type === type && b.refId === refId);
      },

      getAchievementProgress: () => {
        const { progress } = get();
        return {
          total: DEFAULT_ACHIEVEMENTS.length,
          unlocked: progress.achievements.length,
        };
      },
    }),
    {
      name: "marxlens-progress",
    }
  )
);

function updateWeeklyActivity(weekly: { date: string; count: number }[]): { date: string; count: number }[] {
  const today = getToday();
  const existing = weekly.find((w) => w.date === today);

  if (existing) {
    return weekly.map((w) => (w.date === today ? { ...w, count: w.count + 1 } : w));
  }

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const filtered = weekly.filter((w) => {
    const date = new Date(w.date);
    return date >= sevenDaysAgo;
  });

  return [...filtered, { date: today, count: 1 }];
}

export { DEFAULT_ACHIEVEMENTS };
