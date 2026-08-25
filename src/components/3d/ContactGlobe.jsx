import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// 3D Glowing Particle Globe
export default function ContactGlobe() {
  const pointsRef = useRef();
  const globeGroupRef = useRef();

  const [positions, colors] = useMemo(() => {
    const count = 350;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const color1 = new THREE.Color('#00d9ff');
    const color2 = new THREE.Color('#6366f1');

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const radius = 2.4 + (Math.random() - 0.5) * 0.15;

      pos[i * 3] = radius * Math.cos(theta) * Math.sin(phi);
      pos[i * 3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const mixed = color1.clone().lerp(color2, Math.random());
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return [pos, col];
  }, []);

  useFrame((state) => {
    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.y += 0.003;
      globeGroupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.4) * 0.1;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} intensity={2} color="#00d9ff" />
      <pointLight position={[-3, -3, -2]} intensity={2} color="#6366f1" />

      <Sparkles count={40} scale={6} size={2} color="#00d9ff" opacity={0.6} />

      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.3}>
        <group ref={globeGroupRef}>
          {/* Inner Glowing Wireframe Sphere */}
          <mesh>
            <sphereGeometry args={[2.1, 24, 24]} />
            <meshStandardMaterial
              color="#1e1b4b"
              emissive="#312e81"
              emissiveIntensity={0.6}
              wireframe
              transparent
              opacity={0.35}
            />
          </mesh>

          {/* Core glow */}
          <mesh>
            <sphereGeometry args={[1.2, 16, 16]} />
            <meshStandardMaterial
              color="#00d9ff"
              emissive="#00d9ff"
              emissiveIntensity={0.4}
              transparent
              opacity={0.3}
            />
          </mesh>

          {/* Particle Surface Points */}
          <points ref={pointsRef}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={positions.length / 3}
                array={positions}
                itemSize={3}
              />
              <bufferAttribute
                attach="attributes-color"
                count={colors.length / 3}
                array={colors}
                itemSize={3}
              />
            </bufferGeometry>
            <pointsMaterial
              size={0.06}
              vertexColors
              transparent
              opacity={0.85}
              blending={THREE.AdditiveBlending}
            />
          </points>

          {/* Equatorial Orbit Rings */}
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[2.7, 0.015, 16, 64]} />
            <meshBasicMaterial color="#00d9ff" transparent opacity={0.4} />
          </mesh>
        </group>
      </Float>
    </>
  );
}
