import { motion } from 'framer-motion';
import { Target, Clock, Trophy, Star, ChevronRight, Sparkles } from 'lucide-react';
import { Card } from '../UI';

/**
 * Quest Board Component
 * RPG-style quest system with daily, weekly, and special quests
 * Features: Quest cards, progress tracking, rewards, countdown timers
 */
export const QuestBoard = () => {
  const quests = {
    daily: [
      {
        id: 1,
        title: 'Complete 3 Lessons',
        description: 'Finish any 3 coding lessons today',
        progress: 2,
        target: 3,
        reward: { xp: 100, coins: 10 },
        icon: '📚',
        difficulty: 'easy',
        timeLeft: '8h 23m',
      },
      {
        id: 2,
        title: 'Solve 5 Challenges',
        description: 'Complete 5 coding challenges',
        progress: 5,
        target: 5,
        reward: { xp: 150, coins: 15 },
        icon: '🎯',
        difficulty: 'medium',
        completed: true,
      },
      {
        id: 3,
        title: 'Practice AR Lesson',
        description: 'Complete 1 AR visualization lesson',
        progress: 0,
        target: 1,
        reward: { xp: 200, coins: 20 },
        icon: '🥽',
        difficulty: 'easy',
        timeLeft: '8h 23m',
      },
    ],
    weekly: [
      {
        id: 4,
        title: 'Master a Concept',
        description: 'Complete all lessons in one topic',
        progress: 7,
        target: 10,
        reward: { xp: 500, coins: 50, badge: '🏆' },
        icon: '🎓',
        difficulty: 'hard',
        timeLeft: '3d 12h',
      },
      {
        id: 5,
        title: 'Social Learner',
        description: 'Help 5 friends with their code',
        progress: 2,
        target: 5,
        reward: { xp: 300, coins: 30 },
        icon: '🤝',
        difficulty: 'medium',
        timeLeft: '3d 12h',
      },
    ],
    special: [
      {
        id: 6,
        title: '🌟 Weekend Warrior',
        description: 'Complete 10 lessons this weekend',
        progress: 4,
        target: 10,
        reward: { xp: 1000, coins: 100, badge: '⭐' },
        icon: '💪',
        difficulty: 'epic',
        timeLeft: '1d 5h',
        special: true,
      },
    ],
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      easy: 'from-green-500 to-emerald-500',
      medium: 'from-yellow-500 to-orange-500',
      hard: 'from-red-500 to-pink-500',
      epic: 'from-purple-500 to-pink-500',
    };
    return colors[difficulty] || colors.easy;
  };

  const QuestCard = ({ quest, index }) => {
    const progressPercent = (quest.progress / quest.target) * 100;
    const isCompleted = quest.completed || quest.progress >= quest.target;

    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ scale: 1.02, y: -5 }}
        className={`glass rounded-2xl p-4 border-2 transition-all cursor-pointer ${
          quest.special
            ? 'border-purple-500/50 bg-gradient-to-br from-purple-500/10 to-pink-500/10'
            : isCompleted
            ? 'border-green-500/50 bg-green-500/5'
            : 'border-white/10'
        }`}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start gap-3">
            {/* Quest Icon */}
            <motion.div
              animate={quest.special ? {
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0],
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl"
            >
              {quest.icon}
            </motion.div>
            
            {/* Quest Info */}
            <div className="flex-1">
              <h4 className="font-bold text-lg mb-1 flex items-center gap-2">
                {quest.title}
                {quest.special && (
                  <Sparkles size={16} className="text-yellow-400" />
                )}
              </h4>
              <p className="text-sm text-gray-400 mb-2">{quest.description}</p>
              
              {/* Difficulty Badge */}
              <span className={`text-xs px-3 py-1 rounded-full bg-gradient-to-r ${getDifficultyColor(quest.difficulty)} font-semibold`}>
                {quest.difficulty.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Completion Check */}
          {isCompleted && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold"
            >
              ✓
            </motion.div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-400">
              Progress: {quest.progress}/{quest.target}
            </span>
            <span className="text-primary font-semibold">{Math.round(progressPercent)}%</span>
          </div>
          
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`h-full bg-gradient-to-r ${getDifficultyColor(quest.difficulty)}`}
            />
          </div>
        </div>

        {/* Rewards */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 glass px-3 py-1 rounded-lg">
              <Star size={14} className="text-yellow-400" />
              <span className="text-sm font-semibold">{quest.reward.xp} XP</span>
            </div>
            
            <div className="flex items-center gap-1 glass px-3 py-1 rounded-lg">
              <span className="text-sm">🪙</span>
              <span className="text-sm font-semibold">{quest.reward.coins}</span>
            </div>
            
            {quest.reward.badge && (
              <div className="flex items-center gap-1 glass px-3 py-1 rounded-lg">
                <span className="text-sm">{quest.reward.badge}</span>
              </div>
            )}
          </div>

          {/* Time Left */}
          {quest.timeLeft && !isCompleted && (
            <div className="flex items-center gap-1 text-sm text-gray-400">
              <Clock size={14} />
              {quest.timeLeft}
            </div>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Daily Quests */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <Target className="text-primary" />
            Daily Quests
          </h3>
          <span className="glass px-3 py-1 rounded-lg text-sm">
            Resets in <span className="text-primary font-bold">8h 23m</span>
          </span>
        </div>
        
        <div className="grid gap-4">
          {quests.daily.map((quest, index) => (
            <QuestCard key={quest.id} quest={quest} index={index} />
          ))}
        </div>
      </div>

      {/* Weekly Quests */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <Trophy className="text-yellow-400" />
            Weekly Quests
          </h3>
          <span className="glass px-3 py-1 rounded-lg text-sm">
            Resets in <span className="text-yellow-400 font-bold">3d 12h</span>
          </span>
        </div>
        
        <div className="grid gap-4">
          {quests.weekly.map((quest, index) => (
            <QuestCard key={quest.id} quest={quest} index={index} />
          ))}
        </div>
      </div>

      {/* Special Event Quest */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="text-purple-400" />
            Special Event
          </h3>
          <motion.span
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-1 rounded-lg text-sm font-bold"
          >
            LIMITED TIME
          </motion.span>
        </div>
        
        <div className="grid gap-4">
          {quests.special.map((quest, index) => (
            <QuestCard key={quest.id} quest={quest} index={index} />
          ))}
        </div>
      </div>

      {/* Quest Stats Summary */}
      <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/30">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-bold text-lg mb-1">Today's Progress</h4>
            <p className="text-sm text-gray-400">
              {quests.daily.filter(q => q.completed).length} of {quests.daily.length} daily quests completed
            </p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-primary to-secondary px-6 py-3 rounded-xl font-bold flex items-center gap-2"
          >
            View All Quests
            <ChevronRight size={18} />
          </motion.button>
        </div>
      </Card>
    </div>
  );
};
