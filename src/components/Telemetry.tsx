'use client';

import { motion } from 'framer-motion';

const telemetryData = [
  {
    label: "Active Projects Deployed",
    val: "16+",
    sub: "IoT devices, smart systems, web apps, and AI platforms running on live servers.",
    link: "#projects",
    cursorText: "view"
  },
  {
    label: "Telemetry Hub",
    val: "ESP32 / Arduino / C++",
    sub: "Core microcontrollers and low-level languages utilized in embedded system design and sync rigs.",
    link: "#skills",
    cursorText: "read"
  },
  {
    label: "Cinematic Footage Edited",
    val: "120h+",
    sub: "Hours spent keyframing, editing clips, color-grading in DaVinci Resolve, and directing short films.",
    link: "#cinematic",
    cursorText: "watch"
  },
  {
    label: "Academic Focus Area",
    val: "AI & IoT",
    sub: "SRM AP University Computer Science student exploring machine learning architectures and IoT nodes.",
    link: "#about",
    cursorText: "about"
  }
];

export default function Telemetry() {
  return (
    <section className="relative w-full bg-black text-white border-t border-white/10 py-24 md:py-32 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
        backgroundSize: '100px 100px',
        backgroundPosition: 'center center'
      }} />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        <h2 className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] opacity-40 mb-12 md:mb-16 font-mono">
          Developer Telemetry & Analytics
        </h2>

        {/* Telemetry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/10">
          {telemetryData.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              className="group border-r border-b border-white/10 p-10 md:p-16 flex flex-col justify-between aspect-square md:aspect-auto min-h-[300px] md:min-h-[360px] bg-[#030303] hover:bg-white hover:text-black transition-colors duration-700 ease-in-out"
              data-cursor={item.cursorText}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              {/* Header Label */}
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-40 group-hover:opacity-70 transition-opacity font-mono">
                {item.label}
              </span>

              {/* Main value */}
              <div className="my-8">
                {typeof item.val === 'string' && item.val.length > 5 ? (
                  <div className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none font-syne">
                    {item.val}
                  </div>
                ) : (
                  <div className="text-6xl md:text-8xl font-black tracking-tighter leading-none font-syne">
                    {item.val}
                  </div>
                )}
              </div>

              {/* Footer Description */}
              <div className="mt-auto">
                <p className="text-xs md:text-sm font-light opacity-65 leading-relaxed max-w-sm group-hover:opacity-90">
                  {item.sub}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
