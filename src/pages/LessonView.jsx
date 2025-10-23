import { useState } from 'react';
import { motion } from 'framer-motion';
import Editor from '@monaco-editor/react';
import { Play, RotateCcw, Maximize2, BookOpen, Lightbulb } from 'lucide-react';
import { PageContainer } from '../components/Layout';
import { Button, Card } from '../components/UI';
import { ARLessonScene } from '../components/3D';
import { useUserStore } from '../store';

/**
 * AR Lesson View - Interactive coding lesson with 3D visualization
 * Features: Code editor, AR scene, run button, hints
 */
export const LessonView = () => {
  const [code, setCode] = useState(`# Python Loop Example
for i in range(5):
    print(f"Iteration {i}")
    # Watch the cubes animate!`);
  
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const addXP = useUserStore((state) => state.addXP);

  const handleRun = () => {
    setIsRunning(true);
    setOutput('Running...\nIteration 0\nIteration 1\nIteration 2\nIteration 3\nIteration 4\n✓ Code executed successfully!');
    
    // Award XP
    addXP(50);
    
    // Stop after 5 seconds
    setTimeout(() => {
      setIsRunning(false);
    }, 5000);
  };

  const handleReset = () => {
    setCode(`# Python Loop Example
for i in range(5):
    print(f"Iteration {i}")
    # Watch the cubes animate!`);
    setIsRunning(false);
    setOutput('');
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
              <h1 className="text-4xl font-bold mb-2">Understanding Loops 🔄</h1>
              <p className="text-gray-400">Learn how loops work with 3D visualization</p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" icon={BookOpen}>
                Notes
              </Button>
              <Button variant="ghost" icon={Lightbulb} onClick={() => setShowHint(!showHint)}>
                Hint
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

        {/* Hint Card */}
        {showHint && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6"
          >
            <Card className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border-2 border-yellow-500/30">
              <div className="flex items-start gap-3">
                <Lightbulb className="text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-yellow-400 mb-2">💡 Hint</h3>
                  <p className="text-gray-300">
                    A <code className="bg-black/30 px-2 py-1 rounded">for</code> loop repeats code a specific number of times.
                    Watch how each cube represents one iteration of the loop!
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Main Content - Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Left: AR Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-4 h-[500px] lg:h-[600px]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  🥽 AR Visualization
                </h2>
                <Button variant="ghost" size="sm" icon={Maximize2}>
                  Fullscreen
                </Button>
              </div>
              <ARLessonScene isRunning={isRunning} lessonType="loops" />
              
              {/* AR Controls Info */}
              <div className="mt-4 text-sm text-gray-400">
                <p>🖱️ Click and drag to rotate • Scroll to zoom • Right-click to pan</p>
              </div>
            </Card>
          </motion.div>

          {/* Right: Code Editor */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-4 h-[500px] lg:h-[600px] flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">📝 Code Editor</h2>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={handleRun}
                    disabled={isRunning}
                    icon={Play}
                  >
                    {isRunning ? 'Running...' : 'Run Code'}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={handleReset} icon={RotateCcw}>
                    Reset
                  </Button>
                </div>
              </div>

              {/* Monaco Editor */}
              <div className="flex-1 rounded-xl overflow-hidden border border-white/10">
                <Editor
                  height="100%"
                  defaultLanguage="python"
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
          </motion.div>
        </div>

        {/* Output Console */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              💻 Output Console
            </h3>
            <div className="bg-black/50 rounded-lg p-4 font-mono text-sm min-h-[120px] custom-scrollbar overflow-auto">
              {output ? (
                <pre className="text-green-400">{output}</pre>
              ) : (
                <p className="text-gray-500">Click "Run Code" to see output...</p>
              )}
            </div>
          </Card>
        </motion.div>

        {/* Lesson Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex justify-between mt-6"
        >
          <Button variant="secondary">
            ← Previous Lesson
          </Button>
          <Button>
            Next Lesson →
          </Button>
        </motion.div>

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
    </PageContainer>
  );
};
