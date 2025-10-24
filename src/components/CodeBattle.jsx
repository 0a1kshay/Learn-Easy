import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { io } from 'socket.io-client';
import { useUserStore } from '../store';
import { toast } from 'react-hot-toast';

/**
 * CodeBattle - Real-time Multiplayer Coding Competition
 * Two players race to solve the same coding challenge
 */
export default function CodeBattle({ onClose }) {
  const user = useUserStore((state) => state.user);
  const [battleState, setBattleState] = useState('menu'); // menu, searching, countdown, battle, results
  const [socket, setSocket] = useState(null);
  const [battle, setBattle] = useState(null);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [opponentProgress, setOpponentProgress] = useState(0);
  const [timeLeft, setTimeLeft] = useState(180);
  const [isRunning, setIsRunning] = useState(false);

  const timerRef = useRef(null);

  // Initialize Socket.IO connection
  useEffect(() => {
    const newSocket = io('http://localhost:5000/battle', {
      transports: ['websocket'],
      reconnection: true
    });

    newSocket.on('connect', () => {
      console.log('Connected to battle server');
    });

    newSocket.on('waiting-for-opponent', () => {
      setBattleState('searching');
    });

    newSocket.on('match-found', (data) => {
      console.log('Match found!', data);
      setBattle(data);
      setCode(data.challenge.starterCode);
      setBattleState('countdown');
      
      // Start countdown
      let count = 3;
      const countdownInterval = setInterval(() => {
        count--;
        if (count === 0) {
          clearInterval(countdownInterval);
        }
      }, 1000);
    });

    newSocket.on('battle-start', () => {
      console.log('Battle started!');
      setBattleState('battle');
      startTimer(180); // 3 minutes
    });

    newSocket.on('opponent-progress', (data) => {
      setOpponentProgress(data.progress);
    });

    newSocket.on('battle-end', (data) => {
      console.log('Battle ended!', data);
      setBattleState('results');
      setBattle((prev) => ({ ...prev, results: data }));
      stopTimer();
      
      // Award XP
      const myUsername = user?.displayName || 'You';
      const isWinner = data.winner.username === myUsername;
      const xpEarned = isWinner ? data.winner.xpEarned : data.loser.xpEarned;
      
      toast.success(`${isWinner ? '🏆 Victory!' : '😔 Defeat'} +${xpEarned} XP`, {
        duration: 5000
      });
    });

    newSocket.on('battle-tie', (data) => {
      console.log('Battle tied!', data);
      setBattleState('results');
      setBattle((prev) => ({ ...prev, results: { tie: true, ...data } }));
      stopTimer();
    });

    newSocket.on('opponent-disconnected', (data) => {
      toast.success(data.message);
      setBattleState('results');
      stopTimer();
    });

    newSocket.on('solution-incorrect', (data) => {
      toast.error(data.message);
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
      stopTimer();
    };
  }, []);

  const startTimer = (seconds) => {
    setTimeLeft(seconds);
    stopTimer(); // Clear any existing timer
    
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          stopTimer();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const findMatch = () => {
    if (!socket) return;
    
    socket.emit('find-match', {
      username: user?.displayName || 'Player',
      level: user?.level || 1,
      avatar: user?.photoURL || '👤'
    });
    
    setBattleState('searching');
  };

  const cancelMatchmaking = () => {
    if (!socket) return;
    socket.emit('cancel-matchmaking');
    setBattleState('menu');
  };

  const runCode = async () => {
    if (!code || !battle) return;
    
    setIsRunning(true);
    setOutput('Running...');
    
    try {
      const response = await fetch('http://localhost:5000/api/run-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          language: battle.challenge.language || 'python'
        })
      });
      
      const data = await response.json();
      const result = data.data?.output || data.data?.error || 'No output';
      setOutput(result);
      
      // Update code progress
      socket.emit('update-code', {
        battleId: battle.battleId,
        code
      });
      
    } catch (error) {
      setOutput('Error: ' + error.message);
    } finally {
      setIsRunning(false);
    }
  };

  const submitSolution = () => {
    if (!socket || !battle || !output) {
      toast.error('Run your code first!');
      return;
    }
    
    socket.emit('submit-solution', {
      battleId: battle.battleId,
      code,
      output: output.trim()
    });
  };

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 rounded-2xl p-6 max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-purple-500/30"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">⚔️</span>
            <div>
              <h2 className="text-2xl font-bold text-white">Code Battle</h2>
              <p className="text-gray-400 text-sm">Compete in real-time!</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Battle States */}
        <AnimatePresence mode="wait">
          {/* Menu State */}
          {battleState === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-12"
            >
              <div className="mb-8">
                <div className="text-6xl mb-4">🎮</div>
                <h3 className="text-3xl font-bold text-white mb-2">Ready to Battle?</h3>
                <p className="text-gray-300 mb-6">
                  Face off against another coder in a timed challenge!
                </p>
                <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
                  <div className="bg-purple-500/20 p-4 rounded-lg border border-purple-500/30">
                    <div className="text-2xl mb-2">⏱️</div>
                    <div className="font-bold text-white">3 Minutes</div>
                    <div className="text-sm text-gray-400">Time Limit</div>
                  </div>
                  <div className="bg-blue-500/20 p-4 rounded-lg border border-blue-500/30">
                    <div className="text-2xl mb-2">🏆</div>
                    <div className="font-bold text-white">150-200 XP</div>
                    <div className="text-sm text-gray-400">Rewards</div>
                  </div>
                  <div className="bg-green-500/20 p-4 rounded-lg border border-green-500/30">
                    <div className="text-2xl mb-2">👥</div>
                    <div className="font-bold text-white">1v1</div>
                    <div className="text-sm text-gray-400">Format</div>
                  </div>
                </div>
              </div>
              <button
                onClick={findMatch}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-purple-500/50"
              >
                🔍 Find Match
              </button>
            </motion.div>
          )}

          {/* Searching State */}
          {battleState === 'searching' && (
            <motion.div
              key="searching"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-4 animate-bounce">🔍</div>
              <h3 className="text-2xl font-bold text-white mb-2">Finding Opponent...</h3>
              <p className="text-gray-400 mb-6">Matching you with a player of similar skill</p>
              <div className="flex justify-center space-x-2 mb-8">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 bg-purple-500 rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
              <button
                onClick={cancelMatchmaking}
                className="text-gray-400 hover:text-white underline"
              >
                Cancel
              </button>
            </motion.div>
          )}

          {/* Countdown State */}
          {battleState === 'countdown' && battle && (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Match Found!</h3>
              <div className="flex justify-center space-x-8 mb-8">
                {battle.players.map((player, i) => (
                  <div key={i} className="text-center">
                    <div className="text-4xl mb-2">{player.avatar || '👤'}</div>
                    <div className="font-bold text-white">{player.username}</div>
                    <div className="text-sm text-gray-400">Level {player.level}</div>
                  </div>
                ))}
              </div>
              <div className="text-6xl font-bold text-purple-400 mb-4">VS</div>
              <div className="text-xl text-gray-300">Battle starting...</div>
            </motion.div>
          )}

          {/* Battle State */}
          {battleState === 'battle' && battle && (
            <motion.div
              key="battle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {/* Battle Header */}
              <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-4 rounded-lg border border-purple-500/30">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">{battle.challenge.title}</h3>
                    <p className="text-sm text-gray-300">{battle.challenge.description}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${timeLeft < 30 ? 'text-red-400 animate-pulse' : 'text-white'}`}>
                      {formatTime(timeLeft)}
                    </div>
                    <div className="text-xs text-gray-400">Time Left</div>
                  </div>
                </div>
                
                {/* Progress Bars */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>You</span>
                      <span>{Math.round((code.length / battle.challenge.starterCode.length) * 100)}%</span>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${(code.length / battle.challenge.starterCode.length) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Opponent</span>
                      <span>{opponentProgress}%</span>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-red-500 to-orange-500"
                        animate={{ width: `${opponentProgress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Code Editor */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Your Code</label>
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full h-96 bg-gray-900 text-gray-100 p-4 rounded-lg border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 font-mono text-sm resize-none"
                    spellCheck={false}
                  />
                  <div className="flex space-x-2 mt-2">
                    <button
                      onClick={runCode}
                      disabled={isRunning}
                      className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50"
                    >
                      {isRunning ? '⏳ Running...' : '▶️ Run Code'}
                    </button>
                    <button
                      onClick={submitSolution}
                      disabled={!output}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50"
                    >
                      🏆 Submit
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Output</label>
                  <div className="w-full h-96 bg-gray-900 text-gray-100 p-4 rounded-lg border border-gray-700 font-mono text-sm overflow-y-auto">
                    {output || 'Run your code to see output...'}
                  </div>
                  
                  {/* Hints */}
                  {battle.challenge.hints && (
                    <div className="mt-2 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <div className="text-yellow-400 font-semibold text-xs mb-1">💡 Hints:</div>
                      {battle.challenge.hints.map((hint, i) => (
                        <div key={i} className="text-xs text-gray-300">• {hint}</div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Results State */}
          {battleState === 'results' && battle?.results && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              {battle.results.tie ? (
                <>
                  <div className="text-6xl mb-4">🤝</div>
                  <h3 className="text-3xl font-bold text-white mb-2">It's a Tie!</h3>
                  <p className="text-gray-300 mb-6">Both players performed equally well</p>
                </>
              ) : (
                <>
                  <div className="text-6xl mb-4">
                    {battle.results.winner.username === (user?.displayName || 'You') ? '🏆' : '😔'}
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">
                    {battle.results.winner.username === (user?.displayName || 'You') ? 'Victory!' : 'Defeat'}
                  </h3>
                  <div className="max-w-md mx-auto mb-8">
                    <div className="bg-green-500/20 p-4 rounded-lg border border-green-500/30 mb-2">
                      <div className="text-sm text-gray-400">Winner</div>
                      <div className="font-bold text-white text-lg">{battle.results.winner.username}</div>
                      <div className="text-green-400">+{battle.results.winner.xpEarned} XP</div>
                      {battle.results.winner.time && (
                        <div className="text-xs text-gray-400">Time: {formatTime(Math.floor(battle.results.winner.time / 1000))}</div>
                      )}
                    </div>
                    <div className="bg-gray-700/20 p-4 rounded-lg border border-gray-600/30">
                      <div className="text-sm text-gray-400">Runner-up</div>
                      <div className="font-bold text-white">{battle.results.loser.username}</div>
                      <div className="text-gray-400">+{battle.results.loser.xpEarned} XP</div>
                    </div>
                  </div>
                </>
              )}
              
              <button
                onClick={() => {
                  setBattleState('menu');
                  setBattle(null);
                  setCode('');
                  setOutput('');
                  setOpponentProgress(0);
                }}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform"
              >
                Battle Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
