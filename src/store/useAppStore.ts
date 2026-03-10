import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type MoodType = 'happy' | 'calm' | 'anxious' | 'sad' | 'angry';

export interface MoodEntry {
  id: string;
  mood: MoodType;
  note: string;
  timestamp: number;
}

export interface CompletedLesson {
  id: string;
  courseId: string;
  timestamp: number;
}

export interface SessionEntry {
  id: string;
  type: 'focus' | 'breathe';
  duration: number; // in minutes
  timestamp: number;
}

export interface DailyChallenge {
  id: string;
  date: string; // YYYY-MM-DD
  type: 'mood' | 'breathe' | 'focus' | 'lesson';
  description: string;
  target: number;
  progress: number;
  completed: boolean;
}

interface UserState {
  name: string;
  streak: number;
  lastLoginDate: string | null;
  xp: number;
  level: number;
  moodHistory: MoodEntry[];
  completedSessions: number; // Legacy counter, keep for now
  sessionsHistory: SessionEntry[];
  completedCourses: string[]; // Course IDs
  completedLessons: CompletedLesson[];
  achievements: string[];
  dailyChallenge: DailyChallenge | null;
  language: 'pt' | 'en' | 'es';
  hasCompletedOnboarding: boolean;
  
  // Actions
  setName: (name: string) => void;
  setLanguage: (lang: 'pt' | 'en' | 'es') => void;
  completeOnboarding: () => void;
  addMood: (mood: MoodType, note: string) => void;
  incrementStreak: () => void;
  addXP: (amount: number) => void;
  completeSession: (type: 'focus' | 'breathe', duration: number) => void;
  completeLesson: (lessonId: string, courseId: string) => void;
  completeCourse: (courseId: string) => void;
  unlockAchievement: (id: string) => void;
  generateDailyChallenge: () => void;
  checkDailyChallenge: (type: 'mood' | 'breathe' | 'focus' | 'lesson', value?: number) => void;
}

export const useAppStore = create<UserState>()(
  persist(
    (set, get) => ({
      name: 'Viajante',
      streak: 0,
      lastLoginDate: null,
      xp: 0,
      level: 1,
      moodHistory: [],
      completedSessions: 0,
      sessionsHistory: [],
      completedCourses: [],
      completedLessons: [],
      achievements: [],
      dailyChallenge: null,
      language: 'pt',
      hasCompletedOnboarding: false,

      setName: (name) => set({ name }),
      setLanguage: (language) => set({ language }),
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),

      addMood: (mood, note) => {
        const newEntry: MoodEntry = {
          id: crypto.randomUUID(),
          mood,
          note,
          timestamp: Date.now(),
        };
        
        set((state) => {
          const newHistory = [newEntry, ...state.moodHistory];
          
          // Check for achievements
          const moodCount = newHistory.length;
          const newAchievements = [...state.achievements];
          
          if (moodCount === 1 && !state.achievements.includes('first_mood')) {
            newAchievements.push('first_mood');
          }
          if (moodCount === 10 && !state.achievements.includes('10_moods')) {
            newAchievements.push('10_moods');
          }

          return { 
            moodHistory: newHistory,
            achievements: newAchievements,
            xp: state.xp + 10 // XP for logging mood
          };
        });
        
        get().checkDailyChallenge('mood');
      },

      incrementStreak: () => {
        const today = new Date().toISOString().split('T')[0];
        const { lastLoginDate, streak } = get();

        if (lastLoginDate !== today) {
            // If last login was yesterday, increment. If older, reset to 1. If today, do nothing.
            // Simplified logic: Just check if last login was yesterday for streak continuation
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];

            let newStreak = 1;
            if (lastLoginDate === yesterdayStr) {
                newStreak = streak + 1;
            } else if (lastLoginDate === today) {
                newStreak = streak;
            }

            set({ streak: newStreak, lastLoginDate: today });
            
            if (newStreak === 7 && !get().achievements.includes('7_day_streak')) {
                get().unlockAchievement('7_day_streak');
            }
        }
        
        // Ensure challenge exists for today
        get().generateDailyChallenge();
      },

      addXP: (amount) => set((state) => {
        const newXP = state.xp + amount;
        const newLevel = Math.floor(newXP / 100) + 1; // Simple level logic
        return { xp: newXP, level: newLevel };
      }),

      completeSession: (type, duration) => {
        set((state) => {
          const newCount = state.completedSessions + 1;
          const newSession: SessionEntry = {
            id: crypto.randomUUID(),
            type,
            duration,
            timestamp: Date.now(),
          };
          const newHistory = [newSession, ...state.sessionsHistory];
          const newAchievements = [...state.achievements];
          
          if (newCount === 1 && !state.achievements.includes('first_session')) {
              newAchievements.push('first_session');
          }

          return { 
              completedSessions: newCount,
              sessionsHistory: newHistory,
              achievements: newAchievements,
              xp: state.xp + 20 // XP for completing a session
          };
        });
        
        get().checkDailyChallenge(type);
      },

      completeLesson: (lessonId, courseId) => {
        set((state) => {
          // Prevent duplicates for the same lesson
          if (state.completedLessons.some(l => l.id === lessonId && l.courseId === courseId)) {
            return {};
          }

          const newLesson: CompletedLesson = {
            id: lessonId,
            courseId,
            timestamp: Date.now(),
          };

          return {
            completedLessons: [...state.completedLessons, newLesson],
            xp: state.xp + 15 // XP for completing a lesson
          };
        });
        
        get().checkDailyChallenge('lesson');
      },

      completeCourse: (courseId) => set((state) => {
        if (state.completedCourses.includes(courseId)) {
          return {};
        }

        const newAchievements = [...state.achievements];
        if (!state.achievements.includes('first_course')) {
          newAchievements.push('first_course');
        }

        return {
          completedCourses: [...state.completedCourses, courseId],
          achievements: newAchievements,
          xp: state.xp + 100 // XP for completing a course
        };
      }),

      unlockAchievement: (id) => set((state) => {
        if (!state.achievements.includes(id)) {
            return { achievements: [...state.achievements, id] };
        }
        return {};
      }),

      generateDailyChallenge: () => set((state) => {
        const today = new Date().toISOString().split('T')[0];
        if (state.dailyChallenge && state.dailyChallenge.date === today) {
            return {};
        }

        const challenges: Omit<DailyChallenge, 'id' | 'date' | 'progress' | 'completed' | 'description'>[] = [
            { type: 'mood', target: 1 },
            { type: 'breathe', target: 1 },
            { type: 'focus', target: 1 },
            { type: 'lesson', target: 1 },
        ];

        // Seed random with date to ensure same challenge for same day if re-generated? 
        // No, just random is fine as we check date above.
        const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];

        return {
            dailyChallenge: {
                ...randomChallenge,
                description: '', // Will be translated in UI
                id: crypto.randomUUID(),
                date: today,
                progress: 0,
                completed: false
            }
        };
      }),

      checkDailyChallenge: (type, value = 1) => set((state) => {
        if (!state.dailyChallenge || state.dailyChallenge.completed || state.dailyChallenge.type !== type) {
            return {};
        }

        const newProgress = state.dailyChallenge.progress + value;
        const completed = newProgress >= state.dailyChallenge.target;

        let xpBonus = 0;
        if (completed) {
            xpBonus = 50; // Bonus XP for challenge
        }

        return {
            dailyChallenge: {
                ...state.dailyChallenge,
                progress: newProgress,
                completed
            },
            xp: state.xp + xpBonus
        };
      }),
    }),
    {
      name: 'codigo-calma-storage',
    }
  )
);
