import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.warn('3D Canvas error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="w-full h-full flex items-center justify-center p-6 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-white/5">
          <div className="space-y-2">
            <div className="w-12 h-12 mx-auto rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              ⚡
            </div>
            <p className="text-sm font-medium text-slate-300">Interactive 3D Experience</p>
            <p className="text-xs text-slate-500">MERN Stack Architecture & Design</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function CanvasContainer({
  children,
  className = "w-full h-full",
  camera = { position: [0, 0, 5], fov: 45 },
  fallback = null,
  ...canvasProps
}) {
  return (
    <div className={`relative ${className}`}>
      <ErrorBoundary fallback={fallback}>
        <Canvas
          camera={camera}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
          }}
          className="canvas-wrapper"
          {...canvasProps}
        >
          <Suspense fallback={null}>
            {children}
          </Suspense>
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}
