/**
 * API Service Layer
 * Centralized API calls to backend
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Generic fetch wrapper with error handling
 */
const fetchAPI = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      credentials: 'include', // Important for CORS with credentials
      mode: 'cors', // Enable CORS
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);
    throw error;
  }
};

/**
 * Code Execution API
 */
export const codeAPI = {
  /**
   * Execute code
   * @param {string} code - Source code
   * @param {string} language - Programming language
   * @param {string} input - Input for the program
   */
  execute: async (code, language, input = '') => {
    return fetchAPI('/run-code', {
      method: 'POST',
      body: JSON.stringify({ code, language, input }),
    });
  },

  /**
   * Explain code using Gemini AI
   * @param {string} code - Source code to explain
   * @param {string} language - Programming language
   */
  explainCode: async (code, language = 'python') => {
    return fetchAPI('/explain-code', {
      method: 'POST',
      body: JSON.stringify({ code, language }),
    });
  },

  /**
   * Get supported languages
   */
  getSupportedLanguages: async () => {
    return fetchAPI('/languages', { method: 'GET' });
  },

  /**
   * Health check for code execution service
   */
  healthCheck: async () => {
    return fetchAPI('/code-health', { method: 'GET' });
  },
};

/**
 * AI Tutor API
 */
export const aiAPI = {
  /**
   * Ask AI tutor a question
   * @param {string} question - User's question
   * @param {Array} conversationHistory - Previous messages (optional)
   */
  ask: async (question, conversationHistory = []) => {
    return fetchAPI('/ask-ai', {
      method: 'POST',
      body: JSON.stringify({ question, conversationHistory }),
    });
  },

  /**
   * Explain a coding error
   * @param {string} code - The code that caused error
   * @param {string} errorMessage - Error message
   * @param {string} language - Programming language
   */
  explainError: async (code, errorMessage, language) => {
    return fetchAPI('/explain-error', {
      method: 'POST',
      body: JSON.stringify({ code, errorMessage, language }),
    });
  },

  /**
   * Get hints for a coding problem
   * @param {string} problem - Problem description
   * @param {string} studentCode - Student's code attempt
   */
  getHints: async (problem, studentCode) => {
    return fetchAPI('/get-hints', {
      method: 'POST',
      body: JSON.stringify({ problem, studentCode }),
    });
  },

  /**
   * Suggest next learning steps
   * @param {string} currentTopic - Current topic
   * @param {string} skillLevel - Skill level (beginner, intermediate, advanced)
   */
  suggestNextSteps: async (currentTopic, skillLevel = 'beginner') => {
    return fetchAPI('/next-steps', {
      method: 'POST',
      body: JSON.stringify({ currentTopic, skillLevel }),
    });
  },

  /**
   * Health check for AI service
   */
  healthCheck: async () => {
    return fetchAPI('/ai-health', { method: 'GET' });
  },
};

/**
 * Authentication API
 */
export const authAPI = {
  /**
   * Verify Firebase token
   * @param {string} token - Firebase ID token
   */
  verifyToken: async (token) => {
    return fetchAPI('/auth/verify', {
      method: 'POST',
      body: JSON.stringify({ token }),
    });
  },

  /**
   * Get user profile
   * @param {string} uid - User ID
   */
  getUserProfile: async (uid) => {
    return fetchAPI(`/auth/profile/${uid}`, { method: 'GET' });
  },

  /**
   * Create custom token
   * @param {string} uid - User ID
   */
  createCustomToken: async (uid) => {
    return fetchAPI('/auth/custom-token', {
      method: 'POST',
      body: JSON.stringify({ uid }),
    });
  },

  /**
   * Health check for auth service
   */
  healthCheck: async () => {
    return fetchAPI('/auth/health', { method: 'GET' });
  },
};

/**
 * Leaderboard API
 */
export const leaderboardAPI = {
  /**
   * Get leaderboard
   * @param {number} limit - Number of entries to return
   */
  get: async (limit = 10) => {
    return fetchAPI(`/leaderboard?limit=${limit}`, { method: 'GET' });
  },

  /**
   * Submit score to leaderboard
   * @param {Object} scoreData - Score data { userId, username, score, achievement }
   */
  submitScore: async (scoreData) => {
    return fetchAPI('/leaderboard', {
      method: 'POST',
      body: JSON.stringify(scoreData),
    });
  },

  /**
   * Get user rank
   * @param {string} userId - User ID
   */
  getUserRank: async (userId) => {
    return fetchAPI(`/leaderboard/rank/${userId}`, { method: 'GET' });
  },
};

/**
 * Analytics API
 */
export const analyticsAPI = {
  /**
   * Get user analytics
   * @param {string} userId - User ID
   */
  getUserAnalytics: async (userId) => {
    return fetchAPI(`/analytics/${userId}`, { method: 'GET' });
  },

  /**
   * Update user progress
   * @param {string} userId - User ID
   * @param {Object} progressData - Progress data
   */
  updateProgress: async (userId, progressData) => {
    return fetchAPI('/analytics/progress', {
      method: 'POST',
      body: JSON.stringify({ userId, ...progressData }),
    });
  },

  /**
   * Get dashboard stats
   * @param {string} userId - User ID
   */
  getDashboardStats: async (userId) => {
    return fetchAPI(`/analytics/dashboard/${userId}`, { method: 'GET' });
  },
};

/**
 * AR/VR Lessons API
 */
export const arAPI = {
  /**
   * Get all AR lessons
   */
  getLessons: async () => {
    return fetchAPI('/ar/lessons', { method: 'GET' });
  },

  /**
   * Get specific AR lesson
   * @param {string} id - Lesson ID
   */
  getLesson: async (id) => {
    return fetchAPI(`/ar/lessons/${id}`, { method: 'GET' });
  },

  /**
   * Track AR interaction
   * @param {Object} interactionData - Interaction data
   */
  trackInteraction: async (interactionData) => {
    return fetchAPI('/ar/track', {
      method: 'POST',
      body: JSON.stringify(interactionData),
    });
  },
};

/**
 * Demo API (for hackathon demonstrations)
 */
export const demoAPI = {
  /**
   * Run comprehensive demo (AI + Code execution)
   * @param {Object} demoData - Demo data { code, language, input, question }
   */
  runDemo: async (demoData) => {
    return fetchAPI('/demo', {
      method: 'POST',
      body: JSON.stringify(demoData),
    });
  },

  /**
   * Run quick demo
   */
  quickDemo: async () => {
    return fetchAPI('/demo/quick', { method: 'GET' });
  },

  /**
   * Run learning demo
   * @param {Object} learningData - Learning data { studentCode, language, problemStatement }
   */
  learningDemo: async (learningData) => {
    return fetchAPI('/demo/learn', {
      method: 'POST',
      body: JSON.stringify(learningData),
    });
  },
};

/**
 * Health check for entire API
 */
export const healthCheck = async () => {
  try {
    const response = await fetch('http://localhost:5000/health');
    return await response.json();
  } catch (error) {
    console.error('Health check failed:', error);
    return { success: false, error: error.message };
  }
};

export default {
  codeAPI,
  aiAPI,
  authAPI,
  leaderboardAPI,
  analyticsAPI,
  arAPI,
  demoAPI,
  healthCheck,
};
