import { motion } from 'framer-motion';

/**
 * Loading States Component Collection
 * Creative loading animations for different contexts
 */

/**
 * Code Typing Loader
 * Simulates typing code effect
 */
export const CodeTypingLoader = () => {
  const codeLines = [
    'import { awesome } from "codequest";',
    'const loading = true;',
    'while (loading) {',
    '  console.log("Almost there...");',
    '}',
  ];

  return (
    <div className="glass rounded-xl p-6 font-mono text-sm">
      {codeLines.map((line, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            delay: index * 0.3,
            repeat: Infinity,
            repeatDelay: 2,
          }}
          className="text-primary mb-1"
        >
          {line}
        </motion.div>
      ))}
      
      <motion.div
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="text-secondary mt-2"
      >
        ▊
      </motion.div>
    </div>
  );
};

/**
 * Robot Walking Loader
 * Animated robot mascot
 */
export const RobotWalkingLoader = () => {
  return (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        animate={{
          x: [-50, 50, -50],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="text-6xl"
      >
        <motion.span
          animate={{
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
          }}
        >
          🤖
        </motion.span>
      </motion.div>
      
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-gray-400"
      >
        Loading your adventure...
      </motion.p>
    </div>
  );
};

/**
 * Progress Wave Loader
 */
export const ProgressWaveLoader = ({ progress = 0, label = 'Loading' }) => {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-400">{label}</span>
        <span className="text-sm font-bold text-primary">{progress}%</span>
      </div>
      
      <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-gradient-to-r from-primary via-secondary to-purple-500 relative"
        >
          {/* Wave effect */}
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
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
            }}
          />
        </motion.div>
      </div>
    </div>
  );
};

/**
 * Orbiting Dots Loader
 */
export const OrbitingDotsLoader = () => {
  const dots = [0, 1, 2, 3];
  
  return (
    <div className="relative w-24 h-24">
      {dots.map((dot, i) => (
        <motion.div
          key={i}
          className="absolute w-4 h-4 bg-primary rounded-full"
          style={{
            top: '50%',
            left: '50%',
            marginTop: -8,
            marginLeft: -8,
          }}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
            delay: i * 0.5,
          }}
        >
          <div
            className="w-full h-full bg-gradient-to-r from-primary to-secondary rounded-full"
            style={{
              transform: `translateX(${30}px)`,
            }}
          />
        </motion.div>
      ))}
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="text-2xl"
        >
          ⚡
        </motion.div>
      </div>
    </div>
  );
};

/**
 * Pulsing Grid Loader
 */
export const PulsingGridLoader = () => {
  const grid = Array.from({ length: 9 });
  
  return (
    <div className="grid grid-cols-3 gap-2">
      {grid.map((_, index) => (
        <motion.div
          key={index}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: index * 0.1,
          }}
          className="w-4 h-4 bg-gradient-to-br from-primary to-secondary rounded"
        />
      ))}
    </div>
  );
};

/**
 * Skeleton Card Loader
 */
export const SkeletonCardLoader = () => {
  return (
    <div className="glass rounded-2xl p-6 space-y-4">
      {/* Avatar + Title */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-slate-800 relative overflow-hidden">
          <motion.div
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
        </div>
        
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-slate-800 rounded w-3/4 relative overflow-hidden">
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
          </div>
          <div className="h-3 bg-slate-800 rounded w-1/2 relative overflow-hidden">
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
              className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
          </div>
        </div>
      </div>
      
      {/* Content lines */}
      {[100, 80, 90].map((width, index) => (
        <div
          key={index}
          className="h-3 bg-slate-800 rounded relative overflow-hidden"
          style={{ width: `${width}%` }}
        >
          <motion.div
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.1 }}
            className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
        </div>
      ))}
    </div>
  );
};

/**
 * Full Page Loader
 */
export const FullPageLoader = ({ message = 'Loading CodeQuest...' }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/95 backdrop-blur-md"
    >
      <div className="text-center">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="text-8xl mb-6"
        >
          🎮
        </motion.div>
        
        <motion.h2
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="text-2xl font-bold mb-4"
        >
          {message}
        </motion.h2>
        
        <div className="flex gap-2 justify-center">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              className="w-3 h-3 bg-primary rounded-full"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Minimal Spinner
 */
export const MinimalSpinner = ({ size = 'md', color = 'primary' }) => {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  const colors = {
    primary: 'border-primary border-t-transparent',
    secondary: 'border-secondary border-t-transparent',
    white: 'border-white border-t-transparent',
  };

  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      className={`${sizes[size]} ${colors[color]} rounded-full`}
    />
  );
};
