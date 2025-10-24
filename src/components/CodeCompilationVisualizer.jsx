import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Cpu, Zap, CheckCircle, ArrowRight, Binary, MemoryStick } from 'lucide-react';
import { Card } from './UI';

/**
 * Code Compilation Visualizer
 * Shows how code gets compiled and executed step-by-step
 * Completes only when actual code execution finishes
 */
export const CodeCompilationVisualizer = ({ code, isRunning, language = 'python', executionComplete = false }) => {
  const [currentStep, setCurrentStep] = useState(-1);
  const [memory, setMemory] = useState([]);
  const [isComplete, setIsComplete] = useState(false);

  const compilationSteps = [
    { 
      title: "Lexical Analysis", 
      icon: Code2, 
      description: "Breaking code into tokens", 
      color: "#3b82f6"
    },
    { 
      title: "Syntax Parsing", 
      icon: Binary, 
      description: "Building AST structure", 
      color: "#8b5cf6"
    },
    { 
      title: "Semantic Analysis", 
      icon: Zap, 
      description: "Type checking & validation", 
      color: "#ec4899"
    },
    { 
      title: "Code Optimization", 
      icon: Cpu, 
      description: "Performance improvements", 
      color: "#f59e0b"
    },
    { 
      title: "Bytecode Generation", 
      icon: MemoryStick, 
      description: `Creating ${language === 'python' ? 'Python' : 'executable'} bytecode`, 
      color: "#10b981"
    }
  ];

  useEffect(() => {
    if (isRunning) {
      // Start immediately when code starts running
      if (currentStep === -1) {
        setCurrentStep(0);
        setIsComplete(false);
        setMemory([]);
      } else if (currentStep < compilationSteps.length - 1) {
        // Fast progression through compilation steps (200ms each)
        const timer = setTimeout(() => {
          setCurrentStep(prev => prev + 1);
          
          // Simulate memory allocation
          setMemory(prev => [...prev, {
            address: `0x${(Math.random() * 0xFFFFFF << 0).toString(16).toUpperCase().padStart(6, '0')}`,
            value: `${['var', 'func', 'obj', 'arr', 'int'][Math.floor(Math.random() * 5)]}_${currentStep}`,
            size: Math.floor(Math.random() * 64) + 8,
            type: ['int', 'str', 'list', 'dict', 'obj'][Math.floor(Math.random() * 5)]
          }]);
        }, 200); // 200ms per step

        return () => clearTimeout(timer);
      }
    }

    // IMPORTANT: Only mark as complete when execution is done
    if (!isRunning && executionComplete && currentStep >= compilationSteps.length - 1) {
      if (!isComplete) {
        setIsComplete(true);
        
        // Reset after showing complete state
        const resetTimer = setTimeout(() => {
          setCurrentStep(-1);
          setMemory([]);
          setIsComplete(false);
        }, 3000); // Keep visible for 3 seconds
        
        return () => clearTimeout(resetTimer);
      }
    }
  }, [isRunning, currentStep, executionComplete, isComplete]);

  return (
    <Card className="bg-gradient-to-br from-blue-900/30 via-purple-900/20 to-pink-900/30 border-2 border-blue-500/40 overflow-hidden">
      <div className="flex items-center gap-3 mb-6">
        <motion.div
          animate={{ rotate: isRunning && !isComplete ? 360 : 0 }}
          transition={{ duration: 1, repeat: isRunning && !isComplete ? Infinity : 0, ease: "linear" }}
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30"
        >
          <Cpu className="w-7 h-7 text-white" />
        </motion.div>
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Code Compilation Process
            {!isRunning && currentStep === -1 && (
              <span className="text-xs px-2 py-1 bg-gray-500/20 text-gray-400 rounded-full">
                Ready
              </span>
            )}
            {isRunning && !isComplete && (
              <motion.span 
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="text-xs px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full animate-pulse"
              >
                Compiling...
              </motion.span>
            )}
            {isComplete && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-xs px-2 py-1 bg-green-500/20 text-green-300 rounded-full flex items-center gap-1"
              >
                <CheckCircle className="w-3 h-3" />
                Complete
              </motion.span>
            )}
          </h3>
          <p className="text-gray-400 text-sm">
            {!isRunning && currentStep === -1 
              ? "Click 'Run Code' to see compilation steps" 
              : "Watch how your code gets compiled and executed"
            }
          </p>
        </div>
      </div>

      {/* Compilation Steps */}
      <div className="space-y-3 mb-6">
        {compilationSteps.map((step, idx) => {
          const StepIcon = step.icon;
          const isActive = currentStep === idx;
          const isCompleted = currentStep > idx;
          const isPending = currentStep < idx;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              animate={{ 
                opacity: isPending ? 0.4 : 1,
                x: 0,
                scale: isActive ? 1.03 : 1
              }}
              transition={{ delay: idx * 0.1 }}
              className="relative"
            >
              <div
                className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
                  isActive ? 'bg-white/10 shadow-lg' : isCompleted ? 'bg-white/5' : 'bg-transparent'
                }`}
                style={{
                  borderLeft: isCompleted || isActive ? `4px solid ${step.color}` : '4px solid transparent'
                }}
              >
                {/* Step Icon */}
                <div 
                  className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    isCompleted ? 'bg-white/10' : isActive ? 'bg-white/15' : 'bg-gray-800/50'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {isCompleted ? (
                      <motion.div
                        key="check"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0 }}
                      >
                        <CheckCircle className="w-7 h-7 text-green-400" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="icon"
                        animate={isActive ? { 
                          scale: [1, 1.2, 1],
                          rotate: [0, 5, -5, 0]
                        } : {}}
                        transition={{ duration: 0.5, repeat: isActive ? Infinity : 0 }}
                      >
                        <StepIcon 
                          className="w-7 h-7" 
                          style={{ color: isActive ? step.color : '#6b7280' }} 
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Step Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-white">{step.title}</h4>
                    {isActive && (
                      <motion.div
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="flex gap-1"
                      >
                        <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                        <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                        <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
                      </motion.div>
                    )}
                  </div>
                  <p className="text-sm text-gray-400">{step.description}</p>
                </div>

                {/* Arrow indicator */}
                {isActive && (
                  <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <ArrowRight className="w-6 h-6" style={{ color: step.color }} />
                  </motion.div>
                )}
              </div>

              {/* Progress Line */}
              {idx < compilationSteps.length - 1 && (
                <div className="ml-9 h-6 w-0.5 bg-gradient-to-b from-gray-600 to-transparent"></div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Memory Allocation Visualization */}
      {memory.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-black/40 rounded-xl border border-purple-500/20"
        >
          <h4 className="text-sm font-semibold text-purple-400 mb-3 flex items-center gap-2">
            <MemoryStick className="w-4 h-4" />
            Memory Allocation
            <span className="text-xs text-gray-500">({memory.length} blocks allocated)</span>
          </h4>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 max-h-40 overflow-y-auto custom-scrollbar">
            {memory.map((mem, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="p-2 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg border border-purple-500/30 hover:border-purple-400/50 transition-colors"
              >
                <div className="text-xs text-purple-300 font-mono truncate" title={mem.address}>
                  {mem.address}
                </div>
                <div className="text-xs text-white font-semibold truncate" title={mem.value}>
                  {mem.value}
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">{mem.size}B</span>
                  <span className="text-pink-400">{mem.type}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Completion Message */}
      <AnimatePresence>
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="mt-4 p-4 bg-gradient-to-r from-green-900/30 to-emerald-900/30 border-2 border-green-500/40 rounded-xl text-center"
          >
            <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-2" />
            <h4 className="text-green-300 font-bold text-lg mb-1">Compilation Successful!</h4>
            <p className="text-gray-400 text-sm">Code is ready for execution</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
};
