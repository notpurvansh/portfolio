'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [cursorText, setCursorText] = useState('');
  const [cursorMode, setCursorMode] = useState<'default' | 'hover' | 'text'>('default');
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 35, stiffness: 350, mass: 0.35 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Hide cursor if touch device
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const cursorAttr = target.closest('[data-cursor]');
      
      if (cursorAttr) {
        const value = cursorAttr.getAttribute('data-cursor');
        if (value && value !== 'true') {
          setCursorMode('text');
          setCursorText(value.toUpperCase());
        } else {
          setCursorMode('hover');
        }
      } else {
        setCursorMode('default');
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  // Render cursor options based on mode
  const variants = {
    default: {
      width: 8,
      height: 8,
      backgroundColor: '#0055ff',
      border: '0px solid rgba(0, 85, 255, 0)',
    },
    hover: {
      width: 48,
      height: 48,
      backgroundColor: 'transparent',
      border: '1px solid #0055ff',
      boxShadow: '0 0 15px rgba(0, 85, 255, 0.4)',
    },
    text: {
      width: 72,
      height: 72,
      backgroundColor: '#ffffff',
      border: '1px solid #ffffff',
      color: '#000000',
    }
  };

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[100000] rounded-full flex items-center justify-center -translate-x-1/2 -translate-y-1/2 mix-blend-difference hidden md:flex font-mono text-[9px] font-bold tracking-widest text-center"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={cursorMode}
      variants={variants}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
    >
      {cursorMode === 'text' && (
        <motion.span
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          className="uppercase"
        >
          {cursorText}
        </motion.span>
      )}
    </motion.div>
  );
}
