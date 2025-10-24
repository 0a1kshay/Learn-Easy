import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star, Flame, Target, Lock } from 'lucide-react';
import { PageContainer } from '../components/Layout';
import { Card, Badge, ProgressBar, Button } from '../components/UI';
import { useAchievementsStore, useUserStore } from '../store';
import { PowerUps } from '../components/gamification/PowerUps';
import { ConfettiCannon } from '../components/effects/ConfettiCannon';
import { SparkleEffect, GlowPulse } from '../components/effects/ShineEffect';

/**
 * Confetti Animation Component
 */
const Confetti = ({ show }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: Math.random() * window.innerWidth,
            y: -20,
            rotate: 0,
            opacity: 1,
          }}
          animate={{
            y: window.innerHeight + 20,
            rotate: Math.random() * 360,
            opacity: 0,
          }}
          transition={{
            duration: Math.random() * 2 + 2,
            ease: 'linear',
          }}
          className="absolute w-3 h-3 rounded-full"
          style={{
            background: ['#6366f1', '#ec4899', '#00f3ff', '#ff9e00'][Math.floor(Math.random() * 4)],
          }}
        />
      ))}
    </div>
  );
};

/**
 * Achievements Page - Gamification Center
 * Features: Badges, achievements, daily quests, streak, confetti
 */
export const Achievements = () => {
  const { achievements, dailyQuests, unlockAchievement } = useAchievementsStore();
  const user = useUserStore((state) => state.user);
  const [selectedTab, setSelectedTab] = useState('achievements');
  const [showConfetti, setShowConfetti] = useState(false);
  const [selectedAchievement, setSelectedAchievement] = useState(null);

  // Ensure data is always an array
  const safeAchievements = achievements || [];
  const safeDailyQuests = dailyQuests || [];
  const unlockedCount = safeAchievements.filter((a) => a.unlocked).length;
  const totalCount = safeAchievements.length;
  const completionRate = totalCount > 0 ? Math.floor((unlockedCount / totalCount) * 100) : 0;

  const handleAchievementClick = (achievement) => {
    setSelectedAchievement(achievement);
    if (achievement.unlocked) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const tabs = [
    { id: 'achievements', label: 'Achievements', icon: Trophy },
    { id: 'badges', label: 'Badges', icon: Star },
    { id: 'quests', label: 'Daily Quests', icon: Target },
  ];

  return (
    <PageContainer>
      <Confetti show={showConfetti} />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            🏆 Achievements Center
          </h1>
          <p className="text-gray-400 text-lg">
            Track your progress and unlock awesome rewards!
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card glow>
            <div className="text-4xl mb-2">🎯</div>
            <h3 className="text-3xl font-bold neon-text">{unlockedCount}/{totalCount}</h3>
            <p className="text-gray-400 text-sm">Achievements</p>
          </Card>

          <Card glow>
            <div className="text-4xl mb-2">⭐</div>
            <h3 className="text-3xl font-bold neon-text">{unlockedCount}</h3>
            <p className="text-gray-400 text-sm">Badges Earned</p>
          </Card>

          <Card glow>
            <div className="text-4xl mb-2">🔥</div>
            <h3 className="text-3xl font-bold neon-text">{user?.streak || 0}</h3>
            <p className="text-gray-400 text-sm">Day Streak</p>
          </Card>

          <Card glow>
            <div className="text-4xl mb-2">📊</div>
            <h3 className="text-3xl font-bold neon-text">{completionRate}%</h3>
            <p className="text-gray-400 text-sm">Completion</p>
          </Card>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card>
            <h3 className="text-xl font-semibold mb-4">Overall Progress</h3>
            <ProgressBar
              progress={completionRate}
              label="Achievement Completion"
              color="primary"
            />
          </Card>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <div className="flex gap-2 glass rounded-2xl p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                  selectedTab === tab.id
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-glow-md'
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <tab.icon size={20} />
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {selectedTab === 'achievements' && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {safeAchievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                >
                  <Card
                    hover
                    glow={achievement.unlocked}
                    onClick={() => handleAchievementClick(achievement)}
                    className={`cursor-pointer relative overflow-hidden ${
                      !achievement.unlocked ? 'opacity-60' : ''
                    }`}
                  >
                    {!achievement.unlocked && (
                      <div className="absolute top-4 right-4">
                        <Lock size={20} className="text-gray-500" />
                      </div>
                    )}
                    
                    <div className="text-6xl mb-4">{achievement.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{achievement.name}</h3>
                    <p className="text-gray-400 text-sm mb-4">{achievement.description}</p>
                    
                    {achievement.unlocked && achievement.unlockedAt && (
                      <div className="flex items-center gap-2 text-xs text-green-400">
                        <Star size={14} className="fill-current" />
                        Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                      </div>
                    )}
                    
                    {!achievement.unlocked && (
                      <div className="text-xs text-gray-500">
                        🔒 Keep learning to unlock!
                      </div>
                    )}
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}

          {selectedTab === 'badges' && (
            <motion.div
              key="badges"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card>
                <h2 className="text-2xl font-bold mb-6">Your Badge Collection</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                  {safeAchievements.filter(a => a.unlocked).map((badge) => (
                    <Badge
                      key={badge.id}
                      icon={badge.icon}
                      name={badge.name}
                      rarity={badge.rarity}
                      unlocked={true}
                    />
                  ))}
                </div>
                
                <div className="mt-8 p-6 bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-2xl border-2 border-purple-500/30">
                  <h3 className="text-xl font-semibold mb-2">🎁 Collect More Badges</h3>
                  <p className="text-gray-300 mb-4">
                    Complete challenges, maintain streaks, and achieve milestones to unlock rare badges!
                  </p>
                  <Button size="sm">View Challenges</Button>
                </div>
              </Card>
            </motion.div>
          )}

          {selectedTab === 'quests' && (
            <motion.div
              key="quests"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <Card>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Daily Quests</h2>
                  <div className="glass px-4 py-2 rounded-lg flex items-center gap-2">
                    <Flame className="text-orange-400" />
                    <span className="font-semibold">Resets in 18h 45m</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {safeDailyQuests.map((quest, index) => (
                    <motion.div
                      key={quest.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className={quest.completed ? 'border-2 border-green-500/50 bg-green-900/10' : ''}>
                        <div className="flex items-start gap-4">
                          <div className="text-4xl">{quest.icon}</div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="text-lg font-semibold mb-1">{quest.title}</h3>
                                <p className="text-sm text-gray-400">
                                  {quest.progress} / {quest.target} complete
                                </p>
                              </div>
                              <div className="text-right">
                                <div className="flex items-center gap-1 text-yellow-400 font-bold text-xl">
                                  <Star size={20} className="fill-current" />
                                  +{quest.reward}
                                </div>
                                <p className="text-xs text-gray-400">XP Reward</p>
                              </div>
                            </div>
                            
                            <ProgressBar
                              progress={Math.floor((quest.progress / quest.target) * 100)}
                              color={quest.completed ? 'success' : 'warning'}
                              showPercentage={false}
                            />
                            
                            {quest.completed && (
                              <div className="mt-3 flex items-center gap-2 text-green-400 text-sm">
                                <span className="text-xl">✓</span>
                                Quest Complete! XP awarded.
                              </div>
                            )}
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </Card>

              {/* Weekly Challenge */}
              <Card className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 border-2 border-blue-500/30">
                <div className="flex items-start gap-4">
                  <div className="text-5xl">👑</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">Weekly Challenge</h3>
                    <p className="text-gray-300 mb-4">
                      Complete 20 lessons this week to earn the <strong>"Study Champion"</strong> badge!
                    </p>
                    <ProgressBar
                      progress={70}
                      label="14 / 20 lessons"
                      color="primary"
                    />
                    <div className="mt-4 flex items-center gap-2">
                      <span className="text-yellow-400 font-bold text-lg">+500 XP</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-purple-400 font-semibold">Legendary Badge</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Achievement Detail Modal */}
        <AnimatePresence>
          {selectedAchievement && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAchievement(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
                onClick={(e) => e.stopPropagation()}
                className="glass rounded-3xl p-8 max-w-md w-full text-center"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="text-8xl mb-4"
                >
                  {selectedAchievement.icon}
                </motion.div>
                <h2 className="text-3xl font-bold mb-2">{selectedAchievement.name}</h2>
                <p className="text-gray-300 mb-6">{selectedAchievement.description}</p>
                
                {selectedAchievement.unlocked && (
                  <div className="glass rounded-xl p-4 mb-6">
                    <p className="text-green-400 font-semibold mb-1">✓ Unlocked!</p>
                    <p className="text-sm text-gray-400">
                      {new Date(selectedAchievement.unlockedAt).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                )}
                
                <Button onClick={() => setSelectedAchievement(null)}>Close</Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageContainer>
  );
};
