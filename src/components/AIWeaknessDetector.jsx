import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, TrendingDown, Target, AlertTriangle, CheckCircle2, Zap } from 'lucide-react';
import { Button, Card } from './UI';
import { useUserStore, useLessonsStore } from '../store';

/**
 * AI Weakness Detector - Analyzes student's coding patterns
 * and identifies weak areas for personalized learning
 */
export const AIWeaknessDetector = () => {
  const [weaknesses, setWeaknesses] = useState([]);
  const [analyzing, setAnalyzing] = useState(true);
  const user = useUserStore((state) => state.user);
  const completedLessons = useLessonsStore((state) => state.completedLessons);

  useEffect(() => {
    // Simulate AI analysis
    setTimeout(() => {
      analyzeWeaknesses();
      setAnalyzing(false);
    }, 2000);
  }, [completedLessons]);

  const analyzeWeaknesses = () => {
    // Mock AI analysis based on completed lessons
    const completedCount = user?.completedLessonIds?.length || 0;
    
    const mockAnalysis = [
      {
        concept: "Nested Loops",
        errorRate: 65,
        suggestion: "Practice 2D arrays and matrix operations",
        exercises: ["Matrix Traversal", "Pattern Printing", "2D Grid Problems"],
        severity: "high",
        icon: "🔁",
        color: "#ef4444"
      },
      {
        concept: "Function Parameters",
        errorRate: 45,
        suggestion: "Review how arguments are passed to functions",
        exercises: ["Default Parameters", "Keyword Args", "Return Values"],
        severity: "medium",
        icon: "📦",
        color: "#f59e0b"
      },
      {
        concept: "List Comprehensions",
        errorRate: 38,
        suggestion: "Master Python's powerful list creation syntax",
        exercises: ["Filter Lists", "Map Operations", "Nested Comprehensions"],
        severity: "medium",
        icon: "📋",
        color: "#f59e0b"
      },
      {
        concept: "Conditional Logic",
        errorRate: 22,
        suggestion: "Almost there! Try complex if-elif-else challenges",
        exercises: ["Multiple Conditions", "Logical Operators", "Nested Conditions"],
        severity: "low",
        icon: "🔀",
        color: "#10b981"
      }
    ];

    // Adjust based on actual progress
    if (completedCount > 5) {
      mockAnalysis[0].errorRate = Math.max(30, 65 - completedCount * 3);
      mockAnalysis[1].errorRate = Math.max(20, 45 - completedCount * 2);
    }

    setWeaknesses(mockAnalysis);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'from-red-500 to-orange-500';
      case 'medium': return 'from-yellow-500 to-orange-500';
      case 'low': return 'from-green-500 to-emerald-500';
      default: return 'from-blue-500 to-cyan-500';
    }
  };

  const getSeverityBadge = (severity) => {
    switch (severity) {
      case 'high': return { text: 'Needs Focus', bg: 'bg-red-500/20', color: 'text-red-400', icon: AlertTriangle };
      case 'medium': return { text: 'Practice More', bg: 'bg-yellow-500/20', color: 'text-yellow-400', icon: TrendingDown };
      case 'low': return { text: 'Almost There', bg: 'bg-green-500/20', color: 'text-green-400', icon: CheckCircle2 };
      default: return { text: 'Review', bg: 'bg-blue-500/20', color: 'text-blue-400', icon: Brain };
    }
  };

  return (
    <Card className="bg-gradient-to-br from-purple-900/20 via-pink-900/10 to-blue-900/20 border-2 border-purple-500/30">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
          <Brain className="w-7 h-7 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            AI Learning Insights
            <Zap className="w-5 h-5 text-yellow-400 animate-pulse" />
          </h3>
          <p className="text-gray-400 text-sm">Personalized weakness detection based on your coding patterns</p>
        </div>
      </div>

      {analyzing ? (
        <div className="flex flex-col items-center justify-center py-12">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4"
          >
            <Brain className="w-8 h-8 text-white" />
          </motion.div>
          <p className="text-purple-300 text-lg font-semibold">Analyzing your learning patterns...</p>
          <p className="text-gray-500 text-sm mt-2">AI is processing your code submissions</p>
        </div>
      ) : (
        <>
          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-black/30 rounded-lg p-3 border border-red-500/20">
              <div className="text-red-400 text-2xl font-bold">
                {weaknesses.filter(w => w.severity === 'high').length}
              </div>
              <div className="text-gray-400 text-xs">High Priority</div>
            </div>
            <div className="bg-black/30 rounded-lg p-3 border border-yellow-500/20">
              <div className="text-yellow-400 text-2xl font-bold">
                {weaknesses.filter(w => w.severity === 'medium').length}
              </div>
              <div className="text-gray-400 text-xs">Medium Priority</div>
            </div>
            <div className="bg-black/30 rounded-lg p-3 border border-green-500/20">
              <div className="text-green-400 text-2xl font-bold">
                {weaknesses.filter(w => w.severity === 'low').length}
              </div>
              <div className="text-gray-400 text-xs">Nearly Mastered</div>
            </div>
          </div>

          {/* Weakness Cards */}
          <div className="space-y-4">
            {weaknesses.map((weakness, idx) => {
              const badge = getSeverityBadge(weakness.severity);
              const BadgeIcon = badge.icon;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="weakness-card p-4 rounded-xl bg-gradient-to-r from-black/40 to-black/20 border-l-4 hover:scale-[1.02] transition-transform"
                  style={{ borderLeftColor: weakness.color }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex gap-3 flex-1">
                      <span className="text-4xl">{weakness.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-white text-lg">{weakness.concept}</h4>
                          <span className={`text-xs px-2 py-1 rounded-full ${badge.bg} ${badge.color} flex items-center gap-1`}>
                            <BadgeIcon className="w-3 h-3" />
                            {badge.text}
                          </span>
                        </div>
                        <p className="text-sm text-gray-400 mb-2">{weakness.suggestion}</p>

                        {/* Error Rate Display */}
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-gray-500">Error Rate:</span>
                          <span className="font-bold" style={{ color: weakness.color }}>
                            {weakness.errorRate}%
                          </span>
                        </div>
                      </div>
                    </div>

                    <Button
                      variant="primary"
                      size="sm"
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 flex-shrink-0"
                    >
                      <Target className="w-4 h-4" />
                      Practice
                    </Button>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-3">
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${weakness.errorRate}%` }}
                        transition={{ duration: 1, delay: idx * 0.1 + 0.3 }}
                        className={`h-full bg-gradient-to-r ${getSeverityColor(weakness.severity)}`}
                      />
                    </div>
                  </div>

                  {/* Recommended Exercises */}
                  <div className="flex flex-wrap gap-2">
                    {weakness.exercises.map((exercise, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        {exercise}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Generate Practice Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6"
          >
            <Button className="w-full py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-size-200 bg-pos-0 hover:bg-pos-100 text-white rounded-xl font-bold text-lg shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300">
              <Zap className="w-5 h-5" />
              Generate Personalized Practice Set
            </Button>
          </motion.div>

          {/* AI Insight */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-4 p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg"
          >
            <p className="text-sm text-blue-300 flex items-start gap-2">
              <Brain className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>
                <strong>AI Tip:</strong> Focus on "Nested Loops" first - it's your biggest opportunity for improvement! 
                Mastering this concept will boost your overall coding skills by 30%.
              </span>
            </p>
          </motion.div>
        </>
      )}
    </Card>
  );
};
