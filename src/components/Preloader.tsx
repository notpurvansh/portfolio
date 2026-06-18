'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const bootLogs = [
  "INITIALIZING SECURE PORTFOLIO SHELL...",
  "ESTABLISHING HANDSHAKE WITH SRM AP NODE...",
  "ACTIVATING INTELLECTUAL ESP32 IoT RIGS...",
  "CONNECTING BINSYNC REALTIME DATABASE...",
  "SYNCHRONIZING DESKTOP MONITOR LIGHTS...",
  "LOADING ZERO LEFTOVERS AI CLOUD MODEL...",
  "BOOTING DAVINCI CINEMATIC PLAYBACK RENDERER...",
  "CALIBRATING PHOTOGRAPHY ARCHIVE MATRICES...",
  "ESTABLISHING ULTRA-LOW LATENCY PORTFOLIO PORTS...",
  "SYSTEM STATUS: ONLINE. DEPLOYING INTERFACE..."
];

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [currentLogIdx, setCurrentLogIdx] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Prevent body scroll during preload
    document.body.style.overflow = 'hidden';

    // Increment progress counter
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Random increments for authentic loader feel
        const step = Math.floor(Math.random() * 8) + 2;
        return Math.min(prev + step, 100);
      });
    }, 80);

    return () => {
      clearInterval(progressInterval);
      document.body.style.overflow = 'unset';
    };
  }, []);

  // Update console logs as progress increases
  useEffect(() => {
    const logStep = Math.floor(100 / bootLogs.length);
    const expectedIdx = Math.min(Math.floor(progress / logStep), bootLogs.length - 1);
    if (expectedIdx > currentLogIdx) {
      setCurrentLogIdx(expectedIdx);
    }
    
    if (progress === 100) {
      const timeout = setTimeout(() => {
        setIsDone(true);
        // Re-enable scrolling after page wipes
        document.body.style.overflow = 'unset';
      }, 600);
      return () => clearTimeout(timeout);
    }
  }, [progress, currentLogIdx]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ clipPath: "circle(150% at 50% 50%)" }}
          exit={{ 
            clipPath: "circle(0% at 50% 50%)",
            transition: { duration: 1.0, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[99999] bg-white text-black flex flex-col items-center justify-center font-mono select-none"
        >
          <div className="w-full max-w-4xl px-6 md:px-10 flex flex-col justify-between h-[80vh] md:h-[60vh]">
            
            {/* Header Telemetry */}
            <div className="w-full flex justify-between items-end border-b border-black/15 pb-4">
              <span className="text-[10px] md:text-xs font-bold tracking-widest opacity-60">SYSTEM STATUS: LOADING</span>
              <span className="text-[10px] md:text-xs font-bold tracking-widest opacity-60">V.2.0.6</span>
            </div>

            {/* Middle Display */}
            <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center my-10 md:my-16 gap-8">
              <div className="text-xs md:text-sm font-bold uppercase tracking-wider md:w-[60%] min-h-[48px] text-black/80 flex flex-col gap-1">
                <span className="opacity-40">CONSOLE_LOG://</span>
                <motion.span
                  key={currentLogIdx}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-medium text-[11px] md:text-xs tracking-wide text-black"
                >
                  &gt; {bootLogs[currentLogIdx]}
                </motion.span>
              </div>
              <div className="text-7xl md:text-[8vw] font-black tracking-tighter leading-none font-sans flex items-end">
                <span>{progress}</span>
                <span className="text-2xl md:text-3xl font-bold ml-1 mb-2 opacity-50">%</span>
              </div>
            </div>

            {/* Bottom Progress Bar */}
            <div className="w-full">
              <div className="w-full h-[3px] bg-black/10 relative overflow-hidden rounded-full">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-black"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
              <div className="flex justify-between items-center mt-3 text-[9px] md:text-[10px] tracking-widest opacity-40 font-bold uppercase">
                <span>MEM_SYNC_OK</span>
                <span>SECURE_SHELL_CONNECTED</span>
              </div>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
