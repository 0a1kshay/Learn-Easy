import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Calendar, Settings as SettingsIcon, Bell, Lock, Palette, Save } from 'lucide-react';
import { PageContainer } from '../components/Layout';
import { Card, Button, Input, Avatar } from '../components/UI';
import { useUserStore, useThemeStore } from '../store';

/**
 * Profile & Settings Page
 * Features: Avatar customization, settings, theme toggle
 */
export const Profile = () => {
  const user = useUserStore((state) => state.user);
  const updateUser = useUserStore((state) => state.updateUser);
  const { isDark, toggleTheme } = useThemeStore();
  
  const [selectedTab, setSelectedTab] = useState('profile');
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar);

  const avatarOptions = ['🚀', '🤖', '👨‍💻', '👩‍💻', '🧑‍🚀', '🦄', '🐱', '🐶', '🦊', '🐼', '🦁', '🐸'];

  const handleSave = () => {
    updateUser({
      username,
      email,
      avatar: selectedAvatar,
    });
    alert('Profile updated successfully! ✓');
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <PageContainer>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            ⚙️ Profile & Settings
          </h1>
          <p className="text-gray-400 text-lg">Customize your CodeQuest experience</p>
        </motion.div>

        {/* Profile Header Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-r from-primary/20 to-secondary/20 border-2 border-primary/50">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Avatar emoji={selectedAvatar} size="lg" />
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-bold mb-1">{user.username}</h2>
                <p className="text-gray-400 mb-2">{user.email}</p>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  <span className="glass px-3 py-1 rounded-lg text-sm">
                    Level {user.level}
                  </span>
                  <span className="glass px-3 py-1 rounded-lg text-sm">
                    {user.totalXP.toLocaleString()} XP
                  </span>
                  <span className="glass px-3 py-1 rounded-lg text-sm">
                    Joined {new Date(user.joinedDate).toLocaleDateString()}
                  </span>
                </div>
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {selectedTab === 'profile' && (
            <div className="space-y-6">
              <Card>
                <h3 className="text-2xl font-bold mb-6">Edit Profile</h3>
                
                <div className="space-y-6">
                  {/* Avatar Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      Choose Avatar
                    </label>
                    <div className="grid grid-cols-6 md:grid-cols-12 gap-3">
                      {avatarOptions.map((emoji) => (
                        <motion.button
                          key={emoji}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setSelectedAvatar(emoji)}
                          className={`w-14 h-14 rounded-xl flex items-center justify-center text-3xl transition-all ${
                            selectedAvatar === emoji
                              ? 'bg-gradient-to-br from-primary to-secondary shadow-glow-md'
                              : 'glass hover:bg-white/20'
                          }`}
                        >
                          {emoji}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Username */}
                  <Input
                    label="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    icon={User}
                    placeholder="Enter username"
                  />

                  {/* Email */}
                  <Input
                    label="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    icon={Mail}
                    placeholder="Enter email"
                    type="email"
                  />

                  {/* Save Button */}
                  <Button onClick={handleSave} icon={Save} className="w-full">
                    Save Changes
                  </Button>
                </div>
              </Card>

              {/* Stats Card */}
              <Card>
                <h3 className="text-2xl font-bold mb-6">Your Stats</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-3xl mb-2">📚</div>
                    <div className="text-2xl font-bold text-primary">19</div>
                    <p className="text-sm text-gray-400">Lessons Completed</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-2">⏱️</div>
                    <div className="text-2xl font-bold text-primary">42h</div>
                    <p className="text-sm text-gray-400">Learning Time</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-2">🔥</div>
                    <div className="text-2xl font-bold text-primary">7</div>
                    <p className="text-sm text-gray-400">Day Streak</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-2">🏆</div>
                    <div className="text-2xl font-bold text-primary">6</div>
                    <p className="text-sm text-gray-400">Achievements</p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {selectedTab === 'settings' && (
            <div className="space-y-6">
              <Card>
                <h3 className="text-2xl font-bold mb-6">Appearance</h3>
                
                <div className="space-y-4">
                  {/* Theme Toggle */}
                  <div className="flex items-center justify-between p-4 glass rounded-xl">
                    <div className="flex items-center gap-3">
                      <Palette className="text-primary" />
                      <div>
                        <h4 className="font-semibold">Dark Mode</h4>
                        <p className="text-sm text-gray-400">
                          {isDark ? 'Currently enabled' : 'Currently disabled'}
                        </p>
                      </div>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={toggleTheme}
                      className={`relative w-16 h-8 rounded-full transition-all ${
                        isDark ? 'bg-primary' : 'bg-gray-600'
                      }`}
                    >
                      <motion.div
                        animate={{ x: isDark ? 32 : 0 }}
                        className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-lg"
                      />
                    </motion.button>
                  </div>

                  {/* Font Size */}
                  <div className="flex items-center justify-between p-4 glass rounded-xl">
                    <div className="flex items-center gap-3">
                      <SettingsIcon className="text-primary" />
                      <div>
                        <h4 className="font-semibold">Font Size</h4>
                        <p className="text-sm text-gray-400">Adjust text size</p>
                      </div>
                    </div>
                    <select className="glass px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50">
                      <option>Small</option>
                      <option selected>Medium</option>
                      <option>Large</option>
                    </select>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-2xl font-bold mb-6">Privacy & Security</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 glass rounded-xl">
                    <div className="flex items-center gap-3">
                      <Lock className="text-primary" />
                      <div>
                        <h4 className="font-semibold">Profile Visibility</h4>
                        <p className="text-sm text-gray-400">Who can see your profile</p>
                      </div>
                    </div>
                    <select className="glass px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50">
                      <option>Everyone</option>
                      <option selected>Friends Only</option>
                      <option>Private</option>
                    </select>
                  </div>

                  <Button variant="danger" className="w-full">
                    Change Password
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {selectedTab === 'notifications' && (
            <Card>
              <h3 className="text-2xl font-bold mb-6">Notification Preferences</h3>
              
              <div className="space-y-4">
                {[
                  { label: 'Daily Quest Reminders', desc: 'Get notified about daily quests' },
                  { label: 'Achievement Unlocks', desc: 'Celebrate when you unlock achievements' },
                  { label: 'Friend Activity', desc: 'See what your friends are learning' },
                  { label: 'Leaderboard Updates', desc: 'Know when your rank changes' },
                  { label: 'Learning Streak', desc: 'Reminders to maintain your streak' },
                ].map((notification, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 glass rounded-xl"
                  >
                    <div>
                      <h4 className="font-semibold">{notification.label}</h4>
                      <p className="text-sm text-gray-400">{notification.desc}</p>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      className="relative w-16 h-8 rounded-full bg-primary"
                    >
                      <motion.div
                        initial={{ x: 32 }}
                        className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-lg"
                      />
                    </motion.button>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </motion.div>
      </div>
    </PageContainer>
  );
};
