import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device
    if (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
      setIsTouchDevice(true);
      return;
    }

    const onMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor], input, textarea, [role="button"]');
      if (target) {
        setIsHovered(true);
        const customText = target.getAttribute('data-cursor');
        setCursorText(customText || '');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Small Glowing Center Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-cyan-400 rounded-full pointer-events-none z-[9999] shadow-[0_0_10px_#00d9ff]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovered ? 0 : 1,
          opacity: 1
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 350, mass: 0.1 }}
      />

      {/* Outer Follower Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] flex items-center justify-center rounded-full border border-cyan-400/60 bg-cyan-500/10 backdrop-blur-[1px]"
        animate={{
          x: mousePosition.x - (isHovered ? (cursorText ? 44 : 24) : 16),
          y: mousePosition.y - (isHovered ? (cursorText ? 44 : 24) : 16),
          width: isHovered ? (cursorText ? 88 : 48) : 32,
          height: isHovered ? (cursorText ? 88 : 48) : 32,
          borderColor: isHovered ? 'rgba(0, 217, 255, 0.8)' : 'rgba(0, 217, 255, 0.4)',
          backgroundColor: isHovered ? 'rgba(0, 217, 255, 0.15)' : 'rgba(0, 217, 255, 0.05)'
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 220, mass: 0.2 }}
      >
        {cursorText && (
          <span className="text-[10px] font-mono font-bold text-cyan-300 tracking-wider text-center uppercase px-1">
            {cursorText}
          </span>
        )}
      </motion.div>
    </>
  );
}
