import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Text3D, Center, MeshDistortMaterial, Sphere, useGLTF } from '@react-three/drei';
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
 * Animated Cubes for Loop Visualization (Lesson AR View)
 */
export const LoopCubes = ({ isAnimating = false, count = 5 }) => {
  const cubesRef = useRef([]);

  useFrame(({ clock }) => {
    if (!isAnimating) return;
    
    const t = clock.getElapsedTime();
    cubesRef.current.forEach((cube, i) => {
      if (cube) {
        const offset = i * 0.5;
        cube.position.x = Math.sin(t + offset) * 3;
        cube.rotation.y = t + offset;
        cube.rotation.x = t * 0.5 + offset;
      }
    });
  });

  return (
    <group>
      {[...Array(count)].map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (cubesRef.current[i] = el)}
          position={[i * 1.5 - (count * 1.5) / 2, 0, 0]}
        >
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshStandardMaterial
            color={`hsl(${(i * 360) / count}, 70%, 60%)`}
            emissive={`hsl(${(i * 360) / count}, 70%, 60%)`}
            emissiveIntensity={0.3}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>
      ))}
    </group>
  );
};

/**
 * AR Lesson 3D Scene
 */
export const ARLessonScene = ({ isRunning, lessonType = 'loops' }) => {
  return (
    <div className="w-full h-full min-h-[400px] rounded-2xl overflow-hidden glass">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 2, 8]} />
        
        {/* Lighting */}
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#6366f1" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#ec4899" />
        
        {/* Render based on lesson type */}
        {lessonType === 'loops' && <LoopCubes isAnimating={isRunning} count={5} />}
        
        {/* Grid Helper */}
        <gridHelper args={[10, 10, '#6366f1', '#333']} />
        
        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          minDistance={5}
          maxDistance={15}
        />
      </Canvas>
    </div>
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
