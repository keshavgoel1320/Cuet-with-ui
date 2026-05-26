import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface AttemptRecord {
  id: string;
  questionId: string;
  subjectSlug: string;
  chapterSlug: string;
  selectedOption: number;
  correctOption: number;
  isCorrect: boolean;
  timestamp: number;
}

interface PerformanceState {
  attempts: AttemptRecord[];
  addAttempt: (attempt: Omit<AttemptRecord, 'id' | 'timestamp'>) => void;
  clearAttempts: () => void;
}

export const usePerformanceStore = create<PerformanceState>()(
  persist(
    (set) => ({
      attempts: [],
      addAttempt: (attempt) =>
        set((state) => ({
          attempts: [
            ...state.attempts,
            {
              ...attempt,
              id: Math.random().toString(36).substring(2, 10),
              timestamp: Date.now(),
            },
          ],
        })),
      clearAttempts: () => set({ attempts: [] }),
    }),
    {
      name: 'cuet-performance-storage',
    }
  )
);
