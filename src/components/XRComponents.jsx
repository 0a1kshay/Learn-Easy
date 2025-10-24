import { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { XR, createXRStore } from '@react-three/xr';
import { Text, OrbitControls } from '@react-three/drei';
import PropTypes from 'prop-types';
import XRErrorBoundary from './XRErrorBoundary.jsx';

/**
 * WebXR AR/MR Hook - Detects XR support and manages session
 */
export const useXRSupport = () => {
  const [isARSupported, setIsARSupported] = useState(false);
  const [isVRSupported, setIsVRSupported] = useState(false);

  useEffect(() => {
    if ('xr' in navigator) {
      navigator.xr.isSessionSupported('immersive-ar').then((supported) => {
        setIsARSupported(supported);
      }).catch(() => setIsARSupported(false));
      
      navigator.xr.isSessionSupported('immersive-vr').then((supported) => {
        setIsVRSupported(supported);
      }).catch(() => setIsVRSupported(false));
    }
  }, []);

  return { isARSupported, isVRSupported };
};

/**
 * AR Code Visualization Component
 * Displays code elements in augmented reality
 */
export const ARCodeVisualization = ({ codeElements, executionOutput }) => {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />
      
      {/* Code Elements in 3D Space */}
      {codeElements.variables.map((variable, index) => (
        <group key={`var-${index}`} position={[index * 0.3 - 0.5, 1.5, -1]}>
          <mesh>
            <sphereGeometry args={[0.1, 32, 32]} />
            <meshStandardMaterial color="#4ade80" emissive="#22c55e" emissiveIntensity={0.5} />
          </mesh>
          <Text
            position={[0, 0.2, 0]}
            fontSize={0.05}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            {variable.name}
          </Text>
        </group>
      ))}
      
      {/* Loops */}
      {codeElements.loops.map((loop, index) => (
        <group key={`loop-${index}`} position={[index * 0.4 - 0.3, 1.2, -1.2]}>
          <mesh rotation={[0, 0, Math.PI / 4]}>
            <torusGeometry args={[0.1, 0.03, 16, 32]} />
            <meshStandardMaterial color="#3b82f6" emissive="#2563eb" emissiveIntensity={0.5} />
          </mesh>
        </group>
      ))}
      
      {/* Functions */}
      {codeElements.functions.map((func, index) => (
        <group key={`func-${index}`} position={[index * 0.5, 0.9, -1]}>
          <mesh>
            <boxGeometry args={[0.15, 0.15, 0.05]} />
            <meshStandardMaterial color="#8b5cf6" emissive="#7c3aed" emissiveIntensity={0.5} />
          </mesh>
          <Text
            position={[0, -0.15, 0]}
            fontSize={0.04}
            color="#ffffff"
            anchorX="center"
            anchorY="top"
          >
            {func.name}
          </Text>
        </group>
      ))}
      
      {/* Output Display */}
      {executionOutput && (
        <group position={[0, 0.5, -1]}>
          <mesh>
            <planeGeometry args={[0.6, 0.3]} />
            <meshBasicMaterial color="#0f172a" opacity={0.9} transparent />
          </mesh>
          <Text
            position={[0, 0, 0.01]}
            fontSize={0.04}
            color="#00ff41"
            anchorX="center"
            anchorY="middle"
            maxWidth={0.55}
          >
            {executionOutput}
          </Text>
        </group>
      )}
    </>
  );
};

/**
 * XR Canvas Wrapper
 * Provides AR/VR context for immersive experiences
 */

export const XRCanvas = ({ children, mode = 'AR' }) => {
  return (
    <XRErrorBoundary>
      <Canvas
        camera={{ position: [0, 1.6, 3], fov: 50 }}
        gl={{ 
          antialias: true,
          alpha: true,
        }}
        style={{ 
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          touchAction: 'none'
        }}
      >
        <XR>
          {children}
          {mode === 'desktop' && <OrbitControls />}
        </XR>
      </Canvas>
    </XRErrorBoundary>
  );
};

ARCodeVisualization.propTypes = {
  codeElements: PropTypes.shape({
    variables: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
    })).isRequired,
    loops: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string,
    })).isRequired,
    functions: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
    })).isRequired,
  }).isRequired,
  executionOutput: PropTypes.string,
};

XRCanvas.propTypes = {
  children: PropTypes.node.isRequired,
  mode: PropTypes.oneOf(['AR', 'VR', 'desktop']),
};

XRCanvas.defaultProps = {
  mode: 'AR',
};
