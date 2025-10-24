import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, TrendingUp, Users, UserPlus } from 'lucide-react';
import { PageContainer } from '../components/Layout';
import { Card, Avatar, Button } from '../components/UI';
import { useLeaderboardStore, useUserStore } from '../store';
import { leaderboardAPI } from '../services/api';

/**
 * Leaderboard Page - Competitive rankings
 * Features: Top players, friend rankings, avatars
 */
export const Leaderboard = () => {
  const { leaderboard, friends, setLeaderboard } = useLeaderboardStore();
  const user = useUserStore((state) => state.user);
  const [selectedTab, setSelectedTab] = useState('global');
  const [isLoading, setIsLoading] = useState(false);

  // Fetch leaderboard data on mount
  useEffect(() => {
    const fetchLeaderboard = async () => {
      setIsLoading(true);
      try {
        const result = await leaderboardAPI.get(50);
        if (result.success && result.data) {
          // Update store with fetched data
          if (setLeaderboard) {
            setLeaderboard(result.data);
          }
        }
      } catch (error) {
        console.error('Failed to fetch leaderboard:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (selectedTab === 'global') {
      fetchLeaderboard();
    }
  }, [selectedTab]);

  const getRankColor = (rank) => {
    if (rank === 1) return 'text-yellow-400';
    if (rank === 2) return 'text-gray-300';
    if (rank === 3) return 'text-orange-400';
    return 'text-gray-400';
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  return (
    <PageContainer>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            🏆 Leaderboard
          </h1>
          <p className="text-gray-400 text-lg">
            Compete with students worldwide and climb the ranks!
          </p>
        </motion.div>

        {/* Your Rank */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-r from-primary/20 to-secondary/20 border-2 border-primary/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar emoji={user.avatar} size="lg" />
                <div>
                  <h3 className="text-2xl font-bold">{user.username}</h3>
                  <p className="text-gray-400">Level {user.level} • {user.totalXP.toLocaleString()} XP</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold neon-text">#{user.rank}</div>
                <p className="text-sm text-gray-400">Global Rank</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <div className="flex gap-2 glass rounded-2xl p-2">
            <button
              onClick={() => setSelectedTab('global')}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                selectedTab === 'global'
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-glow-md'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Trophy size={20} />
              Global
            </button>
            <button
              onClick={() => setSelectedTab('friends')}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                selectedTab === 'friends'
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-glow-md'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Users size={20} />
              Friends
            </button>
          </div>
        </motion.div>

        {/* Leaderboard List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          {selectedTab === 'global' ? (
            leaderboard.map((player, index) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 5 }}
              >
                <Card
                  hover
                  className={`${
                    player.rank <= 3 ? 'border-2 border-yellow-500/50 shadow-glow-md' : ''
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Rank */}
                    <div className={`text-3xl font-bold w-16 text-center ${getRankColor(player.rank)}`}>
                      {getRankIcon(player.rank)}
                    </div>

                    {/* Avatar & Info */}
                    <Avatar emoji={player.avatar} size="md" />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">{player.username}</h3>
                      <p className="text-sm text-gray-400">Level {player.level}</p>
                    </div>

                    {/* XP */}
                    <div className="text-right">
                      <div className="text-xl font-bold text-primary">
                        {player.xp.toLocaleString()}
                      </div>
                      <p className="text-xs text-gray-400">Total XP</p>
                    </div>

                    {/* Trend Icon */}
                    <div className="w-8">
                      {player.rank <= 10 && <TrendingUp className="text-green-400" size={20} />}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          ) : (
            <>
              {friends.map((friend, index) => (
                <motion.div
                  key={friend.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 5 }}
                >
                  <Card hover>
                    <div className="flex items-center gap-4">
                      <Avatar emoji={friend.avatar} size="md" />
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">{friend.username}</h3>
                        <div className="flex items-center gap-2 text-sm">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              friend.status === 'online' ? 'bg-green-400' : 'bg-gray-500'
                            }`}
                          />
                          <span className="text-gray-400">
                            {friend.status === 'online' ? 'Online' : `Last active ${friend.lastActive}`}
                          </span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        Challenge
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}

              {/* Add Friends CTA */}
              <Card className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 border-2 border-blue-500/30">
                <div className="text-center py-8">
                  <UserPlus size={48} className="mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-bold mb-2">Add More Friends</h3>
                  <p className="text-gray-400 mb-4">
                    Compete with your classmates and track their progress!
                  </p>
                  <Button>Find Friends</Button>
                </div>
              </Card>
            </>
          )}
        </motion.div>

        {/* Rewards Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <Card className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border-2 border-yellow-500/30">
            <div className="flex items-start gap-4">
              <div className="text-5xl">🎁</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Weekly Rewards</h3>
                <p className="text-gray-300 mb-3">
                  Top 3 players each week receive exclusive badges and bonus XP!
                </p>
                <div className="flex gap-4 text-sm">
                  <div className="glass px-4 py-2 rounded-lg">
                    🥇 +1000 XP + Legendary Badge
                  </div>
                  <div className="glass px-4 py-2 rounded-lg">
                    🥈 +500 XP + Epic Badge
                  </div>
                  <div className="glass px-4 py-2 rounded-lg">
                    🥉 +250 XP + Rare Badge
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </PageContainer>
  );
};
