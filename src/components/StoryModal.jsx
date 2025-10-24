import { motion, AnimatePresence } from 'framer-motion';
import { X, Scroll, Sparkles } from 'lucide-react';

/**
 * StoryModal - Displays narrative context before lessons
 * Transforms coding lessons into an epic adventure
 */
export default function StoryModal({ isOpen, onClose, storyData }) {
  if (!storyData) return null;

  const { courseStory, lessonStory } = storyData;

  const themeColors = {
    'cyber-spy': 'from-blue-600 to-cyan-600',
    'fantasy-magic': 'from-purple-600 to-pink-600',
    'engineering-tech': 'from-gray-600 to-slate-600',
    'corporate-tech': 'from-orange-600 to-red-600',
    'creative-design': 'from-green-600 to-teal-600'
  };

  const themeGradient = themeColors[courseStory.theme] || 'from-purple-600 to-pink-600';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className={`bg-gradient-to-br ${themeGradient} p-8 rounded-2xl max-w-2xl w-full shadow-2xl border-4 border-white/20 relative overflow-hidden`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-10 left-10 text-6xl">✨</div>
              <div className="absolute bottom-10 right-10 text-6xl">⭐</div>
              <div className="absolute top-1/2 left-1/4 text-4xl">💫</div>
              <div className="absolute bottom-1/4 left-3/4 text-4xl">🌟</div>
            </div>

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/80 hover:text-white hover:scale-110 transition-all z-10"
            >
              <X size={28} />
            </button>

            {/* Content */}
            <div className="relative z-10">
              {/* Course title */}
              <div className="text-center mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="text-6xl mb-3"
                >
                  <Scroll className="inline-block" size={48} />
                </motion.div>
                <h3 className="text-2xl font-bold text-white/90 mb-1">{courseStory.title}</h3>
                <p className="text-white/70 text-sm flex items-center justify-center gap-2">
                  <span>{courseStory.character}</span>
                  <Sparkles size={16} />
                </p>
              </div>

              {/* Chapter info */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-black/30 rounded-xl p-4 mb-6 border-2 border-white/20"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="text-white/90 font-bold text-lg">
                    Chapter {lessonStory.chapter}: {lessonStory.title}
                  </div>
                  <div className="text-2xl">{lessonStory.reward.split(' ')[0]}</div>
                </div>
                <p className="text-white/80 text-sm italic mb-3">
                  "{lessonStory.story}"
                </p>
                <div className="bg-yellow-400/20 border-2 border-yellow-400/40 rounded-lg p-3">
                  <div className="text-yellow-200 font-semibold text-xs mb-1">📋 MISSION BRIEF:</div>
                  <div className="text-white font-medium">{lessonStory.missionBrief}</div>
                </div>
              </motion.div>

              {/* Reward info */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border-2 border-white/30"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white/70 text-xs uppercase tracking-wider mb-1">Mission Reward</div>
                    <div className="text-white font-bold text-lg">{lessonStory.reward}</div>
                  </div>
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 10, 0], scale: [1, 1.1, 1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    className="text-4xl"
                  >
                    🎁
                  </motion.div>
                </div>
              </motion.div>

              {/* Start button */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="w-full mt-6 bg-white text-gray-900 font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-lg"
              >
                <span>Begin Mission</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
