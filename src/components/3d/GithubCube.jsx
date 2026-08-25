import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';

export default function GithubCube() {
  const cubeRef = useRef();
  const innerRef = useRef();

  useFrame((state, delta) => {
    if (cubeRef.current) {
      cubeRef.current.rotation.x += 0.008;
      cubeRef.current.rotation.y += 0.012;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x -= 0.015;
      innerRef.current.rotation.z += 0.01;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 3]} intensity={2} color="#00d9ff" />
      <pointLight position={[-3, -3, 2]} intensity={2} color="#6366f1" />

      <Sparkles count={25} scale={4} size={2} color="#00d9ff" opacity={0.6} />

      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.5}>
        {/* Outer Wireframe Hologram Cube */}
        <mesh ref={cubeRef}>
          <boxGeometry args={[2.2, 2.2, 2.2]} />
          <meshStandardMaterial
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={0.4}
            wireframe
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Inner Octahedron Core */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[1.1, 0]} />
          <meshStandardMaterial
            color="#6366f1"
            emissive="#4f46e5"
            emissiveIntensity={0.8}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {/* Corner Nodes */}
        {[
          [-1.1, -1.1, -1.1],
          [1.1, -1.1, -1.1],
          [-1.1, 1.1, -1.1],
          [1.1, 1.1, -1.1],
          [-1.1, -1.1, 1.1],
          [1.1, -1.1, 1.1],
          [-1.1, 1.1, 1.1],
          [1.1, 1.1, 1.1]
        ].map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshBasicMaterial color="#00d9ff" />
          </mesh>
        ))}
      </Float>
    </>
  );
}
