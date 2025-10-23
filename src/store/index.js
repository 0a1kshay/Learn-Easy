import { create } from 'zustand';

/**
 * User Store - Manages user profile, progress, and authentication state
 */
export const useUserStore = create((set) => ({
  user: {
    id: '1',
    username: 'CodeMaster',
    email: 'student@codequest.ar',
    avatar: '🚀',
    level: 12,
    xp: 3450,
    xpToNextLevel: 5000,
    totalXP: 15450,
    rank: 42,
    joinedDate: '2024-09-01',
  },
  isAuthenticated: true,
  updateUser: (userData) => set((state) => ({
    user: { ...state.user, ...userData }
  })),
  addXP: (amount) => set((state) => {
    const newXP = state.user.xp + amount;
    const newTotalXP = state.user.totalXP + amount;
    let newLevel = state.user.level;
    let remaining = newXP;

    // Level up logic
    if (newXP >= state.user.xpToNextLevel) {
      newLevel += 1;
      remaining = newXP - state.user.xpToNextLevel;
    }

    return {
      user: {
        ...state.user,
        xp: remaining,
        level: newLevel,
        totalXP: newTotalXP,
      }
    };
  }),
  logout: () => set({ isAuthenticated: false }),
}));

/**
 * Achievements Store - Manages badges, achievements, and quests
 */
export const useAchievementsStore = create((set) => ({
  achievements: [
    { id: 1, name: 'First Steps', description: 'Complete your first lesson', icon: '🎯', unlocked: true, unlockedAt: '2024-09-02' },
    { id: 2, name: 'Loop Master', description: 'Master all loop concepts', icon: '🔄', unlocked: true, unlockedAt: '2024-09-15' },
    { id: 3, name: 'Array Ninja', description: 'Complete all array challenges', icon: '⚡', unlocked: true, unlockedAt: '2024-10-01' },
    { id: 4, name: 'Function Pro', description: 'Write 50 functions', icon: '🎪', unlocked: false },
    { id: 5, name: 'Bug Hunter', description: 'Fix 25 code bugs', icon: '🐛', unlocked: false },
    { id: 6, name: 'AR Explorer', description: 'Complete 10 AR lessons', icon: '🥽', unlocked: true, unlockedAt: '2024-10-10' },
  ],
  badges: [
    { id: 1, name: 'Early Bird', icon: '🌅', rarity: 'common' },
    { id: 2, name: 'Night Owl', icon: '🦉', rarity: 'common' },
    { id: 3, name: 'Speed Demon', icon: '⚡', rarity: 'rare' },
    { id: 4, name: 'Perfect Score', icon: '💯', rarity: 'epic' },
  ],
  dailyQuests: [
    { id: 1, title: 'Complete 3 lessons', progress: 2, target: 3, reward: 100, icon: '📚' },
    { id: 2, title: 'Solve 5 challenges', progress: 5, target: 5, reward: 150, completed: true, icon: '🎯' },
    { id: 3, title: 'Help a friend', progress: 0, target: 1, reward: 50, icon: '🤝' },
  ],
  unlockAchievement: (achievementId) => set((state) => ({
    achievements: state.achievements.map(a =>
      a.id === achievementId ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() } : a
    )
  })),
  updateQuestProgress: (questId, progress) => set((state) => ({
    dailyQuests: state.dailyQuests.map(q =>
      q.id === questId ? { ...q, progress, completed: progress >= q.target } : q
    )
  })),
}));

/**
 * Lessons Store - Manages lessons, courses, and learning progress
 */
export const useLessonsStore = create((set) => ({
  courses: [
    {
      id: 1,
      title: 'Python Basics',
      description: 'Learn Python fundamentals with AR',
      progress: 75,
      totalLessons: 12,
      completedLessons: 9,
      icon: '🐍',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'JavaScript Adventures',
      description: 'Interactive JS learning',
      progress: 40,
      totalLessons: 15,
      completedLessons: 6,
      icon: '🟨',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      id: 3,
      title: 'Data Structures',
      description: 'Visualize DS in 3D',
      progress: 20,
      totalLessons: 20,
      completedLessons: 4,
      icon: '🏗️',
      color: 'from-purple-500 to-pink-500',
    },
  ],
  currentLesson: {
    id: 1,
    courseId: 1,
    title: 'Understanding Loops',
    description: 'Learn how loops work with 3D visualization',
    type: 'loops',
    difficulty: 'beginner',
    estimatedTime: '15 min',
    xpReward: 200,
  },
  setCurrentLesson: (lesson) => set({ currentLesson: lesson }),
  updateCourseProgress: (courseId, completedLessons) => set((state) => ({
    courses: state.courses.map(c =>
      c.id === courseId ? {
        ...c,
        completedLessons,
        progress: Math.floor((completedLessons / c.totalLessons) * 100)
      } : c
    )
  })),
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
  leaderboard: [
    { id: 1, username: 'CodeNinja', avatar: '🥷', xp: 25000, level: 25, rank: 1 },
    { id: 2, username: 'PyMaster', avatar: '🐍', xp: 22000, level: 23, rank: 2 },
    { id: 3, username: 'JSWizard', avatar: '🧙', xp: 20500, level: 22, rank: 3 },
    { id: 4, username: 'ArrayQueen', avatar: '👑', xp: 18000, level: 20, rank: 4 },
    { id: 5, username: 'LoopKing', avatar: '🔄', xp: 16000, level: 18, rank: 5 },
  ],
  friends: [
    { id: 2, username: 'PyMaster', avatar: '🐍', status: 'online', lastActive: 'now' },
    { id: 6, username: 'CodeBuddy', avatar: '🤖', status: 'offline', lastActive: '2h ago' },
  ],
  addFriend: (friend) => set((state) => ({
    friends: [...state.friends, friend]
  })),
}));

/**
 * AI Chat Store - Manages AI mentor conversation state
 */
export const useChatStore = create((set) => ({
  messages: [
    {
      id: 1,
      sender: 'bot',
      text: 'Hi! I\'m CodeBot, your AI mentor! How can I help you today?',
      timestamp: new Date().toISOString(),
    },
  ],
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
