import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, Trophy, BookOpen, Users, Settings, MessageCircle, Flame, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useUserStore, useThemeStore } from '../store';
import { Avatar, LevelBadge } from './UI';

/**
 * Navigation Bar Component
 * Responsive navbar with mobile menu and user info
 */
export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showStreakDropdown, setShowStreakDropdown] = useState(false);
  const location = useLocation();
  const user = useUserStore((state) => state.user);
  const { isDark, toggleTheme } = useThemeStore();
  
  // Streak data
  const streak = 5;
  const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const completedDays = Array(7).fill(false).map((_, i) => i < streak);

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/dashboard', label: 'Dashboard', icon: BookOpen },
    { path: '/achievements', label: 'Achievements', icon: Trophy },
    { path: '/leaderboard', label: 'Leaderboard', icon: Users },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Far Left */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="text-3xl"
            >
              🎮
            </motion.div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent whitespace-nowrap">
              CodeQuest AR
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  isActive(item.path)
                    ? 'bg-primary/20 text-primary'
                    : 'text-gray-300 hover:bg-white/10'
                }`}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* User Info & Actions */}
          <div className="hidden md:flex items-center gap-3 relative">
            {/* Streak Button */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowStreakDropdown(!showStreakDropdown)}
                className="glass rounded-lg px-3 py-2 border border-orange-500/40 hover:border-orange-500/70 transition-all flex items-center gap-2"
              >
                <motion.span
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, -10, 10, -10, 0],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                  className="text-2xl"
                >
                  🔥
                </motion.span>
                <div className="text-left">
                  <p className="text-xs font-bold text-orange-400 leading-tight">{streak}</p>
                  <p className="text-[9px] text-gray-400 leading-tight">day streak</p>
                </div>
              </motion.button>

              {/* Streak Dropdown */}
              <AnimatePresence>
                {showStreakDropdown && (
                  <>
                    {/* Backdrop */}
                    <div 
                      className="fixed inset-0 z-40"
                      onClick={() => setShowStreakDropdown(false)}
                    />
                    
                    {/* Compact Dropdown Panel */}
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full right-0 mt-2 w-80 glass rounded-2xl p-4 border-2 border-orange-500/50 shadow-2xl z-50"
                    >
                      {/* Compact Header with Fire Animation */}
                      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-4 mb-3 text-center relative overflow-hidden">
                        <motion.div
                          animate={{
                            opacity: [0.2, 0.4, 0.2],
                            scale: [1, 1.3, 1],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                          }}
                          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,0,0.3),transparent_60%)]"
                        />
                        <div className="relative z-10 flex items-center justify-center gap-3">
                          <motion.div
                            animate={{ 
                              scale: [1, 1.15, 1],
                              rotate: [0, -5, 5, -5, 0]
                            }}
                            transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 1.5 }}
                            className="text-5xl drop-shadow-lg"
                          >
                            🔥
                          </motion.div>
                          <div>
                            <p className="text-[10px] font-bold text-orange-200 uppercase tracking-wide">Streak</p>
                            <h2 className="text-4xl font-black mb-0">{streak}</h2>
                            <p className="text-xs font-semibold">days strong!</p>
                          </div>
                        </div>
                      </div>

                      {/* Today's Challenge */}
                      <div className="glass rounded-lg p-3 mb-3 border border-green-500/30">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">✅</span>
                            <span className="text-sm font-bold text-green-400">Today's Challenge</span>
                          </div>
                          <span className="text-xs text-gray-400">Oct 21</span>
                        </div>
                        <p className="text-xs text-gray-300 mb-2">Solve 1 coding problem</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-700/50 rounded-full h-2">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: '100%' }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                            />
                          </div>
                          <span className="text-xs font-bold text-green-400">1/1</span>
                        </div>
                      </div>

                      {/* Weekly Progress */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-sm font-bold">This Week</h3>
                          <span className="text-xs text-gray-400">{streak}/7 days</span>
                        </div>
                        <div className="grid grid-cols-7 gap-1">
                          {days.map((day, index) => (
                            <div key={day} className="text-center">
                              <p className="text-[10px] text-gray-500 mb-1">{day}</p>
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                className={`w-full aspect-square rounded-lg flex items-center justify-center text-lg ${
                                  completedDays[index]
                                    ? 'bg-gradient-to-br from-orange-500 to-red-500 shadow-lg shadow-orange-500/50'
                                    : 'glass border border-gray-700'
                                }`}
                              >
                                {completedDays[index] && (
                                  <motion.span
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ type: "spring", delay: index * 0.05 + 0.2 }}
                                  >
                                    ✓
                                  </motion.span>
                                )}
                              </motion.div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Motivation Tip */}
                      <div className="glass rounded-lg p-2.5 mb-3 flex items-center gap-2 border border-yellow-500/20">
                        <motion.span 
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-2xl"
                        >
                          💡
                        </motion.span>
                        <p className="text-[11px] text-gray-300">
                          You're <span className="text-yellow-400 font-bold">17 hrs earlier</span> than usual today!
                        </p>
                      </div>

                      {/* Stats Footer */}
                      <div className="grid grid-cols-3 gap-2">
                        <div className="glass rounded-lg p-2 text-center">
                          <p className="text-xl mb-0.5">🔥</p>
                          <p className="text-sm font-bold text-orange-400">{streak}</p>
                          <p className="text-[9px] text-gray-500">Current</p>
                        </div>
                        <div className="glass rounded-lg p-2 text-center">
                          <p className="text-xl mb-0.5">🏆</p>
                          <p className="text-sm font-bold text-yellow-400">14</p>
                          <p className="text-[9px] text-gray-500">Longest</p>
                        </div>
                        <div className="glass rounded-lg p-2 text-center">
                          <p className="text-xl mb-0.5">💎</p>
                          <p className="text-sm font-bold text-blue-400">178</p>
                          <p className="text-[9px] text-gray-500">Earned</p>
                        </div>
                      </div>

                      {/* Keep it Going Button */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setShowStreakDropdown(false);
                          // Navigate to lessons or challenges
                        }}
                        className="w-full mt-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 py-2.5 rounded-lg font-bold text-sm shadow-lg shadow-orange-500/30"
                      >
                        Keep the Streak Going! 🚀
                      </motion.button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-lg glass hover:bg-white/20 transition-all"
            >
              {isDark ? '🌙' : '☀️'}
            </motion.button>
            
            <Link to="/profile" className="flex items-center gap-3 glass px-4 py-2 rounded-xl hover:bg-white/20 transition-all">
              <Avatar emoji={user.avatar} size="sm" />
              <div className="text-left">
                <p className="text-sm font-semibold">{user.username}</p>
                <p className="text-xs text-gray-400">Level {user.level}</p>
              </div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg glass"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden glass border-t border-white/10"
        >
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all ${
                  isActive(item.path)
                    ? 'bg-primary/20 text-primary'
                    : 'text-gray-300 hover:bg-white/10'
                }`}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </Link>
            ))}
            <button
              onClick={toggleTheme}
              className="w-full flex items-center gap-2 px-4 py-3 rounded-lg text-gray-300 hover:bg-white/10 transition-all"
            >
              {isDark ? '🌙' : '☀️'}
              <span>Toggle Theme</span>
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

/**
 * Animated Background Particles Component
 */
export const ParticlesBackground = () => {
  return (
    <div className="particles-bg">
      <svg className="w-full h-full">
        {[...Array(50)].map((_, i) => (
          <motion.circle
            key={i}
            cx={Math.random() * 100 + '%'}
            cy={Math.random() * 100 + '%'}
            r={Math.random() * 3 + 1}
            fill={`rgba(99, 102, 241, ${Math.random() * 0.5 + 0.2})`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
              y: [0, -30, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </svg>
    </div>
  );
};

/**
 * Floating Action Button for AI Chat
 */
export const FloatingChatButton = ({ onClick }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full shadow-neon-blue flex items-center justify-center text-2xl z-40"
      animate={{
        boxShadow: [
          '0 0 20px rgba(99, 102, 241, 0.5)',
          '0 0 40px rgba(99, 102, 241, 0.8)',
          '0 0 20px rgba(99, 102, 241, 0.5)',
        ],
      }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <MessageCircle size={28} />
    </motion.button>
  );
};

/**
 * Page Container with fade-in animation
 */
export const PageContainer = ({ children, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={`min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 relative ${className}`}
    >
      {children}
    </motion.div>
  );
};
