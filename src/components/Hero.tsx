'use client';

import { motion } from 'framer-motion';
import { Code, Film } from 'lucide-react';

export default function Hero() {
  const nameLetters = "PURVANSH".split("");

  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const letterVariants = {
    initial: { opacity: 0, y: 80, rotateX: -90 },
    animate: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1] as const,
      },
    },
  };

  return (
    <section 
      id="home"
      className="relative w-full h-[100svh] flex flex-col justify-center items-center overflow-hidden bg-black px-6"
    >
      {/* Background Interactive Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[35vw] h-[35vw] bg-accent-blue/15 rounded-full filter blur-[100px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-accent-purple/15 rounded-full filter blur-[90px] animate-pulse-slow pointer-events-none" style={{ animationDelay: '2s' }} />

      {/* Cyberpunk Grid Background Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), 
                          linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
        backgroundPosition: 'center center'
      }} />

      {/* Behind Logo Backdrop Text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] overflow-hidden pointer-events-none z-0 font-syne select-none">
        <div className="whitespace-nowrap text-[32vw] font-black uppercase tracking-tighter w-[200%] leading-none text-center">
          FILMMAKER AI IOT CREATIVE
        </div>
      </div>

      {/* Top Taglines */}
      <div className="absolute top-28 w-full max-w-7xl flex justify-between items-center text-[9px] md:text-xs font-bold tracking-[0.2em] uppercase opacity-50 px-6 z-10 font-mono">
        <motion.span 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          PORTFOLIO 2026
        </motion.span>
        <motion.span 
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          SRM AP UNIVERSITY, INDIA
        </motion.span>
      </div>

      {/* Main Hero Header Layout */}
      <div className="relative flex flex-col items-center z-10 w-full max-w-5xl mx-auto -translate-y-4">
        
        {/* Name Grid Layout */}
        <div className="relative">
          {/* HUGE Name PURVANSH */}
          <motion.div 
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="flex justify-center gap-1 sm:gap-2 md:gap-4 overflow-visible py-4 px-4 font-syne"
          >
            {nameLetters.map((letter, idx) => (
              <motion.span
                key={idx}
                variants={letterVariants}
                className="text-[11vw] sm:text-[10vw] md:text-[9.5vw] font-extrabold uppercase tracking-tighter leading-none inline-block hover:opacity-40 transition-opacity duration-300"
                data-cursor="hello"
              >
                {letter}
              </motion.span>
            ))}
          </motion.div>

          {/* Floating script font signature "Naradasu" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10, y: 20 }}
            animate={{ opacity: 1, scale: 1, rotate: -6, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, type: 'spring' }}
            className="absolute -bottom-6 right-6 sm:-bottom-8 sm:right-12 md:-bottom-10 md:right-16 z-20 pointer-events-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] font-caveat text-accent-purple text-5xl sm:text-7xl md:text-8xl"
          >
            Naradasu
          </motion.div>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-14 max-md:mt-12 text-[10px] sm:text-xs md:text-sm font-light tracking-[0.25em] uppercase text-center max-w-md px-6 text-white/70 font-mono"
        >
          Building Technology & Cinematic Experiences
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 mt-10 justify-center items-center z-20"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-8 py-3 bg-white text-black font-mono text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-accent-blue hover:text-white transition-all duration-300 border border-white"
            data-cursor="true"
          >
            <Code className="w-3.5 h-3.5" />
            Explore My Work
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-8 py-3 bg-transparent text-white font-mono text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-white/5 transition-all duration-300 border border-white/10"
            data-cursor="true"
          >
            <Film className="w-3.5 h-3.5" />
            Contact Me
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2.0, duration: 0.8 }}
        className="absolute bottom-12 flex flex-col items-center gap-2 pointer-events-none"
      >
        <div className="w-[1px] h-10 bg-white/40 origin-top animate-pulse" />
        <span className="text-[7px] md:text-[8px] font-bold font-mono uppercase tracking-[0.3em] opacity-50">SCROLL DOWN</span>
      </motion.div>

    </section>
  );
}
