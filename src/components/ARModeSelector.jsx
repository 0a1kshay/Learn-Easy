import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Glasses, Monitor, X } from 'lucide-react';
import { useXRSessionModeSupported } from '@react-three/xr';
import { XRCanvas, ARCodeVisualization, useXRSupport } from '../components/XRComponents';
import { Button, Card } from '../components/UI';
import { parseCode } from '../utils/codeParser';

/**
 * AR/MR Mode Selector
 * Allows students to choose their learning mode
 */
export const ARModeSelector = ({ onSelectMode, codeElements, executionOutput }) => {
  const { isARSupported, isVRSupported } = useXRSupport();
  const [selectedMode, setSelectedMode] = useState(null);
  const [showXRView, setShowXRView] = useState(false);
  const [xrSession, setXRSession] = useState(null);

  const modes = [
    {
      id: 'ar',
      name: 'AR Mode',
      icon: Smartphone,
      description: 'View code in your real environment using your phone or AR glasses',
      supported: isARSupported,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 'vr',
      name: 'VR Mode',
      icon: Glasses,
      description: 'Immersive 3D learning experience with VR headset',
      supported: isVRSupported,
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 'desktop',
      name: '3D Desktop',
      icon: Monitor,
      description: 'Interactive 3D visualization in your browser',
      supported: true,
      color: 'from-green-500 to-emerald-500',
    },
  ];

  const handleModeSelect = (mode) => {
    setSelectedMode(mode);
    if (mode.id === 'desktop') {
      onSelectMode(mode.id);
    } else {
      setShowXRView(true);
    }
  };

  const startXRSession = async (mode) => {
    if (!navigator.xr) return;

    try {
      const sessionMode = mode === 'ar' ? 'immersive-ar' : 'immersive-vr';
      const sessionInit = mode === 'ar' 
        ? {
            requiredFeatures: ['hit-test'],
            optionalFeatures: ['hand-tracking', 'light-estimation', 'dom-overlay'],
          }
        : {
            optionalFeatures: ['hand-tracking', 'local-floor'],
          };

      const session = await navigator.xr.requestSession(sessionMode, sessionInit);
      setXRSession(session);

      session.addEventListener('end', () => {
        setXRSession(null);
        setShowXRView(false);
        setSelectedMode(null);
      });
    } catch (error) {
      console.error('Failed to start XR session:', error);
      alert('Failed to start XR session. Make sure you have a compatible device.');
    }
  };

  const endXRSession = async () => {
    if (xrSession) {
      await xrSession.end();
    }
  };

  if (showXRView && selectedMode) {
    return (
      <div className="fixed inset-0 z-50 bg-black">
        {/* Close Button */}
        <button
          onClick={() => {
            endXRSession();
            setShowXRView(false);
            setSelectedMode(null);
          }}
          className="absolute top-4 right-4 z-50 bg-white/10 backdrop-blur-md p-3 rounded-full hover:bg-white/20 transition"
        >
          <X className="text-white" size={24} />
        </button>

        {/* Enter XR Button */}
        {!xrSession && (
          <div className="absolute top-4 left-4 z-50">
            <button
              onClick={() => startXRSession(selectedMode.id)}
              className={`${
                selectedMode.id === 'ar' 
                  ? 'bg-blue-600 hover:bg-blue-700' 
                  : 'bg-purple-600 hover:bg-purple-700'
              } text-white px-6 py-3 rounded-lg font-semibold shadow-lg`}
            >
              {selectedMode.id === 'ar' ? 'Enter AR Mode' : 'Enter VR Mode'}
            </button>
          </div>
        )}

        {/* Instructions Overlay */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-50 bg-black/80 backdrop-blur-md px-6 py-3 rounded-full text-white text-sm">
          {selectedMode.id === 'ar' ? (
            <p>📱 Point your camera at a flat surface to place code elements</p>
          ) : (
            <p>🥽 Put on your VR headset and use hand gestures to interact</p>
          )}
        </div>

        {/* XR Canvas */}
        <XRCanvas mode={selectedMode.id}>
          <ARCodeVisualization 
            codeElements={codeElements}
            executionOutput={executionOutput}
          />
        </XRCanvas>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl w-full"
      >
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-white mb-3">
            Choose Your Learning Experience
          </h2>
          <p className="text-gray-400 text-lg">
            Select how you want to visualize and interact with code
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {modes.map((mode) => {
            const Icon = mode.icon;
            return (
              <motion.div
                key={mode.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Card
                  hover
                  glow={mode.supported}
                  onClick={() => mode.supported && handleModeSelect(mode)}
                  className={`cursor-pointer relative overflow-hidden h-full ${
                    !mode.supported ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {!mode.supported && (
                    <div className="absolute top-2 right-2 bg-gray-700 px-2 py-1 rounded text-xs text-gray-300">
                      Not Supported
                    </div>
                  )}
                  
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${mode.color} flex items-center justify-center`}>
                    <Icon className="text-white" size={32} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2 text-center">
                    {mode.name}
                  </h3>
                  
                  <p className="text-gray-400 text-sm text-center mb-4">
                    {mode.description}
                  </p>

                  <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                    {mode.supported ? (
                      <>
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-green-400">Available</span>
                      </>
                    ) : (
                      <>
                        <div className="w-2 h-2 bg-gray-500 rounded-full" />
                        <span>Requires compatible device</span>
                      </>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center">
          <Button
            variant="ghost"
            onClick={() => onSelectMode(null)}
            className="text-gray-400 hover:text-white"
          >
            Cancel
          </Button>
        </div>

        {/* Device Requirements Info */}
        <div className="mt-8 bg-blue-900/20 border border-blue-500/30 rounded-2xl p-6">
          <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            ℹ️ Device Requirements
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-blue-400 font-semibold mb-1">AR Mode</p>
              <p className="text-gray-400">
                • iOS 12+ (iPhone/iPad)<br />
                • Android 8+ with ARCore<br />
                • AR-capable browser
              </p>
            </div>
            <div>
              <p className="text-purple-400 font-semibold mb-1">VR Mode</p>
              <p className="text-gray-400">
                • Meta Quest 2/3/Pro<br />
                • HTC Vive/Index<br />
                • Windows Mixed Reality
              </p>
            </div>
            <div>
              <p className="text-green-400 font-semibold mb-1">Desktop Mode</p>
              <p className="text-gray-400">
                • Modern web browser<br />
                • WebGL support<br />
                • Works on all devices
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/**
 * Enhanced AR/MR Controls for Lesson View
 */
export const ARControls = ({ onLaunchAR, isARActive }) => {
  const { isARSupported, isVRSupported } = useXRSupport();

  return (
    <div className="flex gap-2">
      <Button
        onClick={onLaunchAR}
        icon={isARActive ? Minimize2 : Smartphone}
        variant={isARActive ? 'secondary' : 'primary'}
        className={isARActive ? 'bg-green-600 hover:bg-green-700' : ''}
      >
        {isARActive ? 'Exit AR' : 'Launch AR/VR'}
      </Button>
      
      {(isARSupported || isVRSupported) && (
        <div className="flex items-center gap-1 px-3 py-1 bg-green-900/30 border border-green-500/30 rounded-lg text-xs">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-green-400">XR Ready</span>
        </div>
      )}
    </div>
  );
};
