"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

interface LessonProgress {
  completed: boolean
  completedAt?: string
  quizScore?: number
  quizTotal?: number
  timeSpent?: number // seconds
}

interface ProgressState {
  progress: Record<string, LessonProgress>
  markLessonComplete: (slug: string) => void
  markLessonIncomplete: (slug: string) => void
  setQuizScore: (slug: string, score: number, total: number) => void
  addTimeSpent: (slug: string, seconds: number) => void
  getLessonProgress: (slug: string) => LessonProgress
  getCompletedCount: () => number
  getOverallProgress: (total: number) => number
  reset: () => void
}

const defaultProgress: LessonProgress = {
  completed: false,
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      progress: {},

      markLessonComplete: (slug) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [slug]: {
              ...state.progress[slug],
              completed: true,
              completedAt: new Date().toISOString(),
            },
          },
        })),

      markLessonIncomplete: (slug) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [slug]: {
              ...state.progress[slug],
              completed: false,
              completedAt: undefined,
            },
          },
        })),

      setQuizScore: (slug, score, total) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [slug]: {
              ...state.progress[slug],
              quizScore: score,
              quizTotal: total,
            },
          },
        })),

      addTimeSpent: (slug, seconds) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [slug]: {
              ...state.progress[slug],
              timeSpent: (state.progress[slug]?.timeSpent || 0) + seconds,
            },
          },
        })),

      getLessonProgress: (slug) => {
        return get().progress[slug] || defaultProgress
      },

      getCompletedCount: () => {
        return Object.values(get().progress).filter((p) => p.completed).length
      },

      getOverallProgress: (total) => {
        if (total === 0) return 0
        return Math.round((get().getCompletedCount() / total) * 100)
      },

      reset: () => set({ progress: {} }),
    }),
    {
      name: "java-prep-progress",
    }
  )
)
