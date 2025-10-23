import { useEffect, useRef } from 'react';

/**
 * Confetti Cannon Component
 * Physics-based confetti particles for celebrations
 * Features: Custom colors, burst patterns, gravity simulation
 * Note: This is a lightweight pure-JS implementation without external dependencies
 */
export const ConfettiCannon = ({ isActive, onComplete, duration = 3000, particleCount = 150 }) => {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const animationRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Particle colors
    const colors = [
      '#6366f1', // primary
      '#ec4899', // secondary
      '#00f3ff', // neon blue
      '#b537f2', // neon purple
      '#ff006e', // neon pink
      '#ff9e00', // neon orange
      '#fbbf24', // yellow
      '#10b981', // green
    ];

    // Create particles
    particles.current = Array.from({ length: particleCount }, () => ({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 20,
      vy: (Math.random() - 0.5) * 20 - 10,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: Math.random() > 0.5 ? 'square' : 'circle',
      alpha: 1,
      gravity: 0.5,
      drag: 0.99,
    }));

    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      
      if (elapsed > duration) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.current = [];
        if (onComplete) onComplete();
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.current.forEach((particle) => {
        // Update physics
        particle.vy += particle.gravity;
        particle.vx *= particle.drag;
        particle.vy *= particle.drag;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.rotation += particle.rotationSpeed;

        // Fade out in last 500ms
        if (elapsed > duration - 500) {
          particle.alpha = 1 - (elapsed - (duration - 500)) / 500;
        }

        // Draw particle
        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate((particle.rotation * Math.PI) / 180);
        ctx.globalAlpha = particle.alpha;
        ctx.fillStyle = particle.color;

        if (particle.shape === 'square') {
          ctx.fillRect(
            -particle.size / 2,
            -particle.size / 2,
            particle.size,
            particle.size
          );
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, particle.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isActive, duration, particleCount, onComplete]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[200]"
      style={{ width: '100vw', height: '100vh' }}
    />
  );
};

/**
 * Confetti Burst - Trigger from specific position
 */
export const ConfettiBurst = ({ x, y, isActive }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#6366f1', '#ec4899', '#00f3ff', '#fbbf24'];
    const particles = Array.from({ length: 50 }, () => ({
      x: x || canvas.width / 2,
      y: y || canvas.height / 2,
      vx: (Math.random() - 0.5) * 15,
      vy: (Math.random() - 0.5) * 15 - 5,
      size: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      life: 60,
    }));

    let frame = 0;
    const animate = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, index) => {
        p.vy += 0.3; // gravity
        p.x += p.vx;
        p.y += p.vy;
        p.life--;
        p.alpha = p.life / 60;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);

        if (p.life <= 0) {
          particles.splice(index, 1);
        }
      });

      if (particles.length > 0 && frame < 120) {
        requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    animate();
  }, [isActive, x, y]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[200]"
    />
  );
};

/**
 * useConfetti Hook - Easy to use confetti trigger
 */
export const useConfetti = () => {
  const [isActive, setIsActive] = useState(false);

  const trigger = () => {
    setIsActive(true);
  };

  const stop = () => {
    setIsActive(false);
  };

  return {
    isActive,
    trigger,
    stop,
    ConfettiComponent: () => (
      <ConfettiCannon
        isActive={isActive}
        onComplete={stop}
      />
    ),
  };
};
