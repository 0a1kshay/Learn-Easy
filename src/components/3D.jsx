import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Text3D, Center, MeshDistortMaterial, Sphere, useGLTF, Text, Torus, RoundedBox, Html } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

/**
 * Advanced 3D Robot Model with Cursor Tracking
 * Using custom GLB model
 */
const FuturisticRobot = ({ mousePosition }) => {
  const groupRef = useRef();
  const modelRef = useRef();
  
  // Load the GLB model from public folder
  const { scene } = useGLTF('/robot_playground.glb');
  
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    
    // Smooth floating animation
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.6) * 0.4;
      groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.1;
    }
    
    // Model follows cursor with smooth lerp
    if (modelRef.current && mousePosition) {
      const targetRotationX = mousePosition.y * 0.3;
      const targetRotationY = mousePosition.x * 0.5;
      
      modelRef.current.rotation.x = THREE.MathUtils.lerp(
        modelRef.current.rotation.x,
        targetRotationX,
        0.05
      );
      modelRef.current.rotation.y = THREE.MathUtils.lerp(
        modelRef.current.rotation.y,
        targetRotationY,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={modelRef}>
        <primitive 
          object={scene.clone()} 
          scale={2.5}
          position={[0, -1, 0]}
        />
      </group>
      
      {/* Additional dramatic lighting for the model */}
      <pointLight position={[2, 3, 2]} intensity={1.5} color="#00f3ff" />
      <pointLight position={[-2, 3, -2]} intensity={1.5} color="#ec4899" />
    </group>
  );
};

/**
 * Hero 3D Scene Component with Mouse Tracking
 */
export const Hero3DScene = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse position to -1 to 1 range
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="w-full h-[500px] md:h-[600px] cursor-crosshair">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={50} />
        
        {/* Enhanced Dramatic Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#6366f1" castShadow />
        <pointLight position={[-10, 5, -10]} intensity={1.5} color="#ec4899" />
        <spotLight 
          position={[0, 10, 5]} 
          angle={0.4} 
          intensity={2} 
          color="#00f3ff" 
          castShadow
          penumbra={0.5}
        />
        <spotLight 
          position={[5, 5, 5]} 
          angle={0.3} 
          intensity={1} 
          color="#ff00ff"
        />
        
        {/* Rim Light */}
        <pointLight position={[0, -5, -5]} intensity={1} color="#b537f2" />
        
        {/* Futuristic Robot */}
        <FuturisticRobot mousePosition={mousePosition} />
        
        {/* Floating Particles */}
        <FloatingParticles />
        
        {/* Interactive Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={5}
          maxDistance={12}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.8}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};

/**
 * Floating Particles for Atmosphere
 */
const FloatingParticles = () => {
  const particlesRef = useRef();
  const particleCount = 50;
  
  const positions = new Float32Array(particleCount * 3);
  
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00f3ff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};

/**
 * Variable Visualization - Glowing sphere that stores values
 */
const VariableSphere = ({ position, name, value, color = '#4ade80', isActive }) => {
  const sphereRef = useRef();
  const glowRef = useRef();
  const baseY = useRef(position[1]);

  useFrame((state) => {
    if (sphereRef.current) {
      if (isActive) {
        // Pulsing animation
        const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 1;
        sphereRef.current.scale.setScalar(pulse);
        
        // Gentle floating
        sphereRef.current.position.y = baseY.current + Math.sin(state.clock.elapsedTime) * 0.2;
      } else {
        // Reset to base position when not active
        sphereRef.current.scale.setScalar(1);
        sphereRef.current.position.y = baseY.current;
      }
    }

    if (glowRef.current && isActive && glowRef.current.material) {
      // Glowing effect
      glowRef.current.material.opacity = Math.sin(state.clock.elapsedTime * 3) * 0.2 + 0.3;
    }
  });

  return (
    <group position={position}>
      <Sphere ref={sphereRef} args={[0.3, 32, 32]}>
        <meshStandardMaterial 
          color={color} 
          emissive={color}
          emissiveIntensity={isActive ? 0.5 : 0.2}
          metalness={0.8}
          roughness={0.2}
        />
      </Sphere>
      <Sphere ref={glowRef} args={[0.4, 32, 32]}>
        <meshBasicMaterial 
          color={color} 
          transparent 
          opacity={0.3}
          side={THREE.BackSide}
        />
      </Sphere>
      <Text 
        position={[0, 0.6, 0]} 
        fontSize={0.15} 
        color="white" 
        anchorX="center" 
        anchorY="middle"
        fillOpacity={1}
      >
        {name}
      </Text>
      <Text 
        position={[0, -0.6, 0]} 
        fontSize={0.12} 
        color="#94a3b8" 
        anchorX="center" 
        anchorY="middle"
        fillOpacity={1}
      >
        {value}
      </Text>
      {isActive && <pointLight color={color} intensity={1} distance={2} />}
    </group>
  );
};

/**
 * Loop Visualization - Circular conveyor belt with moving tokens
 */
const LoopConveyor = ({ position, type, isActive }) => {
  const torusRef = useRef();
  const tokenRefs = useRef([]);
  const numTokens = 5;

  useFrame((state) => {
    if (torusRef.current) {
      if (isActive) {
        torusRef.current.rotation.z += 0.02;
      }
    }

    if (isActive) {
      tokenRefs.current.forEach((token, index) => {
        if (token) {
          const angle = (state.clock.elapsedTime * 0.5 + (index / numTokens) * Math.PI * 2);
          const radius = 1;
          token.position.x = Math.cos(angle) * radius;
          token.position.y = Math.sin(angle) * radius;
          token.rotation.x = angle;
          token.rotation.y = angle * 0.5;
        }
      });
    }
  });

  return (
    <group position={position}>
      <Torus ref={torusRef} args={[1, 0.05, 16, 32]}>
        <meshStandardMaterial 
          color={isActive ? '#3b82f6' : '#475569'}
          emissive={isActive ? '#3b82f6' : '#000000'}
          emissiveIntensity={isActive ? 0.3 : 0}
          metalness={0.8}
          roughness={0.2}
        />
      </Torus>
      {Array.from({ length: numTokens }).map((_, index) => (
        <RoundedBox
          key={index}
          ref={(el) => (tokenRefs.current[index] = el)}
          args={[0.15, 0.15, 0.15]}
          radius={0.02}
        >
          <meshStandardMaterial 
            color="#60a5fa"
            emissive={isActive ? '#60a5fa' : '#000000'}
            emissiveIntensity={isActive ? 0.5 : 0}
          />
        </RoundedBox>
      ))}
      <Text 
        position={[0, -1.5, 0]} 
        fontSize={0.15} 
        color="white" 
        anchorX="center" 
        anchorY="middle"
        fillOpacity={1}
      >
        {type.toUpperCase()} LOOP
      </Text>
      {isActive && <pointLight color="#3b82f6" intensity={0.5} distance={3} />}
    </group>
  );
};

/**
 * Function Visualization - Portal with traveling execution token
 */
const FunctionPortal = ({ position, name, isActive }) => {
  const portalRef = useRef();
  const tokenRef = useRef();

  useFrame((state) => {
    if (portalRef.current && isActive) {
      portalRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }

    if (tokenRef.current && isActive) {
      const progress = (Math.sin(state.clock.elapsedTime * 0.8) + 1) / 2;
      tokenRef.current.position.z = (progress * 2) - 1;
      tokenRef.current.scale.setScalar(1 - Math.abs(tokenRef.current.position.z) * 0.3);
    }
  });

  return (
    <group position={position}>
      <Torus 
        ref={portalRef}
        args={[0.6, 0.03, 16, 32]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial 
          color={isActive ? '#a855f7' : '#6b21a8'}
          emissive="#a855f7"
          emissiveIntensity={isActive ? 0.8 : 0.2}
          transparent
          opacity={0.8}
        />
      </Torus>
      <Torus 
        args={[0.4, 0.02, 16, 32]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial 
          color="#c084fc"
          emissive="#c084fc"
          emissiveIntensity={isActive ? 0.6 : 0.1}
          transparent
          opacity={0.6}
        />
      </Torus>
      {isActive && (
        <RoundedBox
          ref={tokenRef}
          args={[0.2, 0.2, 0.2]}
          radius={0.02}
        >
          <meshStandardMaterial 
            color="#fbbf24"
            emissive="#fbbf24"
            emissiveIntensity={1}
            metalness={0.8}
            roughness={0.2}
          />
        </RoundedBox>
      )}
      <Text 
        position={[0, -1, 0]} 
        fontSize={0.15} 
        color="white" 
        anchorX="center" 
        anchorY="middle"
        fillOpacity={1}
      >
        {name}()
      </Text>
      {isActive && <pointLight color="#a855f7" intensity={1} distance={2.5} />}
    </group>
  );
};

/**
 * Print Statement - Floating terminal with appearing text
 */
const PrintTerminal = ({ position, content, isActive }) => {
  const terminalRef = useRef();
  const groupRef = useRef();
  const sparkRef = useRef();
  
  console.log('PrintTerminal props:', { position, content, isActive });

  useFrame((state) => {
    // Make terminal face the camera (billboard effect)
    if (groupRef.current) {
      groupRef.current.quaternion.copy(state.camera.quaternion);
    }
    
    if (terminalRef.current && isActive) {
      terminalRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }

    if (sparkRef.current && isActive) {
      const progress = ((state.clock.elapsedTime * 0.5) % 2) / 2;
      sparkRef.current.position.set(
        Math.sin(progress * Math.PI) * 0.5,
        progress * 1.5,
        0
      );
      sparkRef.current.scale.setScalar(1 - Math.abs(progress - 0.5) * 2);
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Terminal Frame - Dark border */}
      <RoundedBox
        ref={terminalRef}
        args={[3.0, 2.0, 0.1]}
        radius={0.05}
      >
        <meshStandardMaterial 
          color="#0f172a"
          metalness={0.6}
          roughness={0.3}
        />
      </RoundedBox>
      {/* Terminal Screen - Dark background */}
      <RoundedBox
        args={[2.8, 1.8, 0.08]}
        radius={0.03}
        position={[0, 0, 0.06]}
      >
        <meshStandardMaterial 
          color="#0f1419"
          emissive="#0a0e14"
          emissiveIntensity={0.5}
        />
      </RoundedBox>
      {/* Bright inner screen */}
      <mesh position={[0, 0, 0.11]}>
        <planeGeometry args={[2.6, 1.6]} />
        <meshBasicMaterial color="#0d1117" side={THREE.DoubleSide} />
      </mesh>
      {/* Output Text using HTML overlay - No shader issues! */}
      <Html
        position={[0, 0, 0.15]}
        center
        distanceFactor={5}
        transform
        sprite
        style={{
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        <div style={{
          background: 'transparent',
          color: '#00ff41',
          padding: '10px',
          fontSize: '14px',
          fontFamily: 'Consolas, Monaco, "Courier New", monospace',
          textAlign: 'left',
          minWidth: '260px',
          maxWidth: '320px',
          width: 'auto',
          lineHeight: '1.6',
          whiteSpace: 'pre-line',
          wordBreak: 'normal',
          display: 'block',
        }}>
          {content || '(no output)'}
        </div>
        <div style={{
          color: '#94a3b8',
          fontSize: '12px',
          fontFamily: 'sans-serif',
          textAlign: 'center',
          marginTop: '8px',
          whiteSpace: 'nowrap',
        }}>
          📟 Output
        </div>
      </Html>
      {isActive && (
        <Sphere ref={sparkRef} args={[0.05, 16, 16]} position={[0, 0, 0]}>
          <meshBasicMaterial 
            color="#fbbf24"
            emissive="#fbbf24"
            emissiveIntensity={2}
          />
        </Sphere>
      )}
      {isActive && <pointLight color="#10b981" intensity={1.0} distance={3} />}
    </group>
  );
};

/**
 * AR Lesson 3D Scene - Enhanced with Code-as-Animation
 */
export const ARLessonScene = ({ isRunning, lessonType = 'loops', codeElements = null, animationSequence = [], isFullscreen = false, executionOutput = '' }) => {
  const [currentStep, setCurrentStep] = useState(0);
  
  useEffect(() => {
    if (isRunning && animationSequence.length > 0) {
      setCurrentStep(0);
      
      // Progress through animation sequence
      const timers = animationSequence.map((step, index) => {
        return setTimeout(() => {
          setCurrentStep(index + 1);
        }, step.delay);
      });
      
      return () => timers.forEach(timer => clearTimeout(timer));
    } else {
      setCurrentStep(0);
    }
  }, [isRunning, animationSequence]);

  // Adjust camera position based on fullscreen
  const cameraPosition = isFullscreen ? [0, 4, 12] : [0, 3, 10];
  const gridSize = isFullscreen ? 16 : 12;

  return (
    <div className="w-full h-full min-h-[400px] rounded-2xl overflow-hidden glass">
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={cameraPosition} fov={isFullscreen ? 60 : 50} />
        
        {/* Enhanced Dramatic Lighting */}
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#6366f1" />
        <pointLight position={[-5, 5, -5]} intensity={1} color="#ec4899" />
        <pointLight position={[0, 8, 0]} intensity={0.8} color="#00f3ff" />
        <spotLight 
          position={[0, 10, 0]} 
          angle={0.6} 
          intensity={1} 
          color="#ffffff"
          castShadow
        />
        
        {/* Render Code Animations */}
        {codeElements && (
          codeElements.variables?.length > 0 || 
          codeElements.loops?.length > 0 || 
          codeElements.functions?.length > 0 || 
          codeElements.prints?.length > 0
        ) ? (
          <CodeAnimationScene 
            elements={codeElements} 
            sequence={animationSequence}
            currentStep={currentStep}
            isRunning={isRunning}
            isFullscreen={isFullscreen}
            executionOutput={executionOutput}
          />
        ) : (
          /* Show message when no code elements detected */
          <group>
            <Text
              position={[0, 0, 0]}
              fontSize={isFullscreen ? 0.4 : 0.3}
              color="#94a3b8"
              anchorX="center"
              anchorY="middle"
              maxWidth={isFullscreen ? 8 : 5}
              textAlign="center"
              fillOpacity={1}
            >
              Write code with variables, loops, functions,{'\n'}or print statements to see animations!
            </Text>
          </group>
        )}
        
        {/* Grid Helper */}
        <gridHelper args={[gridSize, gridSize, '#6366f1', '#222']} position={[0, -2, 0]} />
        
        {/* Controls with responsive settings */}
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          minDistance={isFullscreen ? 8 : 6}
          maxDistance={isFullscreen ? 25 : 18}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 1.5}
          enableDamping={true}
          dampingFactor={0.05}
          rotateSpeed={0.5}
          zoomSpeed={0.8}
        />
      </Canvas>
    </div>
  );
};

/**
 * Code Animation Scene - Renders all code element visualizations
 */
const CodeAnimationScene = ({ elements, sequence, currentStep, isRunning, isFullscreen = false, executionOutput = '' }) => {
  // Scale factor for fullscreen mode
  const scale = isFullscreen ? 1.3 : 1;
  const spacing = isFullscreen ? 1.3 : 1;

  return (
    <group>
      {/* Render Variables as Glowing Spheres */}
      {elements.variables?.map((variable, index) => {
        const animStep = sequence.find(s => s.type === 'variable' && s.data.name === variable.name);
        // Always show, but animate when active
        const isActive = isRunning && currentStep >= sequence.indexOf(animStep);
        const basePos = animStep?.position || [index * 2 - 4, 2, 0];
        const scaledPos = [basePos[0] * spacing, basePos[1], basePos[2]];
        
        return (
          <VariableSphere
            key={`var-${index}`}
            position={scaledPos}
            name={variable.name}
            value={String(variable.value).substring(0, 10)}
            color="#4ade80"
            isActive={isActive}
          />
        );
      })}
      
      {/* Render Loops as Circular Conveyors */}
      {elements.loops?.map((loop, index) => {
        const animStep = sequence.find(s => s.type === 'loop');
        // Always show, but animate when active
        const isActive = isRunning && currentStep >= sequence.indexOf(animStep);
        const basePos = animStep?.position || [0, 0, index * 3 - 3];
        const scaledPos = [basePos[0], basePos[1], basePos[2] * spacing];
        
        return (
          <LoopConveyor
            key={`loop-${index}`}
            position={scaledPos}
            type={loop.type}
            isActive={isActive}
          />
        );
      })}
      
      {/* Render Functions as Portals */}
      {elements.functions?.map((func, index) => {
        const animStep = sequence.find(s => s.type === 'function' && s.data.name === func.name);
        // Always show, but animate when active
        const isActive = isRunning && currentStep >= sequence.indexOf(animStep);
        const basePos = animStep?.position || [index * 3 - 3, 1, 3];
        const scaledPos = [basePos[0] * spacing, basePos[1], basePos[2]];
        
        return (
          <FunctionPortal
            key={`func-${index}`}
            position={scaledPos}
            name={func.name}
            isActive={isActive}
          />
        );
      })}
      
      {/* Render Print Statements as Floating Terminals */}
      {elements.prints?.map((print, index) => {
        const animStep = sequence.find(s => s.type === 'print');
        // Show terminal when running OR when we have execution output
        const isActive = isRunning && currentStep >= sequence.indexOf(animStep);
        const hasOutput = executionOutput && executionOutput.trim().length > 0;
        
        // Use actual execution output if available, otherwise show parsed content
        let displayContent = hasOutput
          ? executionOutput // Show actual output
          : print.content.replace(/['"]/g, '').substring(0, 30); // Show parsed content as preview
        
        // Limit to reasonable length for display
        if (displayContent.length > 200) {
          displayContent = displayContent.substring(0, 200) + '...';
        }
        
        // Position on the right side to avoid covering other elements
        const basePos = animStep?.position || [3.5, 0.5, -1];
        
        console.log('PrintTerminal render:', {
          index,
          isActive,
          hasOutput,
          executionOutput,
          displayContent,
          printContent: print.content
        });
        
        return (
          <PrintTerminal
            key={`print-${index}`}
            position={basePos}
            content={displayContent}
            isActive={isActive || hasOutput} // Show as active if we have output
          />
        );
      })}
    </group>
  );
};

/**
 * Rotating Code Symbol (for backgrounds)
 */
export const CodeSymbol = ({ symbol = '<>', position = [0, 0, 0] }) => {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <Center position={position}>
      <Text3D
        ref={meshRef}
        font="/fonts/helvetiker_regular.typeface.json"
        size={0.5}
        height={0.1}
      >
        {symbol}
        <meshStandardMaterial
          color="#6366f1"
          emissive="#6366f1"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </Text3D>
    </Center>
  );
};
