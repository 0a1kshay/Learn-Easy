import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { courses as coursesData, badges as badgesData, dailyQuests as questsData } from '../data/courses';

/**
 * User Store - Manages user profile, progress, and authentication state
 */
export const useUserStore = create(persist((set, get) => ({
  user: {
    id: null,
    username: 'Guest',
    email: '',
    avatar: '🚀',
    level: 1,
    xp: 0,
    xpToNextLevel: 1000,
    totalXP: 0,
    rank: 0,
    joinedDate: new Date().toISOString().split('T')[0],
    completedLessons: 0,
    streak: 0,
    lastActiveDate: new Date().toDateString(),
    dailyLessonsCount: 0,
    completedLessonIds: []
  },
  isAuthenticated: false,
  updateUser: (userData) => set((state) => ({
    user: { ...state.user, ...userData }
  })),
  addXP: (amount) => set((state) => {
    const newXP = state.user.xp + amount;
    const newTotalXP = state.user.totalXP + amount;
    let newLevel = state.user.level;
    let remaining = newXP;
    let newXPToNext = state.user.xpToNextLevel;

    // Level up logic - can level up multiple times
    while (remaining >= newXPToNext) {
      newLevel += 1;
      remaining = remaining - newXPToNext;
      newXPToNext = Math.floor(newXPToNext * 1.3); // 30% increase per level
    }

    return {
      user: {
        ...state.user,
        xp: remaining,
        level: newLevel,
        totalXP: newTotalXP,
        xpToNextLevel: newXPToNext,
      }
    };
  }),
  addCompletedLesson: (lessonId) => set((state) => {
    if (state.user.completedLessonIds.includes(lessonId)) return state;
    return {
      user: {
        ...state.user,
        completedLessonIds: [...state.user.completedLessonIds, lessonId],
        completedLessons: state.user.completedLessons + 1
      }
    };
  }),
  updateStreak: () => {
    const today = new Date().toDateString();
    const state = get();
    const lastDate = new Date(state.user.lastActiveDate);
    const todayDate = new Date(today);
    const diffTime = Math.abs(todayDate - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (state.user.lastActiveDate !== today) {
      set((state) => ({
        user: {
          ...state.user,
          lastActiveDate: today,
          dailyLessonsCount: 1,
          streak: diffDays === 1 ? state.user.streak + 1 : 1
        }
      }));
    } else {
      set((state) => ({
        user: {
          ...state.user,
          dailyLessonsCount: state.user.dailyLessonsCount + 1
        }
      }));
    }
  },
  logout: () => set({ isAuthenticated: false }),
}), {
  name: 'user-storage',
}));

/**
 * Achievements Store - Manages badges, achievements, and quests
 */
export const useAchievementsStore = create(persist((set, get) => ({
  achievements: badgesData.map(badge => ({
    ...badge,
    unlocked: false,
    unlockedAt: null,
    progress: 0
  })),
  recentAchievements: [],
  dailyQuests: questsData,
  unlockAchievement: (achievementId) => {
    const state = get();
    const achievement = state.achievements.find(a => a.id === achievementId);
    
    if (!achievement || achievement.unlocked) return;

    set((state) => ({
      achievements: state.achievements.map(a =>
        a.id === achievementId ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() } : a
      ),
      recentAchievements: [
        { ...achievement, unlocked: true, unlockedAt: new Date().toISOString() },
        ...state.recentAchievements
      ].slice(0, 10) // Keep last 10
    }));

    // Award XP for achievement
    if (achievement.xpReward) {
      useUserStore.getState().addXP(achievement.xpReward);
    }
  },
  checkAchievements: () => {
    const userState = useUserStore.getState();
    const lessonState = useLessonsStore.getState();
    const state = get();

    state.achievements.forEach(achievement => {
      if (achievement.unlocked) return;

      const req = achievement.requirement;
      let shouldUnlock = false;

      switch (req.type) {
        case 'lessons_complete':
          shouldUnlock = userState.user.completedLessons >= req.count;
          break;
        case 'course_complete':
          const course = lessonState.courses.find(c => c.id === req.courseId);
          shouldUnlock = course && course.progress === 100;
          break;
        case 'lesson_complete':
          shouldUnlock = req.lessonIds.every(id => 
            userState.user.completedLessonIds.includes(id)
          );
          break;
        case 'streak':
          shouldUnlock = userState.user.streak >= req.days;
          break;
        case 'daily_lessons':
          shouldUnlock = userState.user.dailyLessonsCount >= req.count;
          break;
        case 'all_courses_complete':
          shouldUnlock = lessonState.courses.every(c => c.progress === 100);
          break;
      }

      if (shouldUnlock) {
        get().unlockAchievement(achievement.id);
      }
    });
  },
  updateQuestProgress: (questId, progress) => set((state) => ({
    dailyQuests: state.dailyQuests.map(q =>
      q.id === questId ? { ...q, progress, completed: progress >= q.target } : q
    )
  })),
  resetDailyQuests: () => set({
    dailyQuests: questsData.map(q => ({ ...q, progress: 0, completed: false }))
  })
}), {
  name: 'achievements-storage',
}));

/**
 * Lessons Store - Manages lessons, courses, and learning progress
 */
export const useLessonsStore = create(persist((set, get) => ({
  version: 3, // Increment this when courses change to force update
  courses: coursesData.map(course => ({
    ...course,
    completedLessons: 0,
    progress: 0,
    unlockedLessons: [course.lessons[0]?.id] // First lesson unlocked
  })),
  currentLesson: null,
  // Force refresh courses from data file
  refreshCourses: () => {
    const state = get();
    const newCourses = coursesData.map(course => {
      // Keep user progress if course already exists
      const existingCourse = state.courses.find(c => c.id === course.id);
      if (existingCourse) {
        return {
          ...course,
          completedLessons: existingCourse.completedLessons || 0,
          progress: existingCourse.progress || 0,
          unlockedLessons: existingCourse.unlockedLessons || [course.lessons[0]?.id]
        };
      }
      // New course - start fresh
      return {
        ...course,
        completedLessons: 0,
        progress: 0,
        unlockedLessons: [course.lessons[0]?.id]
      };
    });
    set({ courses: newCourses, version: 3 });
  },
  setCurrentLesson: (lesson) => set({ currentLesson: lesson }),
  completeLesson: (courseId, lessonId) => {
    const state = get();
    const course = state.courses.find(c => c.id === courseId);
    if (!course) return;

    const lessonIndex = course.lessons.findIndex(l => l.id === lessonId);
    if (lessonIndex === -1) return;

    const lesson = course.lessons[lessonIndex];
    const nextLesson = course.lessons[lessonIndex + 1];

    // Update user stats
    const userStore = useUserStore.getState();
    userStore.addCompletedLesson(lessonId);
    userStore.addXP(lesson.xp);
    userStore.updateStreak();

    // Update course progress
    set((state) => ({
      courses: state.courses.map(c => {
        if (c.id !== courseId) return c;
        
        const newCompleted = c.completedLessons + 1;
        const newProgress = Math.floor((newCompleted / c.totalLessons) * 100);
        const newUnlocked = nextLesson 
          ? [...c.unlockedLessons, nextLesson.id]
          : c.unlockedLessons;

        return {
          ...c,
          completedLessons: newCompleted,
          progress: newProgress,
          unlockedLessons: newUnlocked
        };
      })
    }));

    // Update daily quests
    const achievementsStore = useAchievementsStore.getState();
    achievementsStore.updateQuestProgress('quest-1', userStore.user.dailyLessonsCount);
    achievementsStore.updateQuestProgress('quest-2', userStore.user.totalXP);
    
    // Check if any achievements should be unlocked
    achievementsStore.checkAchievements();
  },
  updateCourseProgress: (courseId, completedLessons) => set((state) => ({
    courses: state.courses.map(c =>
      c.id === courseId ? {
        ...c,
        completedLessons,
        progress: Math.floor((completedLessons / c.totalLessons) * 100)
      } : c
    )
  })),
}), {
  name: 'lessons-storage',
  version: 3,
  migrate: (persistedState, version) => {
    // If version mismatch or no courses, refresh from data
    if (version < 3 || !persistedState.courses || persistedState.courses.length < 5) {
      const newCourses = coursesData.map(course => {
        const existingCourse = persistedState.courses?.find(c => c.id === course.id);
        if (existingCourse) {
          return {
            ...course,
            completedLessons: existingCourse.completedLessons || 0,
            progress: existingCourse.progress || 0,
            unlockedLessons: existingCourse.unlockedLessons || [course.lessons[0]?.id]
          };
        }
        return {
          ...course,
          completedLessons: 0,
          progress: 0,
          unlockedLessons: [course.lessons[0]?.id]
        };
      });
      return {
        ...persistedState,
        courses: newCourses,
        version: 3
      };
    }
    return persistedState;
  }
}));

/**
 * Theme Store - Manages dark/light mode and UI preferences
 */
export const useThemeStore = create((set) => ({
  isDark: true,
  toggleTheme: () => set((state) => {
    const newIsDark = !state.isDark;
    if (newIsDark) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    return { isDark: newIsDark };
  }),
  setTheme: (isDark) => set({ isDark }),
}));

/**
 * Leaderboard Store - Manages competitive rankings and friends
 */
export const useLeaderboardStore = create((set) => ({
  leaderboard: [],
  friends: [],
  setLeaderboard: (data) => set({ leaderboard: data }),
  addFriend: (friend) => set((state) => ({
    friends: [...state.friends, friend]
  })),
}));

/**
 * AI Chat Store - Manages AI mentor conversation state
 */
export const useChatStore = create((set) => ({
  messages: [],
  isOpen: false,
  isTyping: false,
  toggleChat: () => set((state) => ({ isOpen: !state.isOpen })),
  addMessage: (message) => set((state) => ({
    messages: [...state.messages, {
      ...message,
      id: state.messages.length + 1,
      timestamp: new Date().toISOString(),
    }]
  })),
  setTyping: (isTyping) => set({ isTyping }),
}));
