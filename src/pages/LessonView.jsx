import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Editor from '@monaco-editor/react';
import { Play, RotateCcw, Maximize2, BookOpen, Lightbulb, Code2, Sparkles, Minimize2, CheckCircle, Smartphone, QrCode } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PageContainer } from '../components/Layout';
import { Button, Card } from '../components/UI';
import { ARLessonScene } from '../components/3D';
import { ARModeSelector, ARControls } from '../components/ARModeSelector';
import { ConfettiCannon } from '../components/effects/ConfettiCannon';
import { AIExplainer, CodeCompilationVisualizer, MarkerBasedAR } from '../components';
import StoryModal from '../components/StoryModal';
import { useUserStore, useLessonsStore } from '../store';
import { codeAPI } from '../services/api';
import { parseCode, generateAnimationSequence } from '../utils/codeParser';
import { useLessonCompletion } from '../hooks/useLessonCompletion.jsx';
import { LevelUpModal, BadgeUnlockModal } from '../components/ProgressModals';
import { Toaster } from 'react-hot-toast';
import { getStoryForLesson } from '../data/storyMode';

/**
 * AR Lesson View - Interactive coding lesson with 3D visualization
 * Features: Code editor, AR scene, run button, AI explainer, compilation visualizer
 */
// Language configurations
const LANGUAGES = {
  python: {
    name: 'Python',
    id: 71,
    monacoLang: 'python',
    defaultCode: `# Python Example
for i in range(5):
    print(f"Iteration {i}")`,
  },
  javascript: {
    name: 'JavaScript',
    id: 63,
    monacoLang: 'javascript',
    defaultCode: `// JavaScript Example
for (let i = 0; i < 5; i++) {
    console.log(\`Iteration \${i}\`);
}`,
  },
  java: {
    name: 'Java',
    id: 62,
    monacoLang: 'java',
    defaultCode: `// Java Example
public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 5; i++) {
            System.out.println("Iteration " + i);
        }
    }
}`,
  },
  cpp: {
    name: 'C++',
    id: 54,
    monacoLang: 'cpp',
    defaultCode: `// C++ Example
#include <iostream>
using namespace std;

int main() {
    for (int i = 0; i < 5; i++) {
        cout << "Iteration " << i << endl;
    }
    return 0;
}`,
  },
  c: {
    name: 'C',
    id: 50,
    monacoLang: 'c',
    defaultCode: `// C Example
#include <stdio.h>

int main() {
    for (int i = 0; i < 5; i++) {
        printf("Iteration %d\\n", i);
    }
    return 0;
}`,
  },
};

export const LessonView = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { courseId, lesson } = location.state || {};
  
  const [language, setLanguage] = useState(lesson?.language || 'python');
  const [code, setCode] = useState(lesson?.content || LANGUAGES.python.defaultCode);
  
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState('');
  const [executionOutput, setExecutionOutput] = useState(''); // Actual stdout from execution
  const [executionStats, setExecutionStats] = useState(null);
  const [hasError, setHasError] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showCodeInAR, setShowCodeInAR] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [showARModeSelector, setShowARModeSelector] = useState(false);
  const [arMode, setArMode] = useState(null);
  const [showStoryModal, setShowStoryModal] = useState(false);
  const [storyData, setStoryData] = useState(null);
  const [showMarkerAR, setShowMarkerAR] = useState(false);
  const arContainerRef = useRef(null);
  
  const user = useUserStore((state) => state.user);
  const addXP = useUserStore((state) => state.addXP);
  
  // Lesson completion hook
  const {
    handleLessonComplete,
    showLevelUpModal,
    showBadgeModal,
    newBadge,
    oldLevel,
    newLevel,
    closeLevelUpModal,
    closeBadgeModal,
  } = useLessonCompletion();

  // Parse code to extract elements for animation
  const codeElements = useMemo(() => {
    const parsed = parseCode(code, language);
    console.log('Parsed code elements:', parsed);
    console.log('Code:', code);
    console.log('Language:', language);
    return parsed;
  }, [code, language]);

  // Generate animation sequence from code elements
  const animationSequence = useMemo(() => {
    return generateAnimationSequence(codeElements);
  }, [codeElements]);

  // Fullscreen handler
  const toggleFullscreen = () => {
    if (!arContainerRef.current) {
      console.error('AR container ref is null');
      return;
    }
    
    if (!document.fullscreenElement) {
      arContainerRef.current.requestFullscreen()
        .then(() => {
          setIsFullscreen(true);
        })
        .catch(err => {
          console.error('Fullscreen error:', err);
          // Try alternative fullscreen methods for compatibility
          if (arContainerRef.current.webkitRequestFullscreen) {
            arContainerRef.current.webkitRequestFullscreen();
          } else if (arContainerRef.current.msRequestFullscreen) {
            arContainerRef.current.msRequestFullscreen();
          }
        });
    } else {
      document.exitFullscreen()
        .then(() => {
          setIsFullscreen(false);
        })
        .catch(err => {
          console.error('Exit fullscreen error:', err);
        });
    }
  };

  // Check for story mode on lesson load
  useEffect(() => {
    if (lesson?.id) {
      const story = getStoryForLesson(lesson.id);
      if (story) {
        setStoryData(story);
        setShowStoryModal(true);
      }
    }
  }, [lesson?.id]);

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    const handleKeyPress = (e) => {
      // Press 'F' key to toggle fullscreen (when not typing in editor)
      if (e.key === 'f' && !e.target.closest('.monaco-editor')) {
        e.preventDefault();
        if (!arContainerRef.current) return;
        
        if (!document.fullscreenElement) {
          arContainerRef.current.requestFullscreen().catch(err => {
            console.error('Fullscreen error:', err);
          });
        } else {
          document.exitFullscreen().catch(err => {
            console.error('Exit fullscreen error:', err);
          });
        }
      }
      // Press 'Escape' to exit fullscreen
      if (e.key === 'Escape' && document.fullscreenElement) {
        document.exitFullscreen();
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('keydown', handleKeyPress);
    
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  const handleRun = async () => {
    setIsRunning(true);
    setOutput('Running...\n');
    setHasError(false);
    setExecutionStats(null);
    
    try {
      // Execute code via Judge0 API with selected language
      console.log('Executing code:', code, 'Language:', language);
      console.log('Code elements:', codeElements);
      console.log('Animation sequence:', animationSequence);
      const result = await codeAPI.execute(code, language, '');
      
      console.log('Execution result:', result);
      
      // Mark that code has been run successfully
      setHasRun(true);
      
      if (result.success) {
        // Access the data object from the response
        const data = result.data || result;
        
        // Check for output and errors
        let outputText = '';
        let hasExecutionError = false;
        
        // First, check for errors
        if (data.stderr && data.stderr.trim()) {
          outputText += `⚠️ Warnings:\n${data.stderr}\n\n`;
          hasExecutionError = true;
        }
        
        if (data.compile_output && data.compile_output.trim()) {
          outputText += `❌ Compilation Error:\n${data.compile_output}\n\n`;
          hasExecutionError = true;
        }
        
        if (data.message && data.message.trim() && data.status !== 'Accepted') {
          outputText += `❌ Runtime Error:\n${data.message}\n\n`;
          hasExecutionError = true;
        }
        
        // Then add stdout (normal output)
        if (data.stdout && data.stdout.trim()) {
          outputText = data.stdout + (outputText ? '\n\n' + outputText : '');
          // Store actual execution output for AR display
          const stdoutValue = data.stdout.trim();
          console.log('Setting executionOutput to:', stdoutValue);
          setExecutionOutput(stdoutValue);
        } else {
          console.log('No stdout, clearing executionOutput');
          setExecutionOutput('');
        }
        
        // Add success message only if no errors
        if (!hasExecutionError) {
          if (data.stdout && data.stdout.trim()) {
            outputText += '\n✓ Code executed successfully!';
          } else {
            outputText = '✓ Code executed successfully!\n(Program completed with no output)';
          }
        }
        
        // If completely empty, show default message
        if (!outputText.trim()) {
          outputText = '✓ Code executed successfully!\n(No output produced)';
        }
        
        setOutput(outputText);
        setHasError(hasExecutionError);
        
        // Set execution stats
        if (data.time || data.memory) {
          setExecutionStats({
            time: data.time || 'N/A',
            memory: data.memory || 'N/A',
          });
        }
        
        // Award XP only if no errors
        if (!hasExecutionError) {
          addXP(50);
          
          // Trigger celebration after a delay
          setTimeout(() => {
            setShowCelebration(true);
            
            // Hide celebration after 3 seconds
            setTimeout(() => {
              setShowCelebration(false);
            }, 3000);
          }, 500);
        }
      } else {
        // Handle API error
        setOutput(`❌ Execution failed:\n${result.message || 'Unknown error'}`);
        setHasError(true);
      }
    } catch (error) {
      console.error('Code execution error:', error);
      setOutput(`❌ Error:\n${error.message}\n\nPlease check:\n1. Backend server is running on http://localhost:5000\n2. Judge0 API key is configured\n3. Code syntax is correct`);
      setHasError(true);
    } finally {
      setIsRunning(false);
    }
  };

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    setCode(LANGUAGES[newLanguage].defaultCode);
    setOutput('');
    setExecutionStats(null);
    setHasError(false);
    setShowCelebration(false);
  };

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Understanding Coding🔄</h1>
              <p className="text-gray-400">Learn how code work with 3D visualization</p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" icon={BookOpen}>
                Notes
              </Button>
            </div>
          </div>

          {/* Lesson Info */}
          <div className="flex gap-4 text-sm">
            <span className="glass px-4 py-2 rounded-lg">⏱️ 15 min</span>
            <span className="glass px-4 py-2 rounded-lg">🎯 Beginner</span>
            <span className="glass px-4 py-2 rounded-lg">⭐ +200 XP</span>
          </div>
        </motion.div>

        {/* Main Content - Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Left: AR Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card 
              ref={arContainerRef}
              className={`p-0 overflow-hidden relative transition-all duration-300 ${
                isFullscreen 
                  ? 'fixed inset-0 z-50 h-screen w-screen rounded-none' 
                  : 'h-[500px] lg:h-[600px]'
              }`}
            >
              {/* Header with gradient */}
              <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-slate-900 via-slate-900/95 to-transparent p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold flex items-center gap-2">
                    🥽 AR Visualization
                  </h2>
                  <div className="flex gap-2">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      icon={Smartphone}
                      onClick={() => setShowARModeSelector(true)}
                      className="text-blue-400 hover:text-blue-300 border border-blue-500/30"
                    >
                      AR/VR Mode
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      icon={QrCode}
                      onClick={() => setShowMarkerAR(true)}
                      className="text-purple-400 hover:text-purple-300 border border-purple-500/30"
                    >
                      Marker AR
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      icon={Code2}
                      onClick={() => setShowCodeInAR(!showCodeInAR)}
                      className={showCodeInAR ? 'text-primary' : ''}
                    >
                      {showCodeInAR ? 'Hide' : 'Show'} Code
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      icon={isFullscreen ? Minimize2 : Maximize2}
                      onClick={toggleFullscreen}
                    >
                      {isFullscreen ? 'Exit' : 'Fullscreen'}
                    </Button>
                  </div>
                </div>
              </div>

              {/* 3D Scene */}
              <div className="h-full w-full">
                <ARLessonScene 
                  isRunning={isRunning} 
                  lessonType="loops" 
                  codeElements={codeElements}
                  animationSequence={animationSequence}
                  isFullscreen={isFullscreen}
                  executionOutput={executionOutput}
                />
              </div>

              {/* Code Overlay - Floating on AR scene */}
              <AnimatePresence>
                {showCodeInAR && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.9 }}
                    className="absolute bottom-4 left-4 right-4 z-10"
                  >
                    <div className="glass-dark backdrop-blur-xl rounded-2xl border-2 border-primary/30 p-4 shadow-2xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Code2 className="w-4 h-4 text-primary" />
                        <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                          Current Code
                        </span>
                        {isRunning && (
                          <motion.div
                            animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="ml-auto flex items-center gap-1 text-green-400 text-xs"
                          >
                            <Sparkles className="w-3 h-3" />
                            Executing
                          </motion.div>
                        )}
                      </div>
                      <pre className="text-xs sm:text-sm font-mono text-gray-200 overflow-auto custom-scrollbar max-h-32">
                        {code}
                      </pre>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* AR Controls Info - Bottom */}
              <div className="absolute bottom-4 left-4 right-4 z-10 text-center">
                {!showCodeInAR && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="glass-dark backdrop-blur-md rounded-lg px-3 py-2 text-xs text-gray-300 inline-block"
                  >
                    🖱️ Click and drag to rotate • Scroll to zoom
                  </motion.div>
                )}
              </div>
            </Card>
          </motion.div>

          {/* Right: Code Editor + Output Console */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-4"
          >
            {/* Code Editor Card */}
            <Card className="p-4 flex-1 flex flex-col h-[350px] lg:h-[400px]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">📝 Code Editor</h2>
                <div className="flex gap-2">
                  {/* Language Selector */}
                  <select
                    value={language}
                    onChange={(e) => handleLanguageChange(e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 hover:border-primary/50 transition-colors cursor-pointer"
                  >
                    {Object.entries(LANGUAGES).map(([key, lang]) => (
                      <option key={key} value={key}>
                        {lang.name}
                      </option>
                    ))}
                  </select>
                  
                  <Button
                    size="sm"
                    onClick={handleRun}
                    disabled={isRunning}
                    icon={Play}
                    className={isRunning ? 'animate-pulse' : ''}
                  >
                    {isRunning ? 'Running...' : 'Run Code'}
                  </Button>
                </div>
              </div>

              {/* Monaco Editor */}
              <div className="flex-1 rounded-xl overflow-hidden border border-white/10">
                <Editor
                  height="100%"
                  language={LANGUAGES[language].monacoLang}
                  value={code}
                  onChange={(value) => setCode(value || '')}
                  theme="vs-dark"
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: 'on',
                    roundedSelection: true,
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    padding: { top: 16 },
                  }}
                />
              </div>
            </Card>

            {/* Output Console Card */}
            <Card className="p-4 h-[140px] lg:h-[180px] flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  💻 Output Console
                  {isRunning && (
                    <motion.span
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="text-xs text-green-400 font-normal"
                    >
                      ● Running
                    </motion.span>
                  )}
                  {hasError && !isRunning && (
                    <span className="text-xs text-red-400 font-normal">
                      ● Error
                    </span>
                  )}
                  {!hasError && !isRunning && output && (
                    <span className="text-xs text-green-400 font-normal">
                      ● Success
                    </span>
                  )}
                </h3>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  {executionStats && (
                    <>
                      <span>⏱️ {executionStats.time}s</span>
                      <span>💾 {executionStats.memory} KB</span>
                    </>
                  )}
                  {output && (
                    <span>{output.split('\n').length} lines</span>
                  )}
                </div>
              </div>
              <div className="flex-1 bg-black/50 rounded-lg p-4 font-mono text-sm custom-scrollbar overflow-auto border border-white/5">
                {output ? (
                  <pre className={`whitespace-pre-wrap ${hasError ? 'text-red-400' : 'text-green-400'}`}>
                    {output}
                  </pre>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    <div className="text-center">
                      <div className="text-2xl mb-2">▶️</div>
                      <p className="text-sm">Click "Run Code" to see output...</p>
                      <p className="text-xs mt-1 text-gray-600">Supports Python, JavaScript, Java, C++, and more</p>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* AI-Powered Features Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* AI Code Explainer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <AIExplainer code={code} language={language} />
          </motion.div>

          {/* Code Compilation Visualizer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <CodeCompilationVisualizer 
              code={code} 
              isRunning={isRunning} 
              language={language}
              executionComplete={!isRunning && output !== ''}
            />
          </motion.div>
        </div>

        {/* Lesson Details & Completion */}
        {lesson && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6"
          >
            <Card className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{lesson.title}</h3>
                  <p className="text-gray-400 mb-4">{lesson.instructions}</p>
                  
                  {lesson.objectives && (
                    <div className="mb-4">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <BookOpen size={16} />
                        Objectives:
                      </h4>
                      <ul className="space-y-1">
                        {lesson.objectives.map((obj, idx) => (
                          <li key={idx} className="text-sm text-gray-300 flex items-center gap-2">
                            <span className="text-green-400">✓</span>
                            {obj}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2 ml-6">
                  <div className="text-right mb-2">
                    <div className="text-2xl font-bold text-yellow-400">+{lesson.xp} XP</div>
                    <div className="text-xs text-gray-400">Reward</div>
                  </div>
                  
                  {!user.completedLessonIds?.includes(lesson.id) ? (
                    <>
                      <Button
                        variant="primary"
                        size="lg"
                        onClick={() => {
                          if (courseId && lesson) {
                            handleLessonComplete(courseId, lesson.id, lesson.title, lesson.xp);
                          }
                        }}
                        disabled={!hasRun}
                        icon={CheckCircle}
                        className={hasRun ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700' : ''}
                      >
                        {hasRun ? 'Complete Lesson' : 'Run Code First'}
                      </Button>
                    </>
                  ) : (
                    <div className="px-4 py-3 bg-green-900/20 border-2 border-green-500/50 rounded-lg text-center">
                      <CheckCircle className="text-green-400 mx-auto mb-1" size={24} />
                      <div className="text-green-400 font-semibold">Completed!</div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Lesson Navigation */}
        {courseId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex justify-between mt-6"
          >
            <Button variant="secondary" onClick={() => navigate(`/courses/${courseId}`)}>
              ← Back to Course
            </Button>
            <Button onClick={() => navigate('/dashboard')}>
              Dashboard →
            </Button>
          </motion.div>
        )}

        {/* Additional Resources */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <h3 className="text-2xl font-bold mb-4">📚 Additional Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card hover className="cursor-pointer">
              <div className="text-3xl mb-2">📖</div>
              <h4 className="font-semibold mb-1">Loop Documentation</h4>
              <p className="text-sm text-gray-400">Read detailed loop syntax guide</p>
            </Card>
            <Card hover className="cursor-pointer">
              <div className="text-3xl mb-2">🎮</div>
              <h4 className="font-semibold mb-1">Practice Challenges</h4>
              <p className="text-sm text-gray-400">5 exercises to master loops</p>
            </Card>
            <Card hover className="cursor-pointer">
              <div className="text-3xl mb-2">🎥</div>
              <h4 className="font-semibold mb-1">Video Tutorial</h4>
              <p className="text-sm text-gray-400">Watch a 5-min explanation</p>
            </Card>
          </div>
        </motion.div>
      </div>

      {/* Progress Modals */}
      <LevelUpModal
        isOpen={showLevelUpModal}
        onClose={closeLevelUpModal}
        oldLevel={oldLevel}
        newLevel={newLevel}
      />
      
      <BadgeUnlockModal
        isOpen={showBadgeModal}
        onClose={closeBadgeModal}
        badge={newBadge}
      />

      {/* AR/MR Mode Selector */}
      {showARModeSelector && (
        <ARModeSelector
          onSelectMode={(mode) => {
            setArMode(mode);
            setShowARModeSelector(false);
          }}
          codeElements={codeElements}
          executionOutput={executionOutput}
        />
      )}

      {/* Story Mode Modal */}
      <StoryModal
        isOpen={showStoryModal}
        onClose={() => setShowStoryModal(false)}
        storyData={storyData}
      />

      {/* Marker-Based AR */}
      {showMarkerAR && (
        <MarkerBasedAR
          code={code}
          language={language}
          onClose={() => setShowMarkerAR(false)}
        />
      )}

      {/* Toast Notifications */}
      <Toaster position="top-right" />
    </PageContainer>
  );
};
