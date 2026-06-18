'use client';

import { motion } from 'framer-motion';
import { Cpu, Code, Brain, Film } from 'lucide-react';

const skillCategories = [
  {
    title: "Embedded & IoT Systems",
    icon: <Cpu className="w-5 h-5 text-accent-blue" />,
    skills: [
      { name: "C / C++", level: "90%" },
      { name: "Arduino Uno/Nano", level: "95%" },
      { name: "ESP32 microchip", level: "90%" },
      { name: "I2C, SPI, UART", level: "85%" },
      { name: "Sensor Integration", level: "95%" }
    ],
    glow: "rgba(0, 85, 255, 0.15)"
  },
  {
    title: "Software Engineering",
    icon: <Code className="w-5 h-5 text-accent-purple" />,
    skills: [
      { name: "React / Next.js 15", level: "85%" },
      { name: "TypeScript / JS", level: "80%" },
      { name: "Python Development", level: "85%" },
      { name: "Node.js API", level: "80%" },
      { name: "Tailwind CSS", level: "95%" }
    ],
    glow: "rgba(157, 78, 221, 0.15)"
  },
  {
    title: "Artificial Intelligence",
    icon: <Brain className="w-5 h-5 text-accent-blue" />,
    skills: [
      { name: "Python ML Stack", level: "80%" },
      { name: "Computer Vision", level: "75%" },
      { name: "Predictive Analytics", level: "80%" },
      { name: "TensorFlow Lite", level: "70%" },
      { name: "API Integrations", level: "90%" }
    ],
    glow: "rgba(0, 150, 255, 0.15)"
  },
  {
    title: "Creative & Cinematic",
    icon: <Film className="w-5 h-5 text-accent-purple" />,
    skills: [
      { name: "DaVinci Resolve", level: "95%" },
      { name: "Video Production", level: "90%" },
      { name: "Motion Design", level: "80%" },
      { name: "Color Grading (LOG)", level: "85%" },
      { name: "Sound Design", level: "85%" }
    ],
    glow: "rgba(180, 50, 255, 0.15)"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="relative w-full bg-[#030303] text-white py-24 md:py-32 border-t border-white/10">
      {/* Background visual overlays */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-accent-blue/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Title */}
        <div className="flex flex-col mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] uppercase opacity-40">TECHNICAL MATRIX</span>
          <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter mt-2 font-syne">
            Skills &amp; Technologies
          </h2>
        </div>

        {/* Skill Card Deck */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              className="border border-white/10 bg-[#0a0a0a]/60 backdrop-blur-md p-8 md:p-12 rounded-sm flex flex-col justify-between hover:border-white/20 transition-colors"
              style={{
                boxShadow: `0 10px 40px -20px ${category.glow}`
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              data-cursor="true"
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 border-b border-white/10 pb-6 mb-8">
                <div className="p-3 bg-white/5 border border-white/10 rounded-full">
                  {category.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight font-syne">
                  {category.title}
                </h3>
              </div>

              {/* Progress Lists */}
              <div className="flex flex-col gap-6">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-xs md:text-sm font-mono">
                      <span className="text-white/85 font-medium">{skill.name}</span>
                      <span className="text-white/45">{skill.level}</span>
                    </div>
                    {/* Visual Progress Bar */}
                    <div className="w-full h-[3px] bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-accent-blue to-accent-purple"
                        initial={{ width: 0 }}
                        whileInView={{ width: skill.level }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.0, ease: "easeOut", delay: 0.2 }}
                      />
                    </div>
                  </div>
                ))}
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
