import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

/**
 * Enhanced Parallax Background with Multiple Layers
 * Creates depth with floating code symbols and geometric shapes
 */
export const ParallaxScenes = () => {
  const mouseX = useRef(0);
  const mouseY = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.current = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY.current = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const codeSymbols = ['<', '>', '{', '}', '(', ')', '[', ']', ';', '=', '+', '-', '*', '/'];
  const geometricShapes = ['◆', '▲', '●', '■', '★', '◉'];

  // Generate random elements
  const layers = [
    { depth: 0.1, count: 15, symbols: codeSymbols, size: 'text-2xl', opacity: 0.1 },
    { depth: 0.3, count: 10, symbols: geometricShapes, size: 'text-3xl', opacity: 0.15 },
    { depth: 0.5, count: 8, symbols: codeSymbols, size: 'text-4xl', opacity: 0.2 },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {layers.map((layer, layerIndex) => (
        <motion.div
          key={layerIndex}
          className="absolute inset-0"
          style={{
            x: mouseX.current * layer.depth * 50,
            y: mouseY.current * layer.depth * 50,
          }}
        >
          {Array.from({ length: layer.count }).map((_, i) => {
            const symbol = layer.symbols[Math.floor(Math.random() * layer.symbols.length)];
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const delay = Math.random() * 5;
            const duration = 10 + Math.random() * 10;

            return (
              <motion.div
                key={i}
                initial={{
                  x: `${x}vw`,
                  y: `${y}vh`,
                  opacity: 0,
                }}
                animate={{
                  opacity: [0, layer.opacity, 0],
                  y: [`${y}vh`, `${y + 20}vh`, `${y}vh`],
                  rotate: [0, 360],
                }}
                transition={{
                  duration,
                  delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`absolute ${layer.size} text-primary/50`}
              >
                {symbol}
              </motion.div>
            );
          })}
        </motion.div>
      ))}
    </div>
  );
};

/**
 * Floating Geometric Shapes
 */
export const FloatingShapes = () => {
  const shapes = [
    { component: 'div', className: 'w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-lg', delay: 0 },
    { component: 'div', className: 'w-16 h-16 bg-gradient-to-br from-secondary to-purple-500 rounded-full', delay: 1 },
    { component: 'div', className: 'w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 transform rotate-45', delay: 2 },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className={`absolute ${shape.className} opacity-10 blur-sm`}
          style={{
            left: `${20 + index * 30}%`,
            top: `${30 + index * 20}%`,
          }}
          animate={{
            y: [-50, 50, -50],
            x: [-30, 30, -30],
            rotate: [0, 360],
          }}
          transition={{
            duration: 15 + index * 5,
            delay: shape.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

/**
 * Grid Pattern Background
 */
export const GridPattern = () => {
  return (
    <div className="fixed inset-0 pointer-events-none opacity-20">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
    </div>
  );
};

/**
 * Animated Wave Background
 */
export const WaveBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
      <svg
        className="absolute bottom-0 w-full"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <motion.path
          fill="url(#wave-gradient)"
          fillOpacity="0.3"
          initial={{ d: "M0,160 C320,240 640,80 960,160 C1280,240 1440,160 1440,160 L1440,320 L0,320 Z" }}
          animate={{
            d: [
              "M0,160 C320,240 640,80 960,160 C1280,240 1440,160 1440,160 L1440,320 L0,320 Z",
              "M0,160 C320,80 640,240 960,160 C1280,80 1440,160 1440,160 L1440,320 L0,320 Z",
              "M0,160 C320,240 640,80 960,160 C1280,240 1440,160 1440,160 L1440,320 L0,320 Z",
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <defs>
          <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="50%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

/**
 * Particle Field (Starfield Effect)
 */
export const ParticleField = ({ count = 100 }) => {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: 5 + Math.random() * 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
};

/**
 * Radial Glow Effect
 */
export const RadialGlow = ({ color = 'primary', intensity = 0.5 }) => {
  const colors = {
    primary: 'rgba(99, 102, 241',
    secondary: 'rgba(236, 72, 153',
    blue: 'rgba(0, 243, 255',
    purple: 'rgba(181, 55, 242',
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [intensity * 0.8, intensity, intensity * 0.8],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${colors[color]}, ${intensity}) 0%, transparent 70%)`,
        }}
      />
    </div>
  );
};
