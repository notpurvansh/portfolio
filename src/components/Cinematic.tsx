'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Play, X } from 'lucide-react';

const cinematicWorks = [
  {
    id: "frames-of-vizag",
    title: "Frames of Vizag",
    role: "Director / Editor",
    category: "Cinematic Reel",
    year: "2026",
    videoUrl: "https://docs.google.com/uc?export=download&id=15BK7FJ1U0YYe7JWbiYpTkngB1jrn8Akx",
    posterUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200",
    ratio: "aspect-video"
  },
  {
    id: "frames-of-elchuru",
    title: "Frames of Elchuru",
    role: "Director / Editor",
    category: "Cinematic Reel",
    year: "2026",
    videoUrl: "https://docs.google.com/uc?export=download&id=1almlWdHoTkP6Mzfh0MlCQle9guaampJS",
    posterUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800",
    ratio: "aspect-video"
  }
];

export default function Cinematic() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  const handleMouseEnter = (id: string, idx: number) => {
    setHoveredIdx(idx);
    const video = videoRefs.current[id];
    if (video) {
      video.play().catch((err) => {
        // Video play was interrupted or blocked
        console.log("Hover video play blocked:", err);
      });
    }
  };

  const handleMouseLeave = (id: string) => {
    setHoveredIdx(null);
    const video = videoRefs.current[id];
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const openModal = (url: string) => {
    setActiveVideo(url);
    document.body.style.overflow = 'hidden';
  };

  const getEmbedUrl = (url: string) => {
    if (url.includes('id=')) {
      const match = url.match(/id=([^&]+)/);
      if (match && match[1]) {
        return `https://drive.google.com/file/d/${match[1]}/preview`;
      }
    }
    return url;
  };

  const closeModal = () => {
    setActiveVideo(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="cinematic" className="relative w-full bg-black text-white py-24 md:py-32 border-t border-white/10">
      
      {/* Glow overlays */}
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-accent-purple/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div>
            <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] uppercase opacity-40">CINEMATIC ARCHIVE</span>
            <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter mt-2 font-syne">
              Filmmaking &amp; Editing
            </h2>
          </div>
          <p className="text-sm font-light text-white/50 max-w-sm leading-relaxed">
            Directing visual structures, frame compositions, color balance, and narrative sequencing.
          </p>
        </div>

        {/* Gallery grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {cinematicWorks.map((work, idx) => (
            <div
              key={work.id}
              className="flex flex-col gap-4 group"
            >
              {/* Media Card Container */}
              <div
                className={`relative w-full overflow-hidden rounded-sm bg-zinc-900 ${work.ratio} border border-white/5 cursor-pointer`}
                onMouseEnter={() => handleMouseEnter(work.id, idx)}
                onMouseLeave={() => handleMouseLeave(work.id)}
                onClick={() => openModal(work.videoUrl)}
                data-cursor="play"
              >
                {/* Poster Image (Visible when not hovered) */}
                <Image
                  src={work.posterUrl}
                  alt={work.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 z-10 group-hover:scale-105 ${
                    hoveredIdx === idx && !work.videoUrl.includes('google.com') ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                  loading="lazy"
                />

                {/* Hover Video Feed */}
                {!work.videoUrl.includes('google.com') && (
                  <video
                    ref={(el) => { videoRefs.current[work.id] = el; }}
                    src={work.videoUrl}
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 z-0 ${
                      hoveredIdx === idx ? 'scale-105' : 'scale-100'
                    }`}
                    muted
                    loop
                    playsInline
                  />
                )}

                {/* Tint Overlay */}
                <div className="absolute inset-0 bg-black/30 z-20 group-hover:bg-black/10 transition-colors" />

                {/* Floating Play Indicator Button */}
                <div className="absolute bottom-6 left-6 z-30 p-3 bg-black/60 border border-white/10 backdrop-blur-md rounded-full text-white scale-90 opacity-60 group-hover:scale-100 group-hover:opacity-100 transition-all">
                  <Play className="w-4 h-4 fill-white" />
                </div>

                {/* Floating details overlay top-right */}
                <div className="absolute top-6 right-6 z-30 font-mono text-[9px] font-bold uppercase tracking-widest bg-black/60 border border-white/10 backdrop-blur-md px-3 py-1 rounded-full text-white/80">
                  {work.year}
                </div>
              </div>

              {/* Text metadata under the card */}
              <div className="flex justify-between items-start mt-2">
                <div>
                  <h3 className="text-xl md:text-2xl font-extrabold uppercase tracking-tight font-syne group-hover:text-accent-purple transition-colors">
                    {work.title}
                  </h3>
                  <span className="text-xs font-light text-white/50 block mt-1">
                    {work.role} — <strong className="text-white/70 font-normal">{work.category}</strong>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Screen Cinematic Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-black/95 flex items-center justify-center p-4 md:p-10"
          >
            {/* Background click to close */}
            <div className="absolute inset-0 cursor-pointer" onClick={closeModal} />

            <div className="relative w-full max-w-5xl aspect-video bg-zinc-950 border border-white/10 rounded-sm overflow-hidden z-10 shadow-2xl flex flex-col justify-center">
              
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 p-2 bg-black/60 border border-white/10 rounded-full text-white/80 hover:text-white hover:bg-black/80 transition-all z-20"
                title="Close Player"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Main player */}
              {activeVideo.includes('google.com') ? (
                <iframe
                  src={getEmbedUrl(activeVideo)}
                  className="w-full h-full border-0 rounded-sm aspect-video"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <video
                  src={activeVideo}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  playsInline
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
