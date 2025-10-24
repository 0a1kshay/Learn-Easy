import { motion } from 'framer-motion';
import { TrendingUp, Award, BookOpen, Zap, ChevronRight, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useUserStore, useLessonsStore, useAchievementsStore } from '../store';
import { Card, ProgressBar, XPCounter, LevelBadge, Button, Badge } from '../components/UI';
import { PageContainer } from '../components/Layout';
import { QuestBoard } from '../components/gamification/QuestBoard';
import { LevelUpAnimation } from '../components/gamification/LevelUpAnimation';
import { ShineEffect } from '../components/effects/ShineEffect';
import { ConfettiCannon } from '../components/effects/ConfettiCannon';
import { AIWeaknessDetector, CodeBattle } from '../components';

/**
 * Dashboard Page - User's main learning hub
 * Features: Progress overview, XP, badges, recommended lessons, daily quests, AI insights
 */
export const Dashboard = () => {
  const navigate = useNavigate();
  const user = useUserStore((state) => state.user);
  const courses = useLessonsStore((state) => state.courses);
  const { achievements, dailyQuests } = useAchievementsStore();
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showBattle, setShowBattle] = useState(false);

  const recentAchievements = achievements.filter((a) => a.unlocked).slice(-3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Welcome Header */}
          <motion.div variants={itemVariants} className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              Welcome back, <span className="neon-text">{user.username}</span>! 👋
            </h1>
            <p className="text-gray-400 text-lg">Ready to continue your coding adventure?</p>
          </motion.div>

          {/* Stats Overview */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          >
            <Card glow>
              <LevelBadge level={user.level} size="md" />
              <p className="text-sm text-gray-400 mt-3">Current Level</p>
            </Card>

            <XPCounter xp={user.xp} label={`${user.xpToNextLevel - user.xp} XP to Level ${user.level + 1}`} />

            <Card glow className="flex items-center gap-4">
              <div className="text-4xl">🏆</div>
              <div>
                <p className="text-3xl font-bold">{recentAchievements.length}</p>
                <p className="text-sm text-gray-400">Achievements</p>
              </div>
            </Card>

            <Card glow className="flex items-center gap-4">
              <div className="text-4xl">📊</div>
              <div>
                <p className="text-3xl font-bold">#{user.rank}</p>
                <p className="text-sm text-gray-400">Global Rank</p>
              </div>
            </Card>
          </motion.div>

          {/* Progress to Next Level */}
          <motion.div variants={itemVariants} className="mb-8">
            <Card>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="text-primary" />
                Level Progress
              </h3>
              <ProgressBar
                progress={Math.floor((user.xp / user.xpToNextLevel) * 100)}
                label={`Level ${user.level} → ${user.level + 1}`}
                color="primary"
              />
            </Card>
          </motion.div>

          {/* Battle CTA */}
          <motion.div variants={itemVariants} className="mb-8">
            <Card className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border-purple-500/50 cursor-pointer hover:scale-[1.02] transition-transform" onClick={() => setShowBattle(true)}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-5xl">⚔️</div>
                  <div>
                    <h3 className="text-2xl font-bold mb-1">Code Battle Arena</h3>
                    <p className="text-gray-300">Challenge other players in real-time coding duels!</p>
                  </div>
                </div>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-6 py-3 rounded-xl hover:scale-105 transition-transform">
                  Find Match
                </Button>
              </div>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Courses & Lessons */}
            <div className="lg:col-span-2 space-y-6">
              {/* Current Courses */}
              <motion.div variants={itemVariants}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <BookOpen className="text-primary" />
                    Your Courses
                  </h2>
                  <Button variant="ghost" onClick={() => navigate('/courses')}>
                    View All <ChevronRight size={16} />
                  </Button>
                </div>

                <div className="space-y-4">
                  {courses.map((course, index) => (
                    <motion.div
                      key={course.id}
                      variants={itemVariants}
                      whileHover={{ x: 10 }}
                    >
                      <ShineEffect duration={4} delay={index * 0.5}>
                        <Card
                          hover
                          glow
                          onClick={() => navigate(`/courses/${course.id}`)}
                          className="cursor-pointer"
                        >
                        <div className="flex items-center gap-4 mb-4">
                          <div className={`text-4xl p-3 rounded-2xl bg-gradient-to-br ${course.color}`}>
                            {course.icon}
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold">{course.title}</h3>
                            <p className="text-gray-400 text-sm">{course.description}</p>
                          </div>
                          <Button size="sm" icon={Play}>
                            Continue
                          </Button>
                        </div>
                        <ProgressBar
                          progress={course.progress}
                          label={`${course.completedLessons} / ${course.totalLessons} lessons`}
                          color="primary"
                        />
                        </Card>
                      </ShineEffect>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* AI Weakness Detector */}
              <motion.div variants={itemVariants}>
                <AIWeaknessDetector />
              </motion.div>
            </div>

            {/* Right Column - Quests & Achievements */}
            <div className="space-y-6">
              {/* Daily Quests */}
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Award className="text-yellow-400" />
                  Daily Quests
                </h2>
                <div className="space-y-3">
                  {dailyQuests.map((quest) => (
                    <Card key={quest.id} className={quest.completed ? 'border-2 border-green-500/50' : ''}>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="text-2xl">{quest.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{quest.title}</h4>
                          <div className="flex items-center gap-2 text-sm text-gray-400">
                            <span>{quest.progress} / {quest.target}</span>
                            {quest.completed && <span className="text-green-400">✓ Complete</span>}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-yellow-400 font-semibold">+{quest.reward}</p>
                          <p className="text-xs text-gray-400">XP</p>
                        </div>
                      </div>
                      <ProgressBar
                        progress={Math.floor((quest.progress / quest.target) * 100)}
                        color={quest.completed ? 'success' : 'warning'}
                        showPercentage={false}
                      />
                    </Card>
                  ))}
                </div>
              </motion.div>

              {/* Recent Achievements */}
              <motion.div variants={itemVariants}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold">Recent Badges</h2>
                  <Button variant="ghost" onClick={() => navigate('/achievements')}>
                    View All <ChevronRight size={16} />
                  </Button>
                </div>
                <Card>
                  <div className="grid grid-cols-3 gap-4">
                    {recentAchievements.map((achievement) => (
                      <Badge
                        key={achievement.id}
                        icon={achievement.icon}
                        name={achievement.name}
                        unlocked={achievement.unlocked}
                        rarity="epic"
                        onClick={() => navigate('/achievements')}
                      />
                    ))}
                  </div>
                </Card>
              </motion.div>

              {/* Quick Actions */}
              <motion.div variants={itemVariants}>
                <Card className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border-2 border-blue-500/30">
                  <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => navigate('/lessons/demo')}
                    >
                      🥽 Try AR Lesson
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => navigate('/lessons/demo')}
                    >
                      🎯 Marker-Based AR
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => navigate('/leaderboard')}
                    >
                      🏆 View Leaderboard
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => navigate('/profile')}
                    >
                      ⚙️ Edit Profile
                    </Button>
                    <Button
                      variant="secondary"
                      className="w-full justify-start"
                      onClick={() => {
                        setShowLevelUp(true);
                        setShowConfetti(true);
                      }}
                    >
                      🎉 Test Level Up!
                    </Button>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>

          {/* Quest Board Section */}
          <motion.div variants={itemVariants} className="mt-8">
            <QuestBoard />
          </motion.div>
        </motion.div>
      </div>

      {/* Modals and Effects */}
      {showLevelUp && (
        <LevelUpAnimation
          isVisible={showLevelUp}
          level={user.level}
          onClose={() => setShowLevelUp(false)}
        />
      )}
      {showConfetti && (
        <ConfettiCannon
          isActive={showConfetti}
          onComplete={() => setShowConfetti(false)}
        />
      )}
      {showBattle && (
        <CodeBattle onClose={() => setShowBattle(false)} />
      )}
    </PageContainer>
  );
};
