import { motion, AnimatePresence } from 'framer-motion';
import { Gift, X, Sparkles, Coins, Zap, Clock } from 'lucide-react';
import { useState } from 'react';

/**
 * Daily Rewards Component
 * Spin-the-wheel and daily login reward system
 * Features: Reward wheel, streak bonuses, claim animations
 */
export const DailyRewards = ({ onClose }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [reward, setReward] = useState(null);
  const [rotation, setRotation] = useState(0);

  const rewards = [
    { id: 1, label: '50 XP', value: 50, type: 'xp', icon: '⭐', color: 'from-blue-500 to-cyan-500' },
    { id: 2, label: '25 Coins', value: 25, type: 'coins', icon: '🪙', color: 'from-yellow-500 to-orange-500' },
    { id: 3, label: '100 XP', value: 100, type: 'xp', icon: '💎', color: 'from-purple-500 to-pink-500' },
    { id: 4, label: 'Badge', value: 1, type: 'badge', icon: '🏆', color: 'from-orange-500 to-red-500' },
    { id: 5, label: '75 XP', value: 75, type: 'xp', icon: '🌟', color: 'from-green-500 to-emerald-500' },
    { id: 6, label: '50 Coins', value: 50, type: 'coins', icon: '💰', color: 'from-yellow-400 to-yellow-600' },
    { id: 7, label: 'Power Up', value: 1, type: 'powerup', icon: '⚡', color: 'from-blue-400 to-indigo-500' },
    { id: 8, label: '200 XP', value: 200, type: 'xp', icon: '🎯', color: 'from-pink-500 to-rose-500' },
  ];

  const handleSpin = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    const spins = 5 + Math.random() * 3; // 5-8 full rotations
    const selectedIndex = Math.floor(Math.random() * rewards.length);
    const segmentAngle = 360 / rewards.length;
    const targetRotation = rotation + (spins * 360) + (selectedIndex * segmentAngle) + (segmentAngle / 2);
    
    setRotation(targetRotation);
    
    setTimeout(() => {
      setReward(rewards[selectedIndex]);
      setIsSpinning(false);
    }, 4000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="glass rounded-3xl p-6 md:p-8 w-full max-w-lg md:max-w-2xl border-2 border-yellow-500/50 relative my-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 glass p-2 rounded-full hover:bg-white/20 transition-all z-10"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="text-5xl md:text-6xl mb-3 inline-block"
          >
            🎁
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Daily Reward</h2>
          <p className="text-sm md:text-base text-gray-400">Spin the wheel for your daily prize!</p>
        </div>

        {/* Reward Wheel */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 mx-auto mb-6">
          {/* Pointer */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 z-20"
          >
            <div className="w-0 h-0 border-l-[15px] md:border-l-[20px] border-l-transparent border-r-[15px] md:border-r-[20px] border-r-transparent border-t-[25px] md:border-t-[30px] border-t-yellow-400 drop-shadow-lg" />
          </motion.div>

          {/* Wheel Container */}
          <motion.div
            animate={{ rotate: rotation }}
            transition={{
              duration: isSpinning ? 4 : 0,
              ease: isSpinning ? [0.17, 0.67, 0.35, 0.96] : 'linear',
            }}
            className="relative w-full h-full rounded-full overflow-hidden border-4 md:border-8 border-yellow-400/50 shadow-neon-pink"
            style={{ transformOrigin: 'center' }}
          >
            {/* Wheel Segments */}
            {rewards.map((rewardItem, index) => {
              const segmentAngle = 360 / rewards.length;
              const startAngle = index * segmentAngle;
              
              return (
                <div
                  key={rewardItem.id}
                  className={`absolute w-full h-full bg-gradient-to-br ${rewardItem.color}`}
                  style={{
                    clipPath: `polygon(50% 50%, ${
                      50 + 50 * Math.cos((startAngle * Math.PI) / 180)
                    }% ${
                      50 + 50 * Math.sin((startAngle * Math.PI) / 180)
                    }%, ${
                      50 + 50 * Math.cos(((startAngle + segmentAngle) * Math.PI) / 180)
                    }% ${
                      50 + 50 * Math.sin(((startAngle + segmentAngle) * Math.PI) / 180)
                    }%)`,
                  }}
                >
                  <div
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `rotate(${startAngle + segmentAngle / 2}deg) translateY(-80px)`,
                    }}
                  >
                    <div className="text-2xl md:text-3xl">{rewardItem.icon}</div>
                  </div>
                </div>
              );
            })}

            {/* Center Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-slate-900 rounded-full border-3 md:border-4 border-yellow-400 flex items-center justify-center shadow-lg">
              <Sparkles className="text-yellow-400" size={24} />
            </div>
          </motion.div>
        </div>

        {/* Spin Button */}
        {!reward && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSpin}
            disabled={isSpinning}
            className={`w-full py-3 md:py-4 rounded-xl font-bold text-base md:text-lg transition-all ${
              isSpinning
                ? 'bg-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:shadow-neon-pink'
            }`}
          >
            {isSpinning ? 'Spinning...' : 'SPIN THE WHEEL!'}
          </motion.button>
        )}

        {/* Reward Result */}
        <AnimatePresence>
          {reward && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass rounded-2xl p-4 md:p-6 border-2 border-green-500/50 text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-5xl md:text-6xl mb-3 md:mb-4"
              >
                {reward.icon}
              </motion.div>
              
              <h3 className="text-xl md:text-2xl font-bold mb-2">You Won!</h3>
              <p className="text-2xl md:text-3xl font-bold text-yellow-400 mb-3 md:mb-4">{reward.label}</p>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 md:px-8 py-2.5 md:py-3 rounded-xl font-bold text-sm md:text-base"
              >
                Claim Reward
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next Reward Timer */}
        <div className="mt-4 glass rounded-xl p-2.5 md:p-3 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-blue-400" />
            <span className="text-xs md:text-sm text-gray-400">Next reward in:</span>
          </div>
          <span className="text-xs md:text-sm font-bold text-primary">12h 34m</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

/**
 * Daily Login Bonus Card (for dashboard)
 */
export const DailyBonusCard = ({ onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="glass rounded-2xl p-6 border-2 border-yellow-500/50 cursor-pointer relative overflow-hidden"
    >
      {/* Animated Background */}
      <motion.div
        animate={{
          background: [
            'radial-gradient(circle at 0% 0%, rgba(234, 179, 8, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 100% 100%, rgba(234, 179, 8, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 0% 0%, rgba(234, 179, 8, 0.1) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute inset-0"
      />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <motion.div
            animate={{
              rotate: [0, -10, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-5xl"
          >
            🎁
          </motion.div>
          
          <div>
            <h3 className="text-xl font-bold mb-1">Daily Reward</h3>
            <p className="text-sm text-gray-400">Spin for prizes!</p>
          </div>
        </div>

        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 rounded-xl font-bold"
        >
          CLAIM
        </motion.div>
      </div>
    </motion.div>
  );
};
