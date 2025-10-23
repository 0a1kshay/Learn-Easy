import { motion } from 'framer-motion';
import { Zap, Clock, Brain, Target, Lock, ShoppingCart } from 'lucide-react';
import { Card } from '../UI';

/**
 * Power-Ups Component
 * RPG-style inventory system for learning boosters
 * Features: XP multipliers, hint tokens, time extensions, passive bonuses
 */
export const PowerUps = () => {
  const inventory = [
    {
      id: 1,
      name: 'XP Booster',
      description: '2x XP for 1 hour',
      icon: '⭐',
      owned: 3,
      rarity: 'common',
      color: 'from-blue-500 to-cyan-500',
      effect: '+100% XP',
    },
    {
      id: 2,
      name: 'Hint Token',
      description: 'Get a free hint on any challenge',
      icon: '💡',
      owned: 5,
      rarity: 'common',
      color: 'from-yellow-500 to-orange-500',
      effect: '1 Hint',
    },
    {
      id: 3,
      name: 'Time Freeze',
      description: 'Pause the timer for 5 minutes',
      icon: '⏸️',
      owned: 2,
      rarity: 'rare',
      color: 'from-purple-500 to-pink-500',
      effect: '+5 min',
    },
    {
      id: 4,
      name: 'Code Reveal',
      description: 'Show solution for one challenge',
      icon: '🔍',
      owned: 1,
      rarity: 'epic',
      color: 'from-red-500 to-pink-500',
      effect: 'Solution',
    },
  ];

  const shop = [
    {
      id: 5,
      name: 'Mega XP Boost',
      description: '5x XP for 30 minutes',
      icon: '💎',
      cost: 100,
      rarity: 'legendary',
      color: 'from-purple-600 to-pink-600',
      effect: '+400% XP',
    },
    {
      id: 6,
      name: 'Auto-Complete',
      description: 'Instantly complete one lesson',
      icon: '🚀',
      cost: 150,
      rarity: 'epic',
      color: 'from-orange-500 to-red-600',
      effect: 'Skip',
    },
    {
      id: 7,
      name: 'Streak Shield',
      description: 'Protect your streak for 3 days',
      icon: '🛡️',
      cost: 75,
      rarity: 'rare',
      color: 'from-green-500 to-emerald-600',
      effect: 'Protection',
    },
  ];

  const getRarityBorder = (rarity) => {
    const borders = {
      common: 'border-gray-500/50',
      rare: 'border-blue-500/50',
      epic: 'border-purple-500/50',
      legendary: 'border-yellow-500/50',
    };
    return borders[rarity] || borders.common;
  };

  const PowerUpCard = ({ powerup, showCount = true, isShop = false }) => (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className={`glass rounded-2xl p-4 border-2 ${getRarityBorder(powerup.rarity)} cursor-pointer relative overflow-hidden`}
    >
      {/* Rarity Glow */}
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 2, repeat: Infinity }}
        className={`absolute inset-0 bg-gradient-to-br ${powerup.color} opacity-10`}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon & Count */}
        <div className="flex items-start justify-between mb-3">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
            className={`text-5xl p-3 rounded-xl bg-gradient-to-br ${powerup.color}`}
          >
            {powerup.icon}
          </motion.div>
          
          {showCount && powerup.owned > 0 && (
            <div className="bg-primary text-white text-sm font-bold px-3 py-1 rounded-full">
              x{powerup.owned}
            </div>
          )}
          
          {isShop && (
            <div className="flex items-center gap-1 glass px-3 py-1 rounded-full">
              <span className="text-sm">🪙</span>
              <span className="text-sm font-bold">{powerup.cost}</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="mb-3">
          <h4 className="font-bold text-lg mb-1">{powerup.name}</h4>
          <p className="text-xs text-gray-400 mb-2">{powerup.description}</p>
          
          {/* Rarity Badge */}
          <span className={`text-xs px-2 py-1 rounded-full bg-gradient-to-r ${powerup.color} font-semibold uppercase`}>
            {powerup.rarity}
          </span>
        </div>

        {/* Effect Badge */}
        <div className="glass rounded-lg px-3 py-2 text-center">
          <div className="text-xs text-gray-400 mb-1">Effect</div>
          <div className="text-sm font-bold text-primary">{powerup.effect}</div>
        </div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-full mt-3 py-2 rounded-xl font-bold text-sm ${
            isShop
              ? 'bg-gradient-to-r from-green-500 to-emerald-500'
              : powerup.owned > 0
              ? 'bg-gradient-to-r from-primary to-secondary'
              : 'bg-gray-600 cursor-not-allowed'
          }`}
          disabled={!isShop && powerup.owned === 0}
        >
          {isShop ? 'Buy Now' : powerup.owned > 0 ? 'Use' : 'Out of Stock'}
        </motion.button>
      </div>

      {/* Locked Overlay */}
      {!isShop && powerup.owned === 0 && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-20 rounded-2xl">
          <Lock size={40} className="text-gray-400" />
        </div>
      )}
    </motion.div>
  );

  return (
    <div className="space-y-8">
      {/* Your Inventory */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold flex items-center gap-3 mb-2">
              <Zap className="text-yellow-400" />
              Power-Up Inventory
            </h2>
            <p className="text-gray-400">Use power-ups to boost your learning</p>
          </div>
          
          <div className="glass rounded-xl px-4 py-2 flex items-center gap-2">
            <span className="text-2xl">🪙</span>
            <div>
              <div className="text-2xl font-bold text-yellow-400">250</div>
              <div className="text-xs text-gray-400">Coins</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {inventory.map((powerup) => (
            <PowerUpCard key={powerup.id} powerup={powerup} />
          ))}
        </div>
      </div>

      {/* Active Power-Ups */}
      <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/30">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Zap className="text-yellow-400" size={20} />
          Active Power-Ups
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Active Effect 1 */}
          <div className="glass rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                <span className="font-semibold">XP Booster</span>
              </div>
              <span className="text-primary text-sm font-bold">2x</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 3600 }}
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
              />
            </div>
            <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
              <Clock size={12} />
              <span>45:23 remaining</span>
            </div>
          </div>

          {/* Empty Slot */}
          <div className="glass rounded-xl p-4 border-2 border-dashed border-gray-600 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <Lock size={24} className="mx-auto mb-2" />
              <p className="text-xs">Empty Slot</p>
            </div>
          </div>

          {/* Empty Slot */}
          <div className="glass rounded-xl p-4 border-2 border-dashed border-gray-600 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <Lock size={24} className="mx-auto mb-2" />
              <p className="text-xs">Empty Slot</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Shop */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <ShoppingCart className="text-green-400" />
            Power-Up Shop
          </h2>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass px-6 py-2 rounded-xl font-semibold hover:bg-white/20"
          >
            View All Items
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {shop.map((powerup) => (
            <PowerUpCard key={powerup.id} powerup={powerup} showCount={false} isShop={true} />
          ))}
        </div>
      </div>

      {/* Daily Deals */}
      <Card className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-2 border-yellow-500/30">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold flex items-center gap-2 mb-1">
              <Sparkles className="text-yellow-400" size={20} />
              Daily Deal - 50% OFF!
            </h3>
            <p className="text-sm text-gray-400">Limited time offer</p>
          </div>
          
          <div className="glass rounded-xl px-4 py-2 text-center">
            <div className="text-sm text-gray-400">Expires in</div>
            <div className="text-xl font-bold text-yellow-400">05:42:18</div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <PowerUpCard
            powerup={{
              id: 8,
              name: 'Ultimate Bundle',
              description: '10x XP Boost + 5 Hints + Time Freeze',
              icon: '🎁',
              cost: 150,
              rarity: 'legendary',
              color: 'from-purple-600 to-pink-600',
              effect: 'Bundle',
            }}
            showCount={false}
            isShop={true}
          />
          
          <div className="glass rounded-xl p-6 flex flex-col justify-center">
            <div className="text-center mb-4">
              <div className="text-6xl mb-2">🔥</div>
              <h4 className="text-2xl font-bold mb-2">Limited Offer!</h4>
              <p className="text-gray-400 mb-4">
                Get the Ultimate Bundle for only <span className="line-through">300</span>{' '}
                <span className="text-yellow-400 text-2xl font-bold">150 coins</span>
              </p>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 py-3 rounded-xl font-bold"
            >
              Buy Now - Save 50%!
            </motion.button>
          </div>
        </div>
      </Card>
    </div>
  );
};
