import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Award, Calendar } from 'lucide-react';
import { useState } from 'react';
import { Card } from '../UI';

/**
 * Streak Tracker Component
 * Shows daily login streak with fire animation and rewards
 * Features: 7-day calendar, streak counter, milestone rewards
 */
export const StreakTracker = ({ streak = 5, lastLogin = new Date() }) => {
  const [showReward, setShowReward] = useState(false);
  
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const completedDays = Array(7).fill(false).map((_, i) => i < streak);
  
  const milestones = [
    { days: 7, reward: '100 XP', icon: '🎯' },
    { days: 14, reward: '250 XP', icon: '🏆' },
    { days: 30, reward: 'Epic Badge', icon: '👑' },
  ];
  
  const nextMilestone = milestones.find(m => m.days > streak) || milestones[milestones.length - 1];

  return (
    <Card className="relative overflow-hidden">
      {/* Animated Fire Background */}
      <motion.div
        animate={{
          opacity: [0.3, 0.5, 0.3],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20 blur-xl"
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, -10, 10, -10, 0],
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatDelay: 2,
              }}
              className="text-4xl"
            >
              🔥
            </motion.div>
            <div>
              <h3 className="text-2xl font-bold neon-text">{streak} Day Streak!</h3>
              <p className="text-sm text-gray-400">Keep the fire burning!</p>
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowReward(!showReward)}
            className="glass px-4 py-2 rounded-lg"
          >
            <Award size={20} className="text-yellow-400" />
          </motion.button>
        </div>

        {/* 7-Day Calendar */}
        <div className="grid grid-cols-7 gap-2 mb-4">
          {days.map((day, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div
                className={`aspect-square rounded-xl flex flex-col items-center justify-center transition-all ${
                  completedDays[index]
                    ? 'bg-gradient-to-br from-orange-500 to-red-500 shadow-neon-pink'
                    : 'glass opacity-50'
                }`}
              >
                <span className="text-xs font-semibold">{day}</span>
                {completedDays[index] && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-lg"
                  >
                    ✓
                  </motion.span>
                )}
              </div>
              
              {/* Today Indicator */}
              {index === streak - 1 && (
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-slate-900"
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Progress to Next Milestone */}
        <div className="glass rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Next Reward</span>
            <span className="text-sm font-bold text-primary">
              {nextMilestone.days - streak} days
            </span>
          </div>
          
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(streak / nextMilestone.days) * 100}%` }}
              className="h-full bg-gradient-to-r from-orange-500 to-red-500"
            />
          </div>
          
          <div className="flex items-center gap-2 mt-2">
            <span className="text-2xl">{nextMilestone.icon}</span>
            <span className="text-sm font-semibold">{nextMilestone.reward}</span>
          </div>
        </div>

        {/* Milestone Rewards Popup */}
        <AnimatePresence>
          {showReward && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-4 glass rounded-lg p-4 border border-yellow-500/50"
            >
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <Award className="text-yellow-400" size={18} />
                Streak Rewards
              </h4>
              
              <div className="space-y-2">
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-2 rounded-lg ${
                      streak >= milestone.days ? 'bg-green-500/20' : 'bg-slate-800/50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{milestone.icon}</span>
                      <span className="text-sm">{milestone.days} Days</span>
                    </div>
                    <span className="text-sm font-bold text-yellow-400">
                      {milestone.reward}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
};

/**
 * Streak Popup Modal - Shows on login
 */
export const StreakPopup = ({ streak, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="glass rounded-3xl p-8 max-w-md mx-4 text-center border-2 border-orange-500/50"
      >
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -15, 15, -15, 0],
          }}
          transition={{ duration: 0.6 }}
          className="text-8xl mb-4"
        >
          🔥
        </motion.div>
        
        <h2 className="text-4xl font-bold mb-2 neon-text">{streak} Day Streak!</h2>
        <p className="text-gray-400 mb-6">You're on fire! Keep learning every day.</p>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="glass rounded-xl p-3">
            <p className="text-2xl font-bold text-orange-400">{streak}</p>
            <p className="text-xs text-gray-400">Days</p>
          </div>
          <div className="glass rounded-xl p-3">
            <p className="text-2xl font-bold text-yellow-400">+{streak * 10}</p>
            <p className="text-xs text-gray-400">Bonus XP</p>
          </div>
          <div className="glass rounded-xl p-3">
            <p className="text-2xl">🏆</p>
            <p className="text-xs text-gray-400">Achievement</p>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-bold"
        >
          Awesome! Let's Learn
        </motion.button>
      </motion.div>
    </motion.div>
  );
};
