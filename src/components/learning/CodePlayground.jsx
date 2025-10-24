import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Save, Share2, Copy, Check } from 'lucide-react';
import Editor from '@monaco-editor/react';
import { codeAPI } from '../../services/api';

/**
 * Code Playground Component
 * Live code editor with instant preview and execution
 * Features: Multi-language support, syntax highlighting, console output
 */
export const CodePlayground = () => {
  const [code, setCode] = useState(`// Welcome to CodeQuest Playground!
function greet(name) {
  return \`Hello, \${name}! Ready to code?\`;
}

console.log(greet("Coder"));

// Try modifying the code and click Run!
`);
  
  const [output, setOutput] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const languages = [
    { id: 'javascript', name: 'JavaScript', icon: '🟨' },
    { id: 'python', name: 'Python', icon: '🐍' },
    { id: 'typescript', name: 'TypeScript', icon: '🔷' },
    { id: 'html', name: 'HTML', icon: '📄' },
  ];

  const runCode = async () => {
    setIsRunning(true);
    setOutput('Running...');

    try {
      console.log('Executing code:', { code, language });
      
      // Call backend API to execute code
      const result = await codeAPI.execute(code, language, '');
      
      console.log('Execution result:', result);
      
      if (result.success && result.data) {
        const executionData = result.data;
        let outputText = '';
        
        // Check for compilation errors
        if (executionData.compile_output && executionData.compile_output.trim()) {
          outputText = `Compilation Error:\n${executionData.compile_output}`;
          setOutput(outputText);
          return;
        }
        
        // Check for runtime errors
        if (executionData.stderr && executionData.stderr.trim()) {
          outputText = `Error:\n${executionData.stderr}`;
          setOutput(outputText);
          return;
        }
        
        // Check for standard output
        if (executionData.stdout && executionData.stdout.trim()) {
          outputText = executionData.stdout;
        } else if (executionData.status === 'Accepted' || executionData.exit_code === 0) {
          outputText = '✅ Code executed successfully! (No output)';
        } else {
          outputText = `Status: ${executionData.status}\nExit Code: ${executionData.exit_code}`;
        }
        
        // Add execution stats
        if (executionData.time !== undefined) {
          outputText += `\n\n⏱️ Execution time: ${executionData.time}s`;
        }
        if (executionData.memory !== undefined) {
          outputText += `\n💾 Memory used: ${executionData.memory} KB`;
        }
        
        setOutput(outputText);
      } else {
        setOutput(`❌ Error: ${result.error || result.message || 'Failed to execute code'}`);
      }
    } catch (error) {
      console.error('Code execution error:', error);
      setOutput(`❌ Connection Error: ${error.message || 'Failed to connect to code execution service'}\n\nMake sure the backend server is running on http://localhost:5000`);
    } finally {
      setIsRunning(false);
    }
  };

  const resetCode = () => {
    setCode(`// Start coding here!\nconsole.log("Hello, CodeQuest!");`);
    setOutput('');
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass rounded-2xl p-6 h-[700px] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <h3 className="text-2xl font-bold">Code Playground</h3>
          
          {/* Language Selector */}
          <div className="flex gap-2">
            {languages.map((lang) => (
              <motion.button
                key={lang.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setLanguage(lang.id)}
                className={`px-4 py-2 rounded-lg transition-all ${
                  language === lang.id
                    ? 'bg-gradient-to-r from-primary to-secondary'
                    : 'glass hover:bg-white/10'
                }`}
              >
                <span className="mr-2">{lang.icon}</span>
                {lang.name}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={copyCode}
            className="glass p-2 rounded-lg hover:bg-white/10"
            title="Copy Code"
          >
            {copied ? <Check size={20} className="text-green-400" /> : <Copy size={20} />}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetCode}
            className="glass p-2 rounded-lg hover:bg-white/10"
            title="Reset"
          >
            <RotateCcw size={20} />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass p-2 rounded-lg hover:bg-white/10"
            title="Save"
          >
            <Save size={20} />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass p-2 rounded-lg hover:bg-white/10"
            title="Share"
          >
            <Share2 size={20} />
          </motion.button>
        </div>
      </div>

      {/* Editor and Output Split View */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 overflow-hidden">
        {/* Code Editor */}
        <div className="glass rounded-xl overflow-hidden">
          <div className="bg-slate-800/50 px-4 py-2 border-b border-white/10">
            <span className="text-sm text-gray-400">editor.{language}</span>
          </div>
          
          <Editor
            height="100%"
            language={language}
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
              padding: { top: 16, bottom: 16 },
            }}
          />
        </div>

        {/* Output Console */}
        <div className="flex flex-col">
          {/* Run Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={runCode}
            disabled={isRunning}
            className={`w-full py-3 rounded-xl font-bold text-lg mb-4 flex items-center justify-center gap-2 ${
              isRunning
                ? 'bg-gray-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:shadow-neon-blue'
            }`}
          >
            <Play size={20} />
            {isRunning ? 'Running...' : 'Run Code'}
          </motion.button>

          {/* Console Output */}
          <div className="flex-1 glass rounded-xl overflow-hidden">
            <div className="bg-slate-800/50 px-4 py-2 border-b border-white/10 flex items-center justify-between">
              <span className="text-sm text-gray-400">Console Output</span>
              <button
                onClick={() => setOutput('')}
                className="text-xs text-gray-500 hover:text-gray-300"
              >
                Clear
              </button>
            </div>
            
            <div className="p-4 font-mono text-sm h-full overflow-auto custom-scrollbar">
              {output ? (
                <motion.pre
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`whitespace-pre-wrap ${
                    output.startsWith('Error') ? 'text-red-400' : 'text-green-400'
                  }`}
                >
                  {output}
                </motion.pre>
              ) : (
                <p className="text-gray-500 italic">Run code to see output...</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="mt-4 glass rounded-lg p-3">
        <div className="flex items-start gap-2">
          <span className="text-yellow-400 text-sm">💡</span>
          <div className="text-xs text-gray-400">
            <strong className="text-gray-300">Pro Tip:</strong> Press <kbd className="px-2 py-1 bg-slate-800 rounded text-primary">Ctrl+S</kbd> to save your code.
            Use <kbd className="px-2 py-1 bg-slate-800 rounded text-primary">Ctrl+/</kbd> to comment lines.
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Mini Code Editor (for embedded use)
 */
export const MiniCodeEditor = ({ initialCode = '', onRun, language = 'javascript' }) => {
  const [code, setCode] = useState(initialCode);

  return (
    <div className="glass rounded-xl overflow-hidden">
      <Editor
        height="200px"
        language={language}
        value={code}
        onChange={(value) => setCode(value || '')}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 12,
          lineNumbers: 'off',
          scrollBeyondLastLine: false,
        }}
      />
      
      <div className="p-2 border-t border-white/10">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onRun && onRun(code)}
          className="w-full bg-gradient-to-r from-primary to-secondary py-2 rounded-lg font-semibold text-sm"
        >
          <Play size={16} className="inline mr-2" />
          Run
        </motion.button>
      </div>
    </div>
  );
};
