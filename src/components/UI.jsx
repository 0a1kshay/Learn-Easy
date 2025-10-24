import { motion } from 'framer-motion';
import { forwardRef } from 'react';

/**
 * Primary Button Component with Framer Motion animations
 * Features: Hover effects, glow, and scale animations
 */
export const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  disabled = false,
  ...props
}) => {
  const baseStyles = 'font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-neon-blue hover:scale-105',
    secondary: 'glass text-white hover:bg-white/20 border-2 border-primary/50',
    ghost: 'text-primary hover:bg-primary/10',
    danger: 'bg-red-500 text-white hover:bg-red-600 hover:shadow-neon-pink',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      }`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {Icon && <Icon size={20} />}
      {children}
    </motion.button>
  );
};

/**
 * Animated Card Component with glassmorphism
 */
export const Card = forwardRef(({ children, className = '', hover = true, glow = false, ...props }, ref) => {
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hover ? { y: -5, boxShadow: glow ? '0 0 30px rgba(99, 102, 241, 0.5)' : undefined } : {}}
      className={`glass rounded-2xl p-6 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
});

Card.displayName = 'Card';

/**
 * Progress Bar Component with animated fill
 */
export const ProgressBar = ({ progress, label, showPercentage = true, color = 'primary', className = '' }) => {
  const colors = {
    primary: 'from-primary to-primary-light',
    secondary: 'from-secondary to-secondary-light',
    success: 'from-green-500 to-emerald-500',
    warning: 'from-yellow-500 to-orange-500',
  };

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between mb-2 text-sm">
          <span className="text-gray-300">{label}</span>
          {showPercentage && <span className="text-primary font-semibold">{progress}%</span>}
        </div>
      )}
      <div className="w-full h-3 bg-slate-800/50 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full bg-gradient-to-r ${colors[color]} rounded-full relative`}
        >
          <div className="absolute inset-0 shimmer"></div>
        </motion.div>
      </div>
    </div>
  );
};

/**
 * Badge Component for achievements
 */
export const Badge = ({ icon, name, rarity = 'common', unlocked = false, onClick }) => {
  const rarityColors = {
    common: 'from-gray-500 to-gray-600',
    rare: 'from-blue-500 to-cyan-500',
    epic: 'from-purple-500 to-pink-500',
    legendary: 'from-yellow-500 to-orange-500',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative cursor-pointer ${unlocked ? '' : 'opacity-40 grayscale'}`}
    >
      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${rarityColors[rarity]} flex items-center justify-center text-3xl shadow-lg`}>
        {icon}
      </div>
      {unlocked && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs"
        >
          ✓
        </motion.div>
      )}
      {name && <p className="text-center text-xs mt-2 text-gray-300">{name}</p>}
    </motion.div>
  );
};

/**
 * XP Counter with animated glow
 */
export const XPCounter = ({ xp, label = 'XP', animate = true }) => {
  return (
    <motion.div
      initial={animate ? { scale: 0.8, opacity: 0 } : {}}
      animate={animate ? { scale: 1, opacity: 1 } : {}}
      className="glass rounded-xl px-6 py-3 flex items-center gap-3"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="text-2xl"
      >
        ⭐
      </motion.div>
      <div>
        <p className="text-2xl font-bold neon-text">{xp.toLocaleString()}</p>
        <p className="text-xs text-gray-400">{label}</p>
      </div>
    </motion.div>
  );
};

/**
 * Level Badge with animated ring
 */
export const LevelBadge = ({ level, size = 'md' }) => {
  const sizes = {
    sm: 'w-16 h-16 text-xl',
    md: 'w-24 h-24 text-3xl',
    lg: 'w-32 h-32 text-4xl',
  };

  return (
    <div className="relative inline-block">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-secondary to-primary opacity-50 blur-md"
      />
      <div className={`relative ${sizes[size]} rounded-full bg-gradient-to-br from-primary to-secondary flex flex-col items-center justify-center font-bold shadow-neon-blue`}>
        <span className="text-xs opacity-80">LVL</span>
        <span>{level}</span>
      </div>
    </div>
  );
};

/**
 * Avatar Component
 */
export const Avatar = ({ emoji = '🚀', size = 'md', onClick, className = '' }) => {
  const sizes = {
    sm: 'w-10 h-10 text-xl',
    md: 'w-16 h-16 text-3xl',
    lg: 'w-24 h-24 text-5xl',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={`${sizes[size]} rounded-full glass flex items-center justify-center cursor-pointer ${className}`}
    >
      {emoji}
    </motion.div>
  );
};

/**
 * Input Component with glow effect
 */
export const Input = ({ label, placeholder, value, onChange, icon: Icon, className = '', ...props }) => {
  return (
    <div className={`w-full ${className}`}>
      {label && <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>}
      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon size={20} />
          </div>
        )}
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full glass rounded-xl px-4 py-3 ${Icon ? 'pl-12' : ''} focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all`}
          {...props}
        />
      </div>
    </div>
  );
};

/**
 * Loading Spinner
 */
export const LoadingSpinner = ({ size = 'md' }) => {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      className={`${sizes[size]} border-4 border-primary/30 border-t-primary rounded-full`}
    />
  );
};
