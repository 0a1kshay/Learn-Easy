import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Mic, MicOff, Sparkles } from 'lucide-react';
import { useChatStore } from '../store';
import { Button, Input, LoadingSpinner } from '../components/UI';

/**
 * AI Mentor Chat Component - Floating chat assistant
 * Features: Chat UI, typing indicator, voice toggle, AI responses
 */
export const AIChatBot = () => {
  const { messages, isOpen, isTyping, toggleChat, addMessage, setTyping } = useChatStore();
  const [inputValue, setInputValue] = useState('');
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    // Add user message
    addMessage({ sender: 'user', text: inputValue });
    setInputValue('');

    // Simulate AI response
    setTyping(true);
    setTimeout(() => {
      const responses = [
        "Great question! Let me help you with that. Loops are fundamental in programming - they let you repeat code efficiently!",
        "I understand you're working on arrays. Would you like me to show you some visualizations in AR?",
        "That's a common challenge! Let's break it down step by step. First, let's understand the concept...",
        "Excellent progress! You're really getting the hang of this. Want to try a more advanced challenge?",
        "I can help you debug that code. Let me analyze the error you're seeing...",
      ];
      addMessage({
        sender: 'bot',
        text: responses[Math.floor(Math.random() * responses.length)],
      });
      setTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.9 }}
        className="fixed bottom-24 right-8 w-96 h-[600px] glass rounded-3xl shadow-neon-blue z-50 flex flex-col overflow-hidden border-2 border-primary/30"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-secondary p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="text-2xl"
            >
              🤖
            </motion.div>
            <div>
              <h3 className="font-bold text-white">CodeBot</h3>
              <p className="text-xs text-white/80">Your AI Mentor</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
              className="p-2 rounded-lg hover:bg-white/20 transition-all"
            >
              {isVoiceEnabled ? <Mic size={18} /> : <MicOff size={18} />}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleChat}
              className="p-2 rounded-lg hover:bg-white/20 transition-all"
            >
              <X size={20} />
            </motion.button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.sender === 'user'
                    ? 'bg-gradient-to-r from-primary to-secondary text-white'
                    : 'glass border border-white/20'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className="text-xs opacity-60 mt-1">
                  {new Date(message.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="glass rounded-2xl px-4 py-3 border border-white/20">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.1,
                      }}
                      className="w-2 h-2 bg-primary rounded-full"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="px-4 pb-2">
          <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-2">
            {['Explain loops', 'Show example', 'Debug code', 'Practice quiz'].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setInputValue(suggestion)}
                className="glass px-3 py-1 rounded-lg text-xs whitespace-nowrap hover:bg-white/20 transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-4 border-t border-white/10">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything..."
              className="flex-1 glass rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="bg-gradient-to-r from-primary to-secondary p-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={20} />
            </motion.button>
          </div>
          
          <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
            <Sparkles size={12} />
            Powered by AI • Press Enter to send
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
