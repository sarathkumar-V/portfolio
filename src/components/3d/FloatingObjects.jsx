import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';

// Floating Geometric Crystal for About Section
export default function FloatingObjects() {
  const crystalRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (crystalRef.current) {
      crystalRef.current.rotation.y += 0.01;
      crystalRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= 0.008;
      ringRef.current.rotation.x += 0.005;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 4, 3]} intensity={2.5} color="#00d9ff" />
      <pointLight position={[-3, -3, 2]} intensity={2} color="#6366f1" />

      <Sparkles count={30} scale={4} size={2} color="#00d9ff" opacity={0.6} />

      <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.5}>
        <group>
          {/* Main 3D Gem / Polyhedron */}
          <mesh ref={crystalRef}>
            <octahedronGeometry args={[1.3, 0]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive="#00d9ff"
              emissiveIntensity={0.3}
              roughness={0.1}
              metalness={0.9}
              envMapIntensity={1.5}
            />
          </mesh>

          {/* Wireframe overlay */}
          <mesh>
            <octahedronGeometry args={[1.35, 0]} />
            <meshBasicMaterial color="#00d9ff" wireframe transparent opacity={0.4} />
          </mesh>

          {/* Orbiting Gyro Ring */}
          <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
            <torusGeometry args={[1.9, 0.02, 16, 48]} />
            <meshStandardMaterial
              color="#6366f1"
              emissive="#6366f1"
              emissiveIntensity={0.8}
            />
          </mesh>
        </group>
      </Float>
    </>
  );
}
