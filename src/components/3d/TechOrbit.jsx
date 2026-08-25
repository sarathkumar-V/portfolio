import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { orbitSkills } from '../../data/skills';
import TechIcon from '../TechIcon';

// Individual 3D Orbit Node
function OrbitNode({ skill, index, total, selectedId, onSelect }) {
  const nodeRef = useRef();
  const [hovered, setHovered] = useState(false);
  const isSelected = selectedId === skill.id;

  // Calculate Fibonacci sphere coordinate
  const position = useMemo(() => {
    const phi = Math.acos(-1 + (2 * index) / total);
    const theta = Math.sqrt(total * Math.PI) * phi;
    const radius = 2.7;
    return [
      radius * Math.cos(theta) * Math.sin(phi),
      radius * Math.sin(theta) * Math.sin(phi),
      radius * Math.cos(phi)
    ];
  }, [index, total]);

  useFrame((state) => {
    if (nodeRef.current) {
      if (hovered || isSelected) {
        nodeRef.current.scale.lerp(new THREE.Vector3(1.35, 1.35, 1.35), 0.1);
      } else {
        nodeRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
      }
    }
  });

  return (
    <group
      ref={nodeRef}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onSelect(skill);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(skill);
      }}
    >
      {/* Outer Glow Ring on Hover */}
      {(hovered || isSelected) && (
        <mesh>
          <ringGeometry args={[0.38, 0.45, 32]} />
          <meshBasicMaterial
            color={skill.color || '#00d9ff'}
            side={THREE.DoubleSide}
            transparent
            opacity={0.85}
          />
        </mesh>
      )}

      {/* Core Node Bead */}
      <mesh>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial
          color={skill.color || '#00d9ff'}
          emissive={skill.color || '#00d9ff'}
          emissiveIntensity={hovered || isSelected ? 0.9 : 0.4}
          roughness={0.2}
          metalness={0.7}
        />
      </mesh>

      {/* HTML Label on 3D Node */}
      <Html
        distanceFactor={4.5}
        center
        position={[0, 0.38, 0]}
        style={{
          pointerEvents: 'none',
          userSelect: 'none',
          transition: 'all 0.2s ease-out'
        }}
      >
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold whitespace-nowrap transition-all duration-300 border backdrop-blur-md shadow-lg ${
            hovered || isSelected
              ? 'bg-slate-900/95 text-white shadow-cyan-500/30 scale-110'
              : 'bg-slate-900/85 text-slate-200 border-white/10'
          }`}
          style={{
            borderColor: (hovered || isSelected) ? skill.color : undefined
          }}
        >
          <TechIcon name={skill.iconKey || skill.id} className="w-3.5 h-3.5 shrink-0" />
          <span>{skill.name}</span>
        </div>
      </Html>
    </group>
  );
}

// Center Core Nucleus
function CenterNucleus() {
  const nucleusRef = useRef();

  useFrame((state) => {
    if (nucleusRef.current) {
      nucleusRef.current.rotation.y += 0.005;
      nucleusRef.current.rotation.x += 0.003;
    }
  });

  return (
    <group ref={nucleusRef}>
      {/* Inner Glowing Core */}
      <mesh>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#4f46e5"
          emissiveIntensity={0.6}
          roughness={0.2}
          wireframe
        />
      </mesh>

      {/* Center Hologram Sphere */}
      <mesh>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={0.8}
          roughness={0.1}
        />
      </mesh>

      {/* Orbit Rings */}
      <mesh rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.5, 0.015, 16, 64]} />
        <meshBasicMaterial color="#00d9ff" transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[-Math.PI / 4, Math.PI / 3, 0]}>
        <torusGeometry args={[1.7, 0.015, 16, 64]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

export default function TechOrbit({ selectedSkill, onSelectSkill }) {
  const orbitGroupRef = useRef();

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 4]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-4, 3, 2]} intensity={2.5} color="#00d9ff" />
      <pointLight position={[4, -3, -2]} intensity={2} color="#6366f1" />

      <Sparkles count={40} scale={6} size={2.5} speed={0.4} color="#00d9ff" opacity={0.5} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.8}
        rotateSpeed={0.6}
      />

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <group ref={orbitGroupRef}>
          <CenterNucleus />

          {orbitSkills.map((skill, index) => (
            <OrbitNode
              key={skill.id}
              skill={skill}
              index={index}
              total={orbitSkills.length}
              selectedId={selectedSkill?.id}
              onSelect={onSelectSkill}
            />
          ))}
        </group>
      </Float>
    </>
  );
}
