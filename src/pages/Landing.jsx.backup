import { motion } from 'framer-motion';
import { Sparkles, Target, Gamepad2, Brain } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../components/UI';
import { Hero3DScene } from '../components/3D';
import { ParticlesBackground } from '../components/Layout';

/**
 * Landing Page - Hero Section with 3D Robot
 * Features: Parallax effects, animated badges, 3D scene
 */
export const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Gamepad2,
      title: 'Gamified Challenges',
      description: 'Level up as you learn',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Sparkles,
      title: 'AR Lessons',
      description: 'Visualize code in 3D',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Brain,
      title: 'AI Personal Coach',
      description: 'Get instant help anytime',
      color: 'from-orange-500 to-yellow-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <ParticlesBackground />

      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="text-center"
        >
          {/* Main Heading */}
          <motion.div variants={itemVariants} className="mb-8">
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{
                background: 'linear-gradient(90deg, #6366f1, #ec4899, #00f3ff, #6366f1)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Learn to Code
              <br />
              Through AR/VR Adventures
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Experience the future of coding education with immersive AR/VR lessons,
              gamified challenges, and AI-powered mentorship.
            </motion.p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              onClick={() => navigate('/dashboard')}
              className="text-lg"
              icon={Target}
            >
              Start Learning
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/lessons/demo')}
              className="text-lg"
            >
              Try AR Demo
            </Button>
          </motion.div>

          {/* 3D Robot Scene */}
          <motion.div variants={itemVariants} className="mb-16">
            <Hero3DScene />
          </motion.div>

          {/* Feature Badges */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.05 }}
                className="relative"
              >
                <Card glow hover className="text-center p-8">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 rounded-2xl opacity-20"
                    style={{
                      background: `linear-gradient(135deg, transparent, ${feature.color})`,
                    }}
                  />
                  <div className="relative z-10">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.color} mb-4`}>
                      <feature.icon size={32} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats Section */}
          <motion.div
            variants={itemVariants}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {[
              { value: '10K+', label: 'Students' },
              { value: '500+', label: 'Lessons' },
              { value: '50+', label: 'AR Modules' },
              { value: '98%', label: 'Success Rate' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.1 }}
                className="glass rounded-2xl p-6 text-center"
              >
                <motion.h4
                  className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                >
                  {stat.value}
                </motion.h4>
                <p className="text-gray-400 mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Testimonials */}
          <motion.div variants={itemVariants} className="mt-20">
            <h2 className="text-3xl font-bold mb-8">What Students Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                {
                  name: 'Alex',
                  avatar: '😎',
                  text: 'AR lessons made coding so much easier to understand!',
                  rating: 5,
                },
                {
                  name: 'Sarah',
                  avatar: '🌟',
                  text: 'The gamification keeps me motivated every day.',
                  rating: 5,
                },
                {
                  name: 'Mike',
                  avatar: '🚀',
                  text: 'Best coding platform for visual learners!',
                  rating: 5,
                },
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                >
                  <Card className="text-left">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-3xl">{testimonial.avatar}</div>
                      <div>
                        <h4 className="font-semibold">{testimonial.name}</h4>
                        <div className="flex gap-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <span key={i}>⭐</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-300 italic">"{testimonial.text}"</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
