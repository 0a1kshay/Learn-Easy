import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Volume2, Loader2, X } from 'lucide-react';
import { Button, Card } from './UI';
import { codeAPI } from '../services/api';

/**
 * AI Code Explainer with Text-to-Speech
 * Uses Gemini AI to explain code in kid-friendly language
 */
export const AIExplainer = ({ code, language = 'python' }) => {
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState('');

  const explainCode = async () => {
    if (!code || code.trim().length === 0) {
      setExplanation("⚠️ Please write some code first, then I can explain it to you!");
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      // Call backend API with Gemini AI
      const result = await codeAPI.explainCode(code, language);
      
      if (result.success && result.data) {
        const aiExplanation = result.data.explanation;
        setExplanation(aiExplanation);
        
        // Auto-speak the explanation
        setTimeout(() => speakExplanation(aiExplanation), 500);
      } else {
        throw new Error('Failed to get AI explanation');
      }
    } catch (err) {
      console.error('AI Explanation Error:', err);
      setError('Could not connect to AI. Using offline analysis...');
      
      // Fallback to local analysis
      const localExplanation = analyzeCodeLocally(code);
      setExplanation(localExplanation);
      setTimeout(() => speakExplanation(localExplanation), 500);
    } finally {
      setLoading(false);
    }
  };

  // Fallback local code analysis
  const analyzeCodeLocally = (codeText) => {
    const lines = codeText.trim().split('\n');
    const lowerCode = codeText.toLowerCase();
    let explanation = "📚 Here's what your code does:\n\n";

    // Analyze for loops
    const forMatches = codeText.match(/for\s+(\w+)\s+in\s+range\((\d+)(?:,\s*(\d+))?\)/g);
    if (forMatches) {
      const match = forMatches[0].match(/for\s+(\w+)\s+in\s+range\((\d+)(?:,\s*(\d+))?\)/);
      const variable = match[1];
      const count = match[3] ? parseInt(match[3]) - parseInt(match[2]) : parseInt(match[2]);
      explanation += `🔁 It uses a loop that repeats ${count} times with variable '${variable}'.\n\n`;
    }

    // Analyze print statements
    const printMatches = codeText.match(/print\s*\(([^)]+)\)/g);
    if (printMatches) {
      explanation += `📢 It displays ${printMatches.length} message(s) on the screen.\n\n`;
    }

    // Variables
    const varMatches = codeText.match(/(\w+)\s*=\s*([^=\n]+)/g);
    if (varMatches && varMatches.length > 0) {
      explanation += `📦 It creates variables to store information.\n\n`;
    }

    explanation += "✨ Great job coding!";
    return explanation;
  };

  const speakExplanation = (text) => {
    // Stop any ongoing speech
    window.speechSynthesis.cancel();
    
    // Remove markdown and emojis for cleaner speech
    const cleanText = text.replace(/\*\*/g, '').replace(/[🔁🔄🤔📦📢🏗️📋💡⚠️]/g, '');
    
    const speech = new SpeechSynthesisUtterance(cleanText);
    speech.rate = 0.9; // Slightly slower for clarity
    speech.pitch = 1.1; // Slightly higher pitch for friendly tone
    speech.volume = 1.0;
    
    speech.onstart = () => setIsSpeaking(true);
    speech.onend = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(speech);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const clearExplanation = () => {
    setExplanation('');
    stopSpeaking();
  };

  return (
    <div className="ai-explainer">
      <Button
        onClick={explainCode}
        disabled={loading || isSpeaking}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-purple-500/50 transition-all"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            AI is thinking...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Ask AI to Explain Code
          </>
        )}
      </Button>

      <AnimatePresence>
        {explanation && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="mt-4"
          >
            <Card className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 border-2 border-purple-500/50 relative">
              {/* Close button */}
              <button
                onClick={clearExplanation}
                className="absolute top-3 right-3 p-1 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-4 h-4 text-gray-400 hover:text-white" />
              </button>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-purple-300 text-lg">AI Tutor Says:</h3>
                    {isSpeaking && (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        className="flex items-center gap-1 text-green-400 text-sm"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>Speaking...</span>
                      </motion.div>
                    )}
                  </div>

                  {error && (
                    <div className="mb-2 px-3 py-1 bg-yellow-900/30 border border-yellow-500/30 rounded text-yellow-300 text-xs">
                      {error}
                    </div>
                  )}

                  <p className="text-gray-200 leading-relaxed text-base whitespace-pre-line">
                    {explanation}
                  </p>

                  <div className="flex gap-2 mt-4">
                    {!isSpeaking ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => speakExplanation(explanation)}
                        className="text-purple-300 hover:text-purple-200"
                      >
                        <Volume2 className="w-4 h-4" />
                        Hear it Again
                      </Button>
                    ) : (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={stopSpeaking}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X className="w-4 h-4" />
                        Stop Speaking
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
