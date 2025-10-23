import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, Trophy, Gift, X } from 'lucide-react';
import { useEffect, useState } from 'react';

/**
 * Level Up Animation Component
 * Full-screen celebration when player levels up
 * Features: Confetti, rewards showcase, sound effects ready, social share
 */
export const LevelUpAnimation = ({ isVisible, level, rewards = [], onClose }) => {
  const [showRewards, setShowRewards] = useState(false);
  
  useEffect(() => {
    if (isVisible) {
      // Show rewards after initial animation
      const timer = setTimeout(() => setShowRewards(true), 1500);
      return () => clearTimeout(timer);
    } else {
      setShowRewards(false);
    }
  }, [isVisible]);

  // Particle/Star positions for background
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    scale: Math.random() * 0.5 + 0.5,
    delay: Math.random() * 0.5,
  }));

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md"
        >
          {/* Animated Background Particles */}
          <div className="absolute inset-0 overflow-hidden">
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                initial={{
                  x: `${particle.x}vw`,
                  y: `${particle.y}vh`,
                  scale: 0,
                  opacity: 0,
                }}
                animate={{
                  scale: particle.scale,
                  opacity: [0, 1, 0],
                  rotate: 360,
                }}
                transition={{
                  duration: 2,
                  delay: particle.delay,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
                className="absolute"
              >
                <Sparkles className="text-yellow-400" size={20} />
              </motion.div>
            ))}
          </div>

          {/* Radial Glow Effect */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 3, opacity: 0.3 }}
            transition={{ duration: 1.5 }}
            className="absolute w-96 h-96 bg-gradient-radial from-primary via-secondary to-transparent rounded-full blur-3xl"
          />

          {/* Main Content */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: 'spring', duration: 1 }}
            className="relative z-10 text-center"
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              onClick={onClose}
              className="absolute -top-4 -right-4 glass p-2 rounded-full hover:bg-white/20"
            >
              <X size={20} />
            </motion.button>

            {/* Level Badge with Pulse */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 360],
              }}
              transition={{
                scale: { duration: 1, repeat: Infinity, repeatDelay: 2 },
                rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
              }}
              className="relative mx-auto w-48 h-48 mb-8"
            >
              {/* Outer Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-4 border-dashed border-primary/50"
              />
              
              {/* Inner Badge */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary via-secondary to-purple-500 flex flex-col items-center justify-center shadow-neon-blue">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring' }}
                  className="text-sm font-bold opacity-80"
                >
                  LEVEL
                </motion.span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7, type: 'spring' }}
                  className="text-6xl font-bold"
                >
                  {level}
                </motion.span>
              </div>

              {/* Orbiting Stars */}
              {[0, 120, 240].map((angle, i) => (
                <motion.div
                  key={i}
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: i * 0.3,
                  }}
                  className="absolute inset-0"
                >
                  <Star
                    className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-yellow-400 fill-yellow-400"
                    size={24}
                    style={{ transform: `rotate(${angle}deg) translateY(-6rem)` }}
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Level Up Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                LEVEL UP!
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                You've reached Level {level}!
              </p>
            </motion.div>

            {/* Rewards Section */}
            <AnimatePresence>
              {showRewards && (
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-3xl p-8 max-w-2xl mx-4 border-2 border-primary/30"
                >
                  <h3 className="text-2xl font-bold mb-6 flex items-center justify-center gap-2">
                    <Gift className="text-yellow-400" />
                    New Rewards Unlocked!
                  </h3>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {/* XP Bonus */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.2 }}
                      className="glass rounded-2xl p-4 border-2 border-blue-500/50"
                    >
                      <div className="text-4xl mb-2">⭐</div>
                      <div className="text-2xl font-bold text-blue-400">+500</div>
                      <div className="text-sm text-gray-400">Bonus XP</div>
                    </motion.div>

                    {/* New Badge */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.4 }}
                      className="glass rounded-2xl p-4 border-2 border-purple-500/50"
                    >
                      <div className="text-4xl mb-2">🏆</div>
                      <div className="text-lg font-bold text-purple-400">New Badge</div>
                      <div className="text-sm text-gray-400">Achievement</div>
                    </motion.div>

                    {/* Coins */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.6 }}
                      className="glass rounded-2xl p-4 border-2 border-yellow-500/50"
                    >
                      <div className="text-4xl mb-2">🪙</div>
                      <div className="text-2xl font-bold text-yellow-400">+100</div>
                      <div className="text-sm text-gray-400">Coins</div>
                    </motion.div>
                  </div>

                  {/* Unlocked Features */}
                  <div className="glass rounded-xl p-4 mb-6 bg-gradient-to-r from-primary/10 to-secondary/10">
                    <h4 className="font-bold mb-3 flex items-center gap-2">
                      <Sparkles className="text-yellow-400" size={18} />
                      New Features Unlocked
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                        <span>Advanced AR Lessons</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                        <span>Code Arena Multiplayer</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                        <span>Custom Avatar Accessories</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 bg-gradient-to-r from-primary to-secondary py-3 rounded-xl font-bold"
                      onClick={onClose}
                    >
                      Continue Learning
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="glass py-3 px-6 rounded-xl font-bold hover:bg-white/20"
                    >
                      Share
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Corner Sparkles */}
          {[
            { top: '10%', left: '10%' },
            { top: '10%', right: '10%' },
            { bottom: '10%', left: '10%' },
            { bottom: '10%', right: '10%' },
          ].map((pos, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, rotate: 0 }}
              animate={{
                scale: [0, 1.5, 0],
                rotate: 360,
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.5,
              }}
              className="absolute"
              style={pos}
            >
              <Sparkles className="text-yellow-400" size={40} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * Mini Level Up Notification (non-blocking)
 */
export const LevelUpNotification = ({ level, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      className="fixed top-20 right-4 z-50 glass rounded-2xl p-4 border-2 border-primary/50 shadow-neon-blue min-w-[300px]"
    >
      <div className="flex items-center gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="text-4xl"
        >
          🎉
        </motion.div>
        
        <div className="flex-1">
          <h4 className="font-bold text-lg">Level Up!</h4>
          <p className="text-sm text-gray-400">You reached Level {level}</p>
        </div>

        <button onClick={onClose} className="text-gray-400 hover:text-white">
          <X size={20} />
        </button>
      </div>
    </motion.div>
  );
};
