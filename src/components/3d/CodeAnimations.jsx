import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Sphere, Torus, RoundedBox, Trail } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Variable Visualization - Glowing sphere that stores values
 */
export const VariableSphere = ({ position, name, value, color = '#4ade80', isActive }) => {
  const sphereRef = useRef();
  const glowRef = useRef();

  useFrame((state) => {
    if (sphereRef.current && isActive) {
      // Pulsing animation
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 1;
      sphereRef.current.scale.setScalar(pulse);
      
      // Gentle floating
      sphereRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.2;
    }

    if (glowRef.current && isActive) {
      // Glowing effect
      glowRef.current.material.opacity = Math.sin(state.clock.elapsedTime * 3) * 0.2 + 0.3;
    }
  });

  return (
    <group position={position}>
      {/* Variable sphere */}
      <Sphere ref={sphereRef} args={[0.3, 32, 32]}>
        <meshStandardMaterial 
          color={color} 
          emissive={color}
          emissiveIntensity={isActive ? 0.5 : 0.2}
          metalness={0.8}
          roughness={0.2}
        />
      </Sphere>

      {/* Glow effect */}
      <Sphere ref={glowRef} args={[0.4, 32, 32]}>
        <meshBasicMaterial 
          color={color} 
          transparent 
          opacity={0.3}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Variable name label */}
      <Text
        position={[0, 0.6, 0]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="black"
      >
        {name}
      </Text>

      {/* Value label */}
      <Text
        position={[0, -0.6, 0]}
        fontSize={0.12}
        color="#94a3b8"
        anchorX="center"
        anchorY="middle"
      >
        {value}
      </Text>

      {/* Point light for glow */}
      {isActive && (
        <pointLight 
          color={color} 
          intensity={1} 
          distance={2}
        />
      )}
    </group>
  );
};

/**
 * Loop Visualization - Circular conveyor belt with moving tokens
 */
export const LoopConveyor = ({ position, type, isActive }) => {
  const torusRef = useRef();
  const tokenRefs = useRef([]);
  const numTokens = 5;

  useFrame((state) => {
    if (torusRef.current && isActive) {
      // Rotate the torus
      torusRef.current.rotation.z += 0.02;
    }

    // Move tokens around the circle
    if (isActive) {
      tokenRefs.current.forEach((token, index) => {
        if (token) {
          const angle = (state.clock.elapsedTime * 0.5 + (index / numTokens) * Math.PI * 2);
          const radius = 1;
          token.position.x = Math.cos(angle) * radius;
          token.position.y = Math.sin(angle) * radius;
          
          // Rotate tokens
          token.rotation.x = angle;
          token.rotation.y = angle * 0.5;
        }
      });
    }
  });

  return (
    <group position={position}>
      {/* Conveyor belt (torus) */}
      <Torus ref={torusRef} args={[1, 0.05, 16, 32]}>
        <meshStandardMaterial 
          color={isActive ? '#3b82f6' : '#475569'}
          emissive={isActive ? '#3b82f6' : '#000000'}
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.2}
        />
      </Torus>

      {/* Moving tokens */}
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
            emissiveIntensity={0.5}
          />
        </RoundedBox>
      ))}

      {/* Loop label */}
      <Text
        position={[0, -1.5, 0]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="black"
      >
        {type.toUpperCase()} LOOP
      </Text>

      {/* Light effect */}
      {isActive && (
        <pointLight 
          color="#3b82f6" 
          intensity={0.5} 
          distance={3}
        />
      )}
    </group>
  );
};

/**
 * Function Visualization - Portal with traveling execution token
 */
export const FunctionPortal = ({ position, name, isActive }) => {
  const portalRef = useRef();
  const tokenRef = useRef();
  const particlesRef = useRef();

  useFrame((state) => {
    if (portalRef.current && isActive) {
      // Rotate portal rings
      portalRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }

    if (tokenRef.current && isActive) {
      // Token travels through portal
      const progress = (Math.sin(state.clock.elapsedTime * 0.8) + 1) / 2;
      tokenRef.current.position.z = (progress * 2) - 1;
      tokenRef.current.scale.setScalar(1 - Math.abs(tokenRef.current.position.z) * 0.3);
    }
  });

  return (
    <group position={position}>
      {/* Portal ring 1 */}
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

      {/* Portal ring 2 (inner) */}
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

      {/* Execution token (cube traveling through) */}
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

      {/* Function name */}
      <Text
        position={[0, -1, 0]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="black"
      >
        {name}()
      </Text>

      {/* Portal light */}
      {isActive && (
        <pointLight 
          color="#a855f7" 
          intensity={1} 
          distance={2.5}
        />
      )}
    </group>
  );
};

/**
 * Print Statement - Floating terminal with appearing text
 */
export const PrintTerminal = ({ position, content, isActive }) => {
  const terminalRef = useRef();
  const textRef = useRef();
  const sparkRef = useRef();

  useFrame((state) => {
    if (terminalRef.current && isActive) {
      // Gentle floating
      terminalRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }

    if (sparkRef.current && isActive) {
      // Spark travels from code to terminal
      const progress = ((state.clock.elapsedTime * 0.5) % 2) / 2;
      sparkRef.current.position.set(
        Math.sin(progress * Math.PI) * 0.5,
        progress * 1.5,
        0
      );
      sparkRef.current.scale.setScalar(1 - Math.abs(progress - 0.5) * 2);
    }

    if (textRef.current && isActive) {
      // Text fade in
      const opacity = Math.min(state.clock.elapsedTime * 0.3, 1);
      textRef.current.material.opacity = opacity;
    }
  });

  return (
    <group position={position}>
      {/* Terminal screen */}
      <RoundedBox
        ref={terminalRef}
        args={[1.5, 1, 0.1]}
        radius={0.05}
      >
        <meshStandardMaterial 
          color="#1e293b"
          metalness={0.6}
          roughness={0.3}
        />
      </RoundedBox>

      {/* Terminal glow */}
      <RoundedBox
        args={[1.3, 0.8, 0.08]}
        radius={0.03}
        position={[0, 0, 0.06]}
      >
        <meshBasicMaterial 
          color={isActive ? '#22c55e' : '#334155'}
          transparent
          opacity={isActive ? 0.3 : 0.1}
        />
      </RoundedBox>

      {/* Print content text */}
      <Text
        ref={textRef}
        position={[0, 0, 0.07]}
        fontSize={0.12}
        color="#22c55e"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.2}
        textAlign="center"
        outlineWidth={0.01}
        outlineColor="black"
        transparent
        opacity={0}
      >
        {content}
      </Text>

      {/* Label */}
      <Text
        position={[0, 0.7, 0]}
        fontSize={0.1}
        color="#94a3b8"
        anchorX="center"
        anchorY="middle"
      >
        print()
      </Text>

      {/* Spark effect */}
      {isActive && (
        <Sphere ref={sparkRef} args={[0.05, 16, 16]} position={[0, 0, 0]}>
          <meshBasicMaterial 
            color="#fbbf24"
            emissive="#fbbf24"
            emissiveIntensity={2}
          />
        </Sphere>
      )}

      {/* Light effect */}
      {isActive && (
        <pointLight 
          color="#22c55e" 
          intensity={0.5} 
          distance={2}
        />
      )}
    </group>
  );
};
