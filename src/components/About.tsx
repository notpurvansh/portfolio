'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Code, Cpu, Film } from 'lucide-react';

const timelineEvents = [
  {
    year: "2024",
    title: "Academic Foundation",
    icon: <BookOpen className="w-5 h-5" />,
    desc: "Began Computer Science B.Tech at SRM University AP. Started exploring embedded electronics and foundational computer architecture.",
    tag: "SRM AP"
  },
  {
    year: "2025",
    title: "BinSync IoT System",
    icon: <Cpu className="w-5 h-5" />,
    desc: "Engineered BinSync, a smart waste management system connecting physical ESP32 nodes to cloud-based monitoring portals.",
    tag: "IoT & C++"
  },
  {
    year: "2025",
    title: "AI Food Platform",
    icon: <Code className="w-5 h-5" />,
    desc: "Co-created Zero Leftovers, a machine learning powered platform to combat food waste by predicting surplus and optimizing redistributions.",
    tag: "React & ML"
  },
  {
    year: "2025",
    title: "Cinematic Director",
    icon: <Film className="w-5 h-5" />,
    desc: "Directed campus short films and reels. Developed deep competencies in narrative storytelling, cinematography, and post-production.",
    tag: "DaVinci Resolve"
  },
  {
    year: "2026",
    title: "Ambient Sync Lights",
    icon: <Cpu className="w-5 h-5" />,
    desc: "Built custom ESP32 & Arduino hardware that syncs screen pixels to physical monitor backlights for real-time ambient lighting.",
    tag: "Embedded C++"
  }
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const scrollSection = scrollSectionRef.current;
    const container = containerRef.current;

    if (!scrollSection || !container) return;

    // We only pin on desktop screen widths (768px and up)
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    
    const ctx = gsap.context(() => {
      if (mediaQuery.matches) {
        const pinWidth = scrollSection.scrollWidth - window.innerWidth;
        
        gsap.to(scrollSection, {
          x: -pinWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            pin: true,
            scrub: 1,
            start: 'top top',
            // End when we have scrolled the equivalent length of the scroll container
            end: () => `+=${pinWidth}`,
            invalidateOnRefresh: true,
          }
        });
      }
    }, container);

    // Refresh scroll triggers on resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      ctx.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section id="about" ref={containerRef} className="relative bg-[#030303] text-white">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-accent-purple/5 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <div className="relative md:h-screen md:overflow-hidden flex flex-col justify-center py-20 md:py-0">
        
        {/* Title */}
        <div className="px-6 md:px-16 mb-12 md:absolute md:top-24 md:left-0 z-20">
          <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] uppercase opacity-40">ABOUT ME</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mt-2 font-syne">
            The Journey So Far
          </h2>
        </div>

        {/* Desktop GSAP Horizontal Scroll Wrapper */}
        <div className="hidden md:flex items-center overflow-x-hidden w-full h-[60%] mt-20">
          <div ref={scrollSectionRef} className="flex flex-row flex-nowrap pl-16 pr-96 gap-10">
            {/* Intro text slide */}
            <div className="w-[450px] shrink-0 flex flex-col justify-center gap-6">
              <span className="text-accent-blue font-mono font-bold uppercase tracking-widest text-xs">
                PURVANSH NARADASU
              </span>
              <p className="text-2xl font-light leading-relaxed text-white/80">
                I am a Computer Science student at <strong className="text-white font-bold">SRM University AP</strong> building intersectional tech across IoT, AI algorithms, and digital filmmaking.
              </p>
              <p className="text-sm text-white/50 leading-relaxed font-light">
                I thrive on translating complex mathematical or logic loops into physical sensor networks, while retaining a cinematic eye for visual storytelling.
              </p>
            </div>

            {/* Timeline cards */}
            {timelineEvents.map((event, index) => (
              <div 
                key={index} 
                className="w-[350px] shrink-0 border border-white/10 bg-[#0a0a0a]/60 backdrop-blur-md p-8 rounded-sm hover:border-accent-blue/30 transition-all duration-300 flex flex-col justify-between"
                data-cursor={event.year}
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-accent-blue/80 bg-accent-blue/10 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest">
                      {event.tag}
                    </span>
                    <div className="p-2.5 bg-white/5 border border-white/10 rounded-full text-white/60">
                      {event.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold uppercase tracking-tight font-syne mb-2">
                    {event.title}
                  </h3>
                  <p className="text-xs text-white/50 leading-relaxed font-light mt-3">
                    {event.desc}
                  </p>
                </div>
                <div className="mt-8 border-t border-white/10 pt-4">
                  <span className="text-5xl font-black font-syne stroke-text text-white/10">
                    {event.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Vertical List Stack */}
        <div className="md:hidden flex flex-col px-6 gap-10">
          <div className="flex flex-col gap-4">
            <span className="text-accent-blue font-mono font-bold uppercase tracking-widest text-[10px]">
              PURVANSH NARADASU
            </span>
            <p className="text-lg font-light leading-relaxed text-white/80">
              I am a Computer Science student at <strong className="text-white font-bold">SRM University AP</strong> building intersectional tech across IoT, AI algorithms, and digital filmmaking.
            </p>
          </div>

          <div className="flex flex-col gap-6 relative border-l border-white/15 pl-6 ml-2 mt-4">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative flex flex-col gap-2">
                {/* Dot indicator */}
                <div className="absolute -left-[31px] top-1.5 w-[9px] h-[9px] bg-accent-blue rounded-full" />
                
                <span className="text-xs font-mono font-bold text-accent-blue/80">
                  {event.year} — {event.tag}
                </span>
                <h3 className="text-lg font-bold uppercase tracking-tight font-syne">
                  {event.title}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed font-light mt-1">
                  {event.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
