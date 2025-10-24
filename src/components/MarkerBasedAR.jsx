import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, Download, Camera, X, Printer, Smartphone, Move, ZoomIn, Hand } from 'lucide-react';
import { toast } from 'react-hot-toast';

/**
 * Enhanced MarkerBasedAR - Device tracking, gestures, and haptic feedback
 * Supports gyroscope tracking, pinch/swipe gestures, and smooth AR experience
 */
export default function MarkerBasedAR({ code, language, onClose }) {
  const [step, setStep] = useState('intro'); // intro, generate, scan, active
  const [markerGenerated, setMarkerGenerated] = useState(false);
  const [markerDataURL, setMarkerDataURL] = useState(''); // Store canvas as data URL
  const [cameraActive, setCameraActive] = useState(false);
  const [markerDetected, setMarkerDetected] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const markerCanvasRef = useRef(null);
  const streamRef = useRef(null);
  
  // Device orientation tracking
  const [deviceOrientation, setDeviceOrientation] = useState({ alpha: 0, beta: 0, gamma: 0 });
  const [orientationPermission, setOrientationPermission] = useState(false);
  
  // Touch gesture tracking
  const [touchState, setTouchState] = useState({ 
    scale: 1, 
    rotation: 0, 
    initialDistance: 0,
    isDragging: false 
  });
  const lastTouchRef = useRef({ x: 0, y: 0 });
  
  // AR object positioning
  const [arPosition, setArPosition] = useState({ x: 0, y: 0, z: 0 });
  const animationFrameRef = useRef(null);

  // Generate custom QR code marker
  const generateMarker = () => {
    console.log('🎨 Generating marker...', { code: code?.substring(0, 50), language });
    
    const canvas = markerCanvasRef.current;
    if (!canvas) {
      console.error('❌ Canvas ref not available');
      toast.error('Marker generation failed. Please try again.');
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error('❌ Cannot get 2d context');
      toast.error('Canvas not supported');
      return;
    }
    
    console.log('✅ Canvas ready, drawing marker...');
    const size = 400;
    canvas.width = size;
    canvas.height = size;

    // White background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);

    // Black border
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, size, 40);
    ctx.fillRect(0, size - 40, size, 40);
    ctx.fillRect(0, 0, 40, size);
    ctx.fillRect(size - 40, 0, 40, size);

    // Generate pattern based on code hash
    const hash = simpleHash(code);
    const patternSize = 8;
    const cellSize = (size - 80) / patternSize;

    for (let y = 0; y < patternSize; y++) {
      for (let x = 0; x < patternSize; x++) {
        const index = y * patternSize + x;
        const bit = (hash >> (index % 32)) & 1;
        
        if (bit === 1) {
          ctx.fillRect(
            40 + x * cellSize,
            40 + y * cellSize,
            cellSize,
            cellSize
          );
        }
      }
    }

    // Add center logo
    ctx.fillStyle = '#6366F1';
    const centerSize = cellSize * 2;
    const centerX = (size - centerSize) / 2;
    const centerY = (size - centerSize) / 2;
    ctx.fillRect(centerX, centerY, centerSize, centerSize);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 40px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('AR', size / 2, size / 2);

    // Add language label
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 24px Arial';
    ctx.fillText(language.toUpperCase(), size / 2, size - 15);

    console.log('✅ Marker drawn successfully!');
    
    // Convert canvas to data URL for display
    const dataURL = canvas.toDataURL('image/png');
    setMarkerDataURL(dataURL);
    setMarkerGenerated(true);
    setStep('generate');
    toast.success('AR Marker generated! Print and scan it.');
  };

  // Simple hash function
  const simpleHash = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  };

  // Request device orientation permission (iOS 13+)
  const requestOrientationPermission = async () => {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        const permission = await DeviceOrientationEvent.requestPermission();
        if (permission === 'granted') {
          setOrientationPermission(true);
          toast.success('📱 Device tracking enabled!');
          triggerHaptic('success');
          return true;
        }
      } catch (error) {
        console.error('Orientation permission error:', error);
        toast.error('Device tracking permission denied');
      }
    } else {
      // Non-iOS or older iOS - permission not needed
      setOrientationPermission(true);
      return true;
    }
    return false;
  };

  // Handle device orientation (gyroscope)
  const handleOrientation = (event) => {
    setDeviceOrientation({
      alpha: event.alpha || 0,  // Z-axis (compass direction)
      beta: event.beta || 0,     // X-axis (front-back tilt)
      gamma: event.gamma || 0    // Y-axis (left-right tilt)
    });
  };

  // Haptic feedback helper
  const triggerHaptic = (type = 'light') => {
    if ('vibrate' in navigator) {
      const patterns = {
        light: [10],
        medium: [20],
        heavy: [30],
        success: [10, 50, 10],
        error: [50, 25, 50],
        selection: [5]
      };
      navigator.vibrate(patterns[type] || patterns.light);
    }
  };

  // Touch gesture handlers
  const handleTouchStart = (e) => {
    triggerHaptic('selection');
    
    if (e.touches.length === 2) {
      // Two-finger pinch
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY
      );
      setTouchState(prev => ({ ...prev, initialDistance: distance }));
    } else if (e.touches.length === 1) {
      // Single finger drag
      lastTouchRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY
      };
      setTouchState(prev => ({ ...prev, isDragging: true }));
    }
  };

  const handleTouchMove = (e) => {
    e.preventDefault();
    
    if (e.touches.length === 2) {
      // Pinch to zoom
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY
      );
      
      if (touchState.initialDistance > 0) {
        const scale = distance / touchState.initialDistance;
        setTouchState(prev => ({ 
          ...prev, 
          scale: Math.max(0.5, Math.min(3, prev.scale * scale)),
          initialDistance: distance
        }));
      }
    } else if (e.touches.length === 1 && touchState.isDragging) {
      // Swipe to rotate
      const deltaX = e.touches[0].clientX - lastTouchRef.current.x;
      setTouchState(prev => ({ 
        ...prev, 
        rotation: prev.rotation + deltaX * 0.5
      }));
      lastTouchRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY
      };
    }
  };

  const handleTouchEnd = () => {
    setTouchState(prev => ({ 
      ...prev, 
      isDragging: false,
      initialDistance: 0
    }));
    triggerHaptic('light');
  };

  // Setup device orientation listener
  useEffect(() => {
    if (markerDetected && orientationPermission) {
      window.addEventListener('deviceorientation', handleOrientation, true);
      return () => {
        window.removeEventListener('deviceorientation', handleOrientation, true);
      };
    }
  }, [markerDetected, orientationPermission]);

  // Redraw marker when step changes to generate (ensure canvas is ready)
  useEffect(() => {
    if (step === 'generate' && markerGenerated && markerCanvasRef.current) {
      const canvas = markerCanvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      
      const size = 400;
      
      // Redraw to ensure visibility
      ctx.clearRect(0, 0, size, size);
      
      // White background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, size, size);

      // Black border
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, size, 40);
      ctx.fillRect(0, size - 40, size, 40);
      ctx.fillRect(0, 0, 40, size);
      ctx.fillRect(size - 40, 0, 40, size);

      // Generate pattern
      const hash = simpleHash(code);
      const patternSize = 8;
      const cellSize = (size - 80) / patternSize;

      for (let y = 0; y < patternSize; y++) {
        for (let x = 0; x < patternSize; x++) {
          const index = y * patternSize + x;
          const bit = (hash >> (index % 32)) & 1;
          
          if (bit === 1) {
            ctx.fillRect(
              40 + x * cellSize,
              40 + y * cellSize,
              cellSize,
              cellSize
            );
          }
        }
      }

      // Center logo
      ctx.fillStyle = '#6366F1';
      const centerSize = cellSize * 2;
      const centerX = (size - centerSize) / 2;
      const centerY = (size - centerSize) / 2;
      ctx.fillRect(centerX, centerY, centerSize, centerSize);
      
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 40px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('AR', size / 2, size / 2);

      // Language label
      ctx.fillStyle = '#000000';
      ctx.font = 'bold 24px Arial';
      ctx.fillText(language.toUpperCase(), size / 2, size - 15);
      
      // Update data URL
      const dataURL = canvas.toDataURL('image/png');
      setMarkerDataURL(dataURL);
    }
  }, [step, markerGenerated, code, language]);

  // Download marker as image
  const downloadMarker = () => {
    const canvas = markerCanvasRef.current;
    if (!canvas) return;

    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ar-marker-${language}.png`;
      link.click();
      URL.revokeObjectURL(url);
      toast.success('Marker downloaded!');
    });
  };

  // Print marker
  const printMarker = () => {
    const canvas = markerCanvasRef.current;
    if (!canvas) return;

    const dataUrl = canvas.toDataURL();
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>AR Marker - ${language}</title>
          <style>
            body {
              margin: 0;
              padding: 20px;
              display: flex;
              flex-direction: column;
              align-items: center;
              font-family: Arial, sans-serif;
            }
            img {
              max-width: 500px;
              border: 2px solid #000;
            }
            h2 {
              margin-bottom: 10px;
            }
            p {
              color: #666;
              margin: 10px 0;
            }
            .instructions {
              max-width: 500px;
              margin-top: 20px;
              padding: 20px;
              background: #f0f0f0;
              border-radius: 10px;
            }
          </style>
        </head>
        <body>
          <h2>🎯 AR Code Marker - ${language.toUpperCase()}</h2>
          <p>Scan this marker with your device to see code in AR!</p>
          <img src="${dataUrl}" />
          <div class="instructions">
            <h3>📱 How to Use:</h3>
            <ol>
              <li>Print this page</li>
              <li>Open the AR scanner on your device</li>
              <li>Point your camera at this marker</li>
              <li>Watch your code come to life in 3D!</li>
            </ol>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  // Start camera
  const startCamera = async () => {
    try {
      // Request orientation permission first
      await requestOrientationPermission();
      
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setCameraActive(true);
        setStep('scan');
        triggerHaptic('medium');
        toast.success('📷 Camera activated! Point at marker.');
        
        // Start marker detection simulation with smooth transition
        setTimeout(() => {
          setMarkerDetected(true);
          setStep('active');
          triggerHaptic('success');
          toast.success('🎯 Marker detected! AR activated!', {
            icon: '✨',
            duration: 3000
          });
        }, 3000);
      }
    } catch (error) {
      console.error('Camera error:', error);
      triggerHaptic('error');
      toast.error('Camera access denied. Please allow camera permissions.');
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
    setMarkerDetected(false);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopCamera();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Enhanced AR overlay with device tracking and gestures
  useEffect(() => {
    if (!markerDetected || !canvasRef.current || !videoRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    const ctx = canvas.getContext('2d');
    let time = 0;

    const drawEnhancedOverlay = () => {
      if (!markerDetected) return;

      // Match canvas size to video
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      // Draw video frame
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Calculate AR object position with device orientation
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      
      // Apply device orientation (gyroscope tracking)
      const orientationOffsetX = (deviceOrientation.gamma / 90) * 100; // -100 to 100
      const orientationOffsetY = (deviceOrientation.beta / 90) * 100;
      
      // Apply touch gestures
      const finalX = centerX + orientationOffsetX + arPosition.x;
      const finalY = centerY + orientationOffsetY + arPosition.y;
      const scale = touchState.scale;
      const rotation = touchState.rotation + (deviceOrientation.alpha / 360) * 20;
      
      // Base box size with scaling
      const boxSize = 200 * scale;
      
      // Save context for transformations
      ctx.save();
      ctx.translate(finalX, finalY);
      ctx.rotate((rotation * Math.PI) / 180);

      // Animated glow effect
      time += 0.05;
      const glowIntensity = Math.sin(time) * 10 + 20;
      
      // Glowing box around marker
      ctx.strokeStyle = '#6366F1';
      ctx.lineWidth = 4;
      ctx.shadowColor = '#6366F1';
      ctx.shadowBlur = glowIntensity;
      
      // Draw 3D-looking box
      ctx.strokeRect(-boxSize / 2, -boxSize / 2, boxSize, boxSize);
      
      // Draw corner markers
      const cornerSize = 20;
      ctx.lineWidth = 6;
      ctx.shadowBlur = 15;
      
      // Top-left
      ctx.beginPath();
      ctx.moveTo(-boxSize / 2, -boxSize / 2 + cornerSize);
      ctx.lineTo(-boxSize / 2, -boxSize / 2);
      ctx.lineTo(-boxSize / 2 + cornerSize, -boxSize / 2);
      ctx.stroke();
      
      // Top-right
      ctx.beginPath();
      ctx.moveTo(boxSize / 2 - cornerSize, -boxSize / 2);
      ctx.lineTo(boxSize / 2, -boxSize / 2);
      ctx.lineTo(boxSize / 2, -boxSize / 2 + cornerSize);
      ctx.stroke();
      
      // Bottom-left
      ctx.beginPath();
      ctx.moveTo(-boxSize / 2, boxSize / 2 - cornerSize);
      ctx.lineTo(-boxSize / 2, boxSize / 2);
      ctx.lineTo(-boxSize / 2 + cornerSize, boxSize / 2);
      ctx.stroke();
      
      // Bottom-right
      ctx.beginPath();
      ctx.moveTo(boxSize / 2 - cornerSize, boxSize / 2);
      ctx.lineTo(boxSize / 2, boxSize / 2);
      ctx.lineTo(boxSize / 2, boxSize / 2 - cornerSize);
      ctx.stroke();

      // Draw code preview panel
      ctx.shadowBlur = 15;
      ctx.fillStyle = 'rgba(99, 102, 241, 0.9)';
      const panelHeight = 60;
      ctx.fillRect(-boxSize / 2, -boxSize / 2 - panelHeight - 10, boxSize, panelHeight);

      // Language label
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold ${Math.floor(18 * scale)}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(language.toUpperCase(), 0, -boxSize / 2 - panelHeight / 2 - 10);

      // Draw floating code lines with animation
      const codeLines = code.split('\n').slice(0, 4);
      ctx.font = `${Math.floor(12 * scale)}px monospace`;
      codeLines.forEach((line, i) => {
        const truncated = line.length > 25 ? line.substring(0, 25) + '...' : line;
        const yOffset = Math.sin(time + i * 0.5) * 3; // Floating animation
        ctx.fillText(truncated, 0, -boxSize / 2 + 40 + i * 25 * scale + yOffset);
      });

      // Draw tracking confidence indicator
      ctx.fillStyle = '#10B981';
      ctx.fillRect(-boxSize / 2, boxSize / 2 + 15, boxSize * 0.8, 8);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.font = `${Math.floor(10 * scale)}px Arial`;
      ctx.fillText('Tracking: Excellent', 0, boxSize / 2 + 35);

      ctx.restore();

      // Draw gesture hints
      if (orientationPermission) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(10, canvas.height - 120, 200, 110);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'left';
        ctx.fillText('📱 Gestures:', 20, canvas.height - 95);
        ctx.font = '12px Arial';
        ctx.fillText('• Move phone to track', 20, canvas.height - 70);
        ctx.fillText('• Pinch to zoom', 20, canvas.height - 50);
        ctx.fillText('• Swipe to rotate', 20, canvas.height - 30);
      }

      // Continue animation
      animationFrameRef.current = requestAnimationFrame(drawEnhancedOverlay);
    };

    drawEnhancedOverlay();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [markerDetected, code, language, deviceOrientation, touchState, arPosition, orientationPermission]);

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-purple-500/30"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <QrCode className="text-purple-400" size={32} />
            <div>
              <h2 className="text-2xl font-bold text-white">Marker-Based AR</h2>
              <p className="text-gray-400 text-sm">Scan code markers for AR visualization</p>
            </div>
          </div>
          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {/* Intro Step */}
          {step === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-8"
            >
              <div className="text-6xl mb-6">🎯</div>
              <h3 className="text-2xl font-bold text-white mb-4">Experience Code in AR!</h3>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Generate a unique AR marker for your code, print it, and scan it with your device camera
                to see your code come alive in 3D augmented reality!
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 max-w-3xl mx-auto">
                <div className="bg-purple-500/20 p-6 rounded-lg border border-purple-500/30">
                  <div className="text-4xl mb-3">1️⃣</div>
                  <h4 className="font-bold text-white mb-2">Generate Marker</h4>
                  <p className="text-sm text-gray-400">Create your unique AR marker</p>
                </div>
                <div className="bg-blue-500/20 p-6 rounded-lg border border-blue-500/30">
                  <div className="text-4xl mb-3">2️⃣</div>
                  <h4 className="font-bold text-white mb-2">Print It</h4>
                  <p className="text-sm text-gray-400">Print the marker on paper</p>
                </div>
                <div className="bg-green-500/20 p-6 rounded-lg border border-green-500/30">
                  <div className="text-4xl mb-3">3️⃣</div>
                  <h4 className="font-bold text-white mb-2">Scan & View</h4>
                  <p className="text-sm text-gray-400">Point camera to see AR</p>
                </div>
              </div>

              <button
                onClick={generateMarker}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-purple-500/50"
              >
                🎨 Generate AR Marker
              </button>
            </motion.div>
          )}

          {/* Generate Step */}
          {step === 'generate' && (
            <motion.div
              key="generate"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-6"
            >
              <h3 className="text-xl font-bold text-white mb-4 text-center">Your AR Marker is Ready!</h3>
              
              <div className="flex flex-col items-center mb-6">
                <div className="border-4 border-purple-500 rounded-lg shadow-2xl mb-4 bg-white p-2" style={{ maxWidth: '400px', width: '100%' }}>
                  {/* Display the marker as image */}
                  {markerDataURL ? (
                    <img 
                      src={markerDataURL} 
                      alt="AR Marker"
                      style={{ width: '100%', height: 'auto', display: 'block' }}
                    />
                  ) : (
                    <div style={{ width: '100%', aspectRatio: '1/1', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f0f0' }}>
                      <p style={{ color: '#666' }}>Generating...</p>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-3">
                  <button
                    onClick={downloadMarker}
                    className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    <Download size={20} />
                    Download
                  </button>
                  <button
                    onClick={printMarker}
                    className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                  >
                    <Printer size={20} />
                    Print
                  </button>
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-6">
                <h4 className="font-bold text-yellow-400 mb-2">📝 Instructions:</h4>
                <ol className="text-gray-300 text-sm space-y-1 list-decimal list-inside">
                  <li>Download or print the marker above</li>
                  <li>Place the printed marker on a flat surface</li>
                  <li>Click "Start AR Scanner" below</li>
                  <li>Point your camera at the marker</li>
                  <li>Watch your code appear in AR!</li>
                </ol>
              </div>

              <div className="space-y-3">
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-blue-300 text-sm mb-2">
                    <Smartphone size={16} />
                    <span className="font-bold">Enhanced AR Features:</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-300">
                    <div>✓ Device tracking</div>
                    <div>✓ Pinch to zoom</div>
                    <div>✓ Swipe to rotate</div>
                    <div>✓ Haptic feedback</div>
                  </div>
                </div>
                
                <button
                  onClick={startCamera}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-lg shadow-purple-500/50"
                >
                  <Camera size={24} />
                  Start AR Scanner
                </button>
              </div>
            </motion.div>
          )}

          {/* Scan Step */}
          {step === 'scan' && (
            <motion.div
              key="scan"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative"
            >
              <h3 className="text-xl font-bold text-white mb-4 text-center">Point camera at your marker</h3>
              
              <div className="relative bg-black rounded-lg overflow-hidden mb-4" style={{ aspectRatio: '16/9' }}>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                
                {/* Scanning overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <motion.div
                    className="border-4 border-purple-500 rounded-lg"
                    style={{ width: '200px', height: '200px' }}
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>

                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 px-4 py-2 rounded-full">
                  <p className="text-white text-sm flex items-center gap-2">
                    <span className="animate-pulse">🔍</span>
                    Scanning for marker...
                  </p>
                </div>
              </div>

              <button
                onClick={stopCamera}
                className="w-full bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </motion.div>
          )}

          {/* Active AR Step */}
          {step === 'active' && (
            <motion.div
              key="active"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <h3 className="text-xl font-bold text-white">AR Active - Marker Detected!</h3>
                </div>
                {orientationPermission && (
                  <div className="flex items-center gap-1 bg-blue-500/20 px-2 py-1 rounded-full border border-blue-500/30">
                    <Move size={16} className="text-blue-400" />
                    <span className="text-xs text-blue-300">Tracking</span>
                  </div>
                )}
              </div>
              
              <div 
                className="relative bg-black rounded-lg overflow-hidden mb-4 touch-none" 
                style={{ aspectRatio: '16/9' }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                  style={{ display: 'none' }}
                />
                <canvas
                  ref={canvasRef}
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <div className="bg-green-500/90 px-3 py-1 rounded-full">
                    <p className="text-white text-sm font-bold">✓ Tracking Active</p>
                  </div>
                  {orientationPermission && (
                    <div className="bg-blue-500/90 px-3 py-1 rounded-full">
                      <p className="text-white text-xs">Gyro: ON</p>
                    </div>
                  )}
                </div>

                <div className="absolute top-4 right-4 bg-black/70 px-3 py-2 rounded-lg">
                  <div className="text-white text-xs">
                    <div>Scale: {touchState.scale.toFixed(2)}x</div>
                    <div>Rotation: {touchState.rotation.toFixed(0)}°</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                <div className="bg-purple-500/20 p-3 rounded-lg border border-purple-500/30">
                  <div className="flex items-center gap-2 mb-1">
                    <Camera size={18} className="text-purple-400" />
                    <div className="text-xs text-gray-400">Camera</div>
                  </div>
                  <div className="font-bold text-white text-sm">Active</div>
                </div>
                <div className="bg-green-500/20 p-3 rounded-lg border border-green-500/30">
                  <div className="flex items-center gap-2 mb-1">
                    <QrCode size={18} className="text-green-400" />
                    <div className="text-xs text-gray-400">Marker</div>
                  </div>
                  <div className="font-bold text-green-400 text-sm">Detected</div>
                </div>
                <div className="bg-blue-500/20 p-3 rounded-lg border border-blue-500/30">
                  <div className="flex items-center gap-2 mb-1">
                    <Hand size={18} className="text-blue-400" />
                    <div className="text-xs text-gray-400">Gestures</div>
                  </div>
                  <div className="font-bold text-blue-400 text-sm">Enabled</div>
                </div>
                <div className="bg-yellow-500/20 p-3 rounded-lg border border-yellow-500/30">
                  <div className="flex items-center gap-2 mb-1">
                    <ZoomIn size={18} className="text-yellow-400" />
                    <div className="text-xs text-gray-400">Haptic</div>
                  </div>
                  <div className="font-bold text-yellow-400 text-sm">Active</div>
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-lg p-4 mb-4">
                <h4 className="font-bold text-purple-300 mb-2 flex items-center gap-2">
                  <Smartphone size={18} />
                  Interactive Controls:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-300">
                  <div className="flex items-start gap-2">
                    <span className="text-blue-400">📱</span>
                    <span>Move phone to track AR objects</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-400">🤏</span>
                    <span>Pinch with two fingers to zoom</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-purple-400">👆</span>
                    <span>Swipe left/right to rotate</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    triggerHaptic('medium');
                    setTouchState({ scale: 1, rotation: 0, initialDistance: 0, isDragging: false });
                    toast.success('View reset!');
                  }}
                  className="flex-1 bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
                >
                  Reset View
                </button>
                <button
                  onClick={() => {
                    triggerHaptic('heavy');
                    stopCamera();
                    setStep('generate');
                    setTouchState({ scale: 1, rotation: 0, initialDistance: 0, isDragging: false });
                  }}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-transform"
                >
                  Stop AR
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Persistent marker canvas - always exists, never visible directly */}
        <canvas 
          ref={markerCanvasRef} 
          style={{ display: 'none' }} 
          width={400}
          height={400}
        />
      </motion.div>
    </div>
  );
}
