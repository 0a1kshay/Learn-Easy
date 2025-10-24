import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, useGLTF, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Animated Background Robot - Immersive 3D Overlay
 * Uses the robot_playground.glb model as an ambient background element
 */
const BackgroundRobot = ({ mousePosition }) => {
  const groupRef = useRef();
  const modelRef = useRef();
  
  // Load the GLB model
  const { scene } = useGLTF('/robot_playground.glb');
  
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    
    // Gentle floating animation
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.3) * 0.5;
      groupRef.current.rotation.y = Math.sin(t * 0.1) * 0.2;
    }
    
    // Subtle mouse tracking
    if (modelRef.current && mousePosition) {
      const targetRotationX = mousePosition.y * 0.15;
      const targetRotationY = mousePosition.x * 0.15;
      
      modelRef.current.rotation.x = THREE.MathUtils.lerp(
        modelRef.current.rotation.x,
        targetRotationX,
        0.02
      );
      modelRef.current.rotation.y = THREE.MathUtils.lerp(
        modelRef.current.rotation.y,
        targetRotationY,
        0.02
      );
    }
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.3}
      floatIntensity={0.5}
      floatingRange={[-0.5, 0.5]}
    >
      <group ref={groupRef} position={[0, 0, 0]}>
        <group ref={modelRef}>
          <primitive 
            object={scene.clone()} 
            scale={3}
            position={[0, -2, 0]}
          />
        </group>
        
        {/* Ambient lighting for the model */}
        <pointLight position={[3, 4, 3]} intensity={0.8} color="#00f3ff" distance={10} />
        <pointLight position={[-3, 4, -3]} intensity={0.8} color="#ec4899" distance={10} />
        <spotLight 
          position={[0, 8, 0]} 
          angle={0.6} 
          intensity={0.5} 
          color="#b537f2" 
          penumbra={1}
        />
      </group>
    </Float>
  );
};

/**
 * Atmospheric Particles
 */
const AtmosphericParticles = () => {
  const particlesRef = useRef();
  const particleCount = 100;
  
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  
  for (let i = 0; i < particleCount; i++) {
    // Spread particles across a larger volume
    positions[i * 3] = (Math.random() - 0.5) * 30;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    
    // Random colors
    const colorChoice = Math.floor(Math.random() * 3);
    if (colorChoice === 0) {
      colors[i * 3] = 0; colors[i * 3 + 1] = 0.95; colors[i * 3 + 2] = 1; // Cyan
    } else if (colorChoice === 1) {
      colors[i * 3] = 0.71; colors[i * 3 + 1] = 0.21; colors[i * 3 + 2] = 0.95; // Purple
    } else {
      colors[i * 3] = 0.93; colors[i * 3 + 1] = 0.28; colors[i * 3 + 2] = 0.6; // Pink
    }
  }

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.getElapsedTime() * 0.02;
      particlesRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.03) * 0.1;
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
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

/**
 * Geometric Background Elements
 */
const GeometricShapes = () => {
  const shapes = [
    { position: [-8, 4, -8], scale: 1.5, geometry: 'octahedron' },
    { position: [8, -3, -10], scale: 1.2, geometry: 'icosahedron' },
    { position: [-6, -4, -12], scale: 1, geometry: 'tetrahedron' },
    { position: [7, 5, -15], scale: 1.8, geometry: 'octahedron' },
  ];

  return (
    <>
      {shapes.map((shape, index) => (
        <Float
          key={index}
          speed={1 + index * 0.3}
          rotationIntensity={0.5 + index * 0.2}
          floatIntensity={0.5}
        >
          <mesh position={shape.position}>
            {shape.geometry === 'octahedron' && <octahedronGeometry args={[shape.scale]} />}
            {shape.geometry === 'icosahedron' && <icosahedronGeometry args={[shape.scale]} />}
            {shape.geometry === 'tetrahedron' && <tetrahedronGeometry args={[shape.scale]} />}
            <meshStandardMaterial
              color="#6366f1"
              transparent
              opacity={0.15}
              wireframe
              emissive="#6366f1"
              emissiveIntensity={0.3}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
};

/**
 * Immersive 3D Background Component
 * Full-screen background overlay with robot and atmospheric effects
 */
export const Background3D = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        className="w-full h-full"
        gl={{ 
          alpha: true, 
          antialias: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 12]} fov={60} />
        
        {/* Ambient Lighting */}
        <ambientLight intensity={0.2} />
        <directionalLight position={[10, 10, 5]} intensity={0.3} color="#ffffff" />
        <directionalLight position={[-10, -10, -5]} intensity={0.2} color="#b537f2" />
        
        {/* Fog for depth */}
        <fog attach="fog" args={['#0f0a1e', 10, 40]} />
        
        {/* Main Background Robot */}
        <BackgroundRobot mousePosition={mousePosition} />
        
        {/* Atmospheric Particles */}
        <AtmosphericParticles />
        
        {/* Geometric Shapes */}
        <GeometricShapes />
        
        {/* Subtle Auto-Rotate */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
          autoRotate
          autoRotateSpeed={0.2}
        />
      </Canvas>
      
      {/* Gradient Overlay for better content readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950/80 pointer-events-none" />
    </div>
  );
};

// Preload the model
useGLTF.preload('/robot_playground.glb');
