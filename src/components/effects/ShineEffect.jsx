import { motion } from 'framer-motion';

/**
 * Shine Effect Component
 * Animated shimmer/shine overlay for cards and UI elements
 * Can be applied to any component to add polish
 */
export const ShineEffect = ({ children, className = '', duration = 3, delay = 0 }) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {children}
      
      {/* Diagonal Shine Sweep */}
      <motion.div
        initial={{ x: '-100%', y: '-100%' }}
        animate={{
          x: '200%',
          y: '200%',
        }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          repeatDelay: 5,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 w-full h-full"
        style={{
          background:
            'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)',
          transform: 'skewX(-20deg)',
        }}
      />
    </div>
  );
};

/**
 * Glow Pulse Effect
 * Pulsing glow animation for important elements
 */
export const GlowPulse = ({ children, color = 'primary', className = '' }) => {
  const colors = {
    primary: 'shadow-neon-blue',
    secondary: 'shadow-neon-pink',
    purple: 'shadow-neon-purple',
    success: 'shadow-glow-lg',
  };

  return (
    <motion.div
      animate={{
        boxShadow: [
          `0 0 20px var(--tw-shadow-color, rgba(99, 102, 241, 0.5))`,
          `0 0 40px var(--tw-shadow-color, rgba(99, 102, 241, 0.8))`,
          `0 0 20px var(--tw-shadow-color, rgba(99, 102, 241, 0.5))`,
        ],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={`${colors[color]} ${className}`}
    >
      {children}
    </motion.div>
  );
};

/**
 * Shimmer Skeleton Loader
 * Loading placeholder with shimmer animation
 */
export const ShimmerSkeleton = ({ width = '100%', height = '20px', className = '' }) => {
  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-slate-800/50 ${className}`}
      style={{ width, height }}
    >
      <motion.div
        animate={{
          x: ['-100%', '200%'],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-0 w-full h-full"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
        }}
      />
    </div>
  );
};

/**
 * Gradient Border Animation
 * Rotating gradient border effect
 */
export const AnimatedBorder = ({ children, className = '' }) => {
  return (
    <div className={`relative p-[2px] rounded-2xl ${className}`}>
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-0 rounded-2xl"
        style={{
          background:
            'conic-gradient(from 0deg, #6366f1, #ec4899, #00f3ff, #6366f1)',
        }}
      />
      <div className="relative glass rounded-2xl">{children}</div>
    </div>
  );
};

/**
 * Sparkle Effect
 * Random sparkles appearing around element
 */
export const SparkleEffect = ({ children, count = 5 }) => {
  const sparkles = Array.from({ length: count }, (_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 2,
    duration: 1 + Math.random(),
  }));

  return (
    <div className="relative">
      {children}
      
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: sparkle.duration,
            delay: sparkle.delay,
            repeat: Infinity,
            repeatDelay: 3,
          }}
          className="absolute pointer-events-none"
          style={{
            top: sparkle.top,
            left: sparkle.left,
          }}
        >
          <div className="w-2 h-2 bg-yellow-400 rounded-full" />
        </motion.div>
      ))}
    </div>
  );
};

/**
 * Holographic Effect
 * Rainbow holographic gradient on hover
 */
export const HolographicCard = ({ children, className = '' }) => {
  return (
    <motion.div
      whileHover={{
        scale: 1.02,
      }}
      className={`relative overflow-hidden rounded-2xl ${className}`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 opacity-0 transition-opacity"
        style={{
          background:
            'linear-gradient(45deg, rgba(255,0,128,0.3), rgba(0,255,255,0.3), rgba(255,255,0,0.3), rgba(128,0,255,0.3))',
          backgroundSize: '400% 400%',
        }}
      >
        <motion.div
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
          }}
          className="w-full h-full"
          style={{
            background:
              'linear-gradient(45deg, rgba(255,0,128,0.3), rgba(0,255,255,0.3), rgba(255,255,0,0.3), rgba(128,0,255,0.3))',
            backgroundSize: '400% 400%',
          }}
        />
      </motion.div>
      
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

/**
 * Floating Animation
 * Gentle floating/bobbing effect
 */
export const FloatingElement = ({ children, offset = 20, duration = 3 }) => {
  return (
    <motion.div
      animate={{
        y: [-offset, offset, -offset],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  );
};

/**
 * Text Glow Effect
 * Animated text with neon glow
 */
export const GlowText = ({ children, className = '' }) => {
  return (
    <motion.span
      animate={{
        textShadow: [
          '0 0 10px rgba(99, 102, 241, 0.5)',
          '0 0 20px rgba(99, 102, 241, 0.8)',
          '0 0 10px rgba(99, 102, 241, 0.5)',
        ],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
      }}
      className={`neon-text ${className}`}
    >
      {children}
    </motion.span>
  );
};
