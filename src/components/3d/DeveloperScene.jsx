import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Sparkles, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

// 3D Laptop Component with Live Code Screen
function Laptop({ mousePos }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Subtle smooth tilt towards mouse cursor
      const targetRotX = 0.15 - (state.pointer.y * 0.25);
      const targetRotY = state.pointer.x * 0.35;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.3, 0]} scale={1.1}>
      {/* Laptop Base */}
      <mesh position={[0, -0.05, 0.1]}>
        <boxGeometry args={[3.2, 0.12, 2.2]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.85}
          roughness={0.2}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Trackpad */}
      <mesh position={[0, 0.015, 0.75]}>
        <planeGeometry args={[0.9, 0.6]} />
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>

      {/* Glowing Keyboard Area */}
      <mesh position={[0, 0.015, -0.1]}>
        <planeGeometry args={[2.8, 1.1]} />
        <meshStandardMaterial
          color="#090d16"
          roughness={0.8}
        />
      </mesh>

      {/* Keyboard Key Simulation Grid */}
      {Array.from({ length: 4 }).map((_, row) =>
        Array.from({ length: 12 }).map((_, col) => (
          <mesh
            key={`key-${row}-${col}`}
            position={[
              -1.25 + col * 0.228,
              0.025,
              -0.5 + row * 0.25
            ]}
          >
            <boxGeometry args={[0.18, 0.02, 0.18]} />
            <meshStandardMaterial
              color="#1e293b"
              emissive={row === 2 && (col === 4 || col === 5) ? '#00d9ff' : '#000000'}
              emissiveIntensity={row === 2 && (col === 4 || col === 5) ? 0.6 : 0}
              roughness={0.4}
            />
          </mesh>
        ))
      )}

      {/* Laptop Screen Lid & Display (Hinged at back) */}
      <group position={[0, 0.01, -0.98]} rotation={[-0.35, 0, 0]}>
        {/* Screen Outer Lid */}
        <mesh position={[0, 1.1, -0.04]}>
          <boxGeometry args={[3.2, 2.2, 0.08]} />
          <meshStandardMaterial
            color="#0b1120"
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>

        {/* Screen Bezel */}
        <mesh position={[0, 1.1, 0.001]}>
          <planeGeometry args={[3.1, 2.1]} />
          <meshStandardMaterial color="#030712" roughness={0.1} />
        </mesh>

        {/* Screen Display Inner Glow */}
        <mesh position={[0, 1.1, 0.003]}>
          <planeGeometry args={[2.9, 1.9]} />
          <meshStandardMaterial
            color="#050816"
            emissive="#00d9ff"
            emissiveIntensity={0.08}
            roughness={0.2}
          />
        </mesh>

        {/* Live Interactive Code Terminal on Laptop Screen */}
        <Html
          transform
          wrapperClass="laptop-screen-html"
          distanceFactor={1.55}
          position={[0, 1.1, 0.01]}
          style={{
            width: '460px',
            height: '300px',
            userSelect: 'none',
            pointerEvents: 'none'
          }}
        >
          <div className="w-[460px] h-[300px] bg-[#050816]/95 border border-cyan-500/30 rounded-lg p-3 text-[11.5px] font-mono text-slate-200 shadow-2xl flex flex-col justify-between overflow-hidden">
            {/* IDE Header */}
            <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[10px]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
                <span className="ml-2 text-cyan-400 font-semibold">sarathkumar.config.js</span>
              </div>
              <span className="text-slate-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30 text-[9px]">
                MERN Stack
              </span>
            </div>

            {/* Code Lines */}
            <div className="space-y-1 py-1 font-mono leading-relaxed">
              <div>
                <span className="text-purple-400">const</span>{' '}
                <span className="text-cyan-300 font-semibold">developer</span> = {'{'}
              </div>
              <div className="pl-4">
                <span className="text-slate-400">name:</span>{' '}
                <span className="text-emerald-300">"Sarathkumar V"</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">role:</span>{' '}
                <span className="text-emerald-300">"MERN Stack Developer"</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">stack:</span> [
                <span className="text-amber-300">"React"</span>,{' '}
                <span className="text-emerald-400">"Node.js"</span>,{' '}
                <span className="text-cyan-400">"Express"</span>,{' '}
                <span className="text-emerald-300">"MongoDB"</span>],
              </div>
              <div className="pl-4">
                <span className="text-slate-400">passion:</span>{' '}
                <span className="text-pink-400">"High-Performance Web Apps"</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">status:</span>{' '}
                <span className="text-cyan-300 bg-cyan-950/50 px-1 rounded border border-cyan-500/30">
                  "Available for Hire"
                </span>
              </div>
              <div>{'};'}</div>
              <div className="pt-1 text-slate-500 text-[10px] flex items-center gap-1.5">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Ready to build modern digital products.</span>
              </div>
            </div>

            {/* Terminal Status Bar */}
            <div className="pt-1.5 border-t border-white/5 flex items-center justify-between text-[9px] text-slate-400">
              <span className="text-emerald-400 flex items-center gap-1">
                ✓ Build Passing (v2.4)
              </span>
              <span className="text-cyan-400 font-medium">UTF-8 • JavaScript</span>
            </div>
          </div>
        </Html>
      </group>
    </group>
  );
}

// Orbiting Tech Token: React Logo
function ReactBadge({ angle = 0, radius = 2.4, speed = 0.8, yOffset = 0.5 }) {
  const ref = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + angle;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * (radius * 0.75);
    ref.current.position.y = yOffset + Math.sin(t * 2) * 0.25;
    ref.current.rotation.y += 0.02;
    ref.current.rotation.x += 0.01;
  });

  return (
    <group ref={ref}>
      {/* Central Core */}
      <mesh>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={0.8} />
      </mesh>
      {/* 3 Rings */}
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[0.38, 0.025, 16, 48]} />
        <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={0.6} />
      </mesh>
      <mesh rotation={[Math.PI / 3, Math.PI / 6, 0]}>
        <torusGeometry args={[0.38, 0.025, 16, 48]} />
        <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={0.6} />
      </mesh>
      <mesh rotation={[-Math.PI / 3, -Math.PI / 6, 0]}>
        <torusGeometry args={[0.38, 0.025, 16, 48]} />
        <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

// Orbiting Tech Token: Node.js Hex Prism
function NodeBadge({ angle = 1.3, radius = 2.5, speed = 0.7, yOffset = -0.4 }) {
  const ref = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + angle;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * (radius * 0.75);
    ref.current.position.y = yOffset + Math.cos(t * 2.2) * 0.2;
    ref.current.rotation.y += 0.025;
    ref.current.rotation.z += 0.01;
  });

  return (
    <group ref={ref}>
      <mesh>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 6]} />
        <meshStandardMaterial
          color="#22c55e"
          emissive="#16a34a"
          emissiveIntensity={0.6}
          roughness={0.3}
          metalness={0.5}
        />
      </mesh>
      <Html distanceFactor={1.2} position={[0, 0, 0.12]} transform>
        <div className="text-[10px] font-bold text-emerald-950 bg-emerald-300 px-1 py-0.5 rounded shadow">
          Node
        </div>
      </Html>
    </group>
  );
}

// Orbiting Tech Token: MongoDB Leaf/Pill
function MongoBadge({ angle = 2.6, radius = 2.6, speed = 0.65, yOffset = 0.8 }) {
  const ref = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + angle;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * (radius * 0.75);
    ref.current.position.y = yOffset + Math.sin(t * 1.8) * 0.22;
    ref.current.rotation.x += 0.015;
    ref.current.rotation.y += 0.02;
  });

  return (
    <group ref={ref}>
      <mesh scale={[0.25, 0.45, 0.25]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#10b981"
          emissive="#059669"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>
      <Html distanceFactor={1.2} position={[0, 0, 0.15]} transform>
        <div className="text-[9px] font-bold text-white bg-emerald-800/90 px-1 py-0.5 rounded border border-emerald-400/50">
          Mongo
        </div>
      </Html>
    </group>
  );
}

// Orbiting Tech Token: JavaScript Cube
function JSBadge({ angle = 3.9, radius = 2.3, speed = 0.75, yOffset = -0.6 }) {
  const ref = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + angle;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * (radius * 0.75);
    ref.current.position.y = yOffset + Math.sin(t * 2.5) * 0.18;
    ref.current.rotation.x += 0.02;
    ref.current.rotation.y += 0.02;
  });

  return (
    <group ref={ref}>
      <RoundedBox args={[0.38, 0.38, 0.38]} radius={0.06} smoothness={4}>
        <meshStandardMaterial
          color="#eab308"
          emissive="#ca8a04"
          emissiveIntensity={0.7}
          roughness={0.2}
          metalness={0.4}
        />
      </RoundedBox>
      <Html distanceFactor={1.2} position={[0, 0, 0.22]} transform>
        <div className="text-[11px] font-black text-black bg-yellow-400 px-1 py-0.5 rounded">
          JS
        </div>
      </Html>
    </group>
  );
}

// Orbiting Tech Token: GitHub Polyhedron
function GithubBadge({ angle = 5.2, radius = 2.7, speed = 0.6, yOffset = 0.2 }) {
  const ref = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + angle;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * (radius * 0.75);
    ref.current.position.y = yOffset + Math.cos(t * 1.5) * 0.2;
    ref.current.rotation.y += 0.015;
    ref.current.rotation.z += 0.02;
  });

  return (
    <group ref={ref}>
      <mesh>
        <icosahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#4f46e5"
          emissiveIntensity={0.7}
          roughness={0.2}
          metalness={0.7}
          wireframe={false}
        />
      </mesh>
      <Html distanceFactor={1.2} position={[0, 0, 0.18]} transform>
        <div className="text-[9px] font-bold text-white bg-indigo-900/90 px-1 py-0.5 rounded border border-indigo-400/50">
          Git
        </div>
      </Html>
    </group>
  );
}

// Main 3D Developer Scene Group
export default function DeveloperScene() {
  return (
    <>
      {/* Lighting Rig */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-4, 3, 2]} intensity={2.5} color="#00d9ff" distance={10} />
      <pointLight position={[4, -2, 2]} intensity={2} color="#6366f1" distance={10} />
      <pointLight position={[0, 2, -3]} intensity={1.5} color="#a855f7" distance={8} />

      {/* Floating Starfield Particles */}
      <Sparkles
        count={50}
        scale={6}
        size={2.5}
        speed={0.4}
        color="#00d9ff"
        opacity={0.7}
      />
      <Sparkles
        count={35}
        scale={7}
        size={2}
        speed={0.3}
        color="#6366f1"
        opacity={0.5}
      />

      {/* Floating 3D Laptop */}
      <Float
        speed={1.8}
        rotationIntensity={0.2}
        floatIntensity={0.4}
        floatingRange={[-0.1, 0.1]}
      >
        <Laptop />
      </Float>

      {/* Orbiting 3D Tech Tokens */}
      <ReactBadge />
      <NodeBadge />
      <MongoBadge />
      <JSBadge />
      <GithubBadge />
    </>
  );
}
