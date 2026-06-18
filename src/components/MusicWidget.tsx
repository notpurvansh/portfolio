'use client';

import { useEffect, useRef, useState } from 'react';
import { VolumeX, Volume2 } from 'lucide-react';

// Frequencies for a beautiful premium ambient chord (C minor 9: C2, G2, Eb3, Bb3, D4)
const CHORD_FREQS = [65.41, 98.00, 155.56, 233.08, 293.66];

export default function MusicWidget() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const lfoRef = useRef<OscillatorNode | null>(null);

  const initSynth = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Master Gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Lowpass Filter for warm, dark analog sound
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(350, ctx.currentTime); // low cutoff
      filter.Q.setValueAtTime(2, ctx.currentTime);
      filter.connect(masterGain);

      // Create oscillators for the chord drone
      const oscillators: OscillatorNode[] = [];
      CHORD_FREQS.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        // Blend triangle and sine waves
        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // Individual volume to balance the chord
        const oscGain = ctx.createGain();
        // Bass notes are quieter to not overpower
        const volume = idx < 2 ? 0.08 : 0.05;
        oscGain.gain.setValueAtTime(volume, ctx.currentTime);

        // Connect oscillator -> individual gain -> lowpass filter
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        oscillators.push(osc);
      });
      oscillatorsRef.current = oscillators;

      // LFO to modulate filter cutoff (creates organic movement/wave-like filter sweeps)
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.08, ctx.currentTime); // ultra slow LFO (0.08Hz)
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(150, ctx.currentTime); // sweep range +/- 150Hz

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency); // modulate cutoff
      lfo.start();
      lfoRef.current = lfo;

    } catch (e) {
      console.warn("Web Audio API not supported or blocked: ", e);
    }
  };

  const togglePlayback = () => {
    if (!audioCtxRef.current) {
      initSynth();
    }

    const ctx = audioCtxRef.current;
    const masterGain = gainNodeRef.current;

    if (!ctx || !masterGain) return;

    // Resume context if suspended (browser security)
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    if (isPlaying) {
      // Fade out
      masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2);
      setIsPlaying(false);
    } else {
      // Fade in to prevent pops
      masterGain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 1.5);
      setIsPlaying(true);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      oscillatorsRef.current.forEach(osc => {
        try { osc.stop(); } catch {}
      });
      try { lfoRef.current?.stop(); } catch {}
      try { audioCtxRef.current?.close(); } catch {}
    };
  }, []);

  return (
    <div className="fixed bottom-6 md:bottom-10 right-6 md:right-10 z-[90] max-md:left-1/2 max-md:-translate-x-1/2 max-md:right-auto font-mono">
      <div className="flex items-center border border-white/10 rounded-full bg-black/80 backdrop-blur-md overflow-hidden transition-all duration-300 w-[220px] max-md:w-[185px] h-12 max-md:h-10 justify-between shadow-2xl">
        
        {/* Play Controller */}
        <button
          onClick={togglePlayback}
          className="flex items-center gap-3 max-md:gap-2 px-5 max-md:px-3 h-full text-[10px] max-md:text-[8px] font-bold uppercase tracking-widest hover:bg-white/5 transition-all group flex-1 min-w-0"
          data-cursor="true"
          title={isPlaying ? "Mute Background Vibe" : "Play Ambient Vibe"}
        >
          {/* Animated Equalizer Waves */}
          <div className="flex items-end gap-[2.5px] h-3 shrink-0">
            <span className={`w-[2px] bg-accent-blue/70 transition-all rounded-full ${isPlaying ? 'sound-bar h-3' : 'h-1'}`} />
            <span className={`w-[2px] bg-accent-blue/70 transition-all rounded-full ${isPlaying ? 'sound-bar h-3' : 'h-1'}`} />
            <span className={`w-[2px] bg-accent-blue/70 transition-all rounded-full ${isPlaying ? 'sound-bar h-3' : 'h-1'}`} />
            <span className={`w-[2px] bg-accent-blue/70 transition-all rounded-full ${isPlaying ? 'sound-bar h-3' : 'h-1'}`} />
          </div>

          <div className="flex flex-col items-start text-left flex-1 min-w-0">
            <span className="text-[7px] max-md:text-[6px] opacity-40 leading-none mb-1 whitespace-nowrap">AMBIENT SOUNDS</span>
            <span className="leading-none text-white whitespace-nowrap overflow-hidden text-ellipsis w-full">
              {isPlaying ? "Cinematic Drone" : "Muted"}
            </span>
          </div>
        </button>

        {/* Toggle Button Icon */}
        <button
          onClick={togglePlayback}
          className="flex items-center justify-center w-12 max-md:w-10 shrink-0 h-full border-l border-white/10 hover:bg-white/5 transition-all text-white/70 hover:text-white"
          data-cursor="true"
        >
          {isPlaying ? (
            <Volume2 className="w-3.5 h-3.5 text-accent-blue" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-white/40" />
          )}
        </button>
      </div>
    </div>
  );
}
