'use client';

import { motion } from 'framer-motion';
import { Cpu, Database, Award, Eye } from 'lucide-react';
import { GithubIcon } from '@/components/BrandIcons';

const projects = [
  {
    id: "binsync",
    title: "BinSync",
    category: "Smart Waste Management (IoT)",
    description: "A secure, localized mesh network of smart trash bins deploying ESP32 microcontrollers and ultrasonic depth sensors. Relays fill levels in real time to optimize collection trucks routing and scheduling.",
    tech: ["ESP32", "C++", "Firebase", "Node.js", "React"],
    stats: {
      latency: "< 500ms",
      hardware: "ESP32 DevKitC v4",
      accuracy: "98.4% sensor validation"
    },
    github: "https://github.com/notpurvansh",
    link: "#",
    color: "from-blue-600/20 to-cyan-500/10",
    glowColor: "rgba(0, 85, 255, 0.25)"
  },
  {
    id: "zero-leftovers",
    title: "Zero Leftovers",
    category: "AI Food Waste Reduction",
    description: "An AI-powered resource allocation portal. Dynamically scans institutional kitchen storage arrays, predicts shelf-life using computer vision classification, and alerts local relief coordinators of immediate surplus food availability.",
    tech: ["React", "Python", "FastAPI", "TensorFlow", "PostgreSQL"],
    stats: {
      inference: "42ms average speed",
      accuracy: "92.5% classification rate",
      framework: "FastAPI + ML Core"
    },
    github: "https://github.com/notpurvansh",
    link: "#",
    color: "from-purple-600/20 to-pink-500/10",
    glowColor: "rgba(157, 78, 221, 0.25)"
  },
  {
    id: "monitor-sync",
    title: "Desktop Monitor Sync Lights",
    category: "Hardware & Native Sync",
    description: "A native peripheral synchronization rig. Captures desktop screen colors in real time and maps them to a physical multi-channel WS2812B addressable LED back-grid via USB serial communication at 60 FPS.",
    tech: ["Arduino", "C++", "Python Desktop App", "WS2812B"],
    stats: {
      framerate: "60 FPS dynamic capture",
      connection: "USB Serial (115200 baud)",
      diodes: "120 individual addressable"
    },
    github: "https://github.com/notpurvansh",
    link: "#",
    color: "from-indigo-600/20 to-blue-500/10",
    glowColor: "rgba(0, 150, 255, 0.25)"
  },
  {
    id: "esp32-arduino",
    title: "ESP32 & Arduino Suite",
    category: "Embedded Engineering Projects",
    description: "A modular suite of physical hardware experiments including automatic smart garage modules, custom environmental sensors running on I2C/SPI protocols, and local WiFi web servers for appliance controls.",
    tech: ["Arduino Uno", "ESP32", "C", "I2C/SPI Protocols", "HTML/CSS"],
    stats: {
      power: "Low-voltage sleep mode",
      protocols: "I2C, SPI, UART, WiFi",
      sensors: "DHT22, BMP280, MPU6050"
    },
    github: "https://github.com/notpurvansh",
    link: "#",
    color: "from-violet-600/20 to-purple-500/10",
    glowColor: "rgba(180, 50, 255, 0.25)"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="relative w-full bg-black text-white py-24 md:py-32 border-t border-white/10">
      {/* Background radial soft light */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-accent-blue/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-accent-purple/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div>
            <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] uppercase opacity-40">PORTFOLIO WORK</span>
            <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter mt-2 font-syne">
              Featured Engineering
            </h2>
          </div>
          <p className="text-sm font-light text-white/50 max-w-sm leading-relaxed">
            A selective breakdown of smart physical hardware systems and AI platforms shipping digital solutions.
          </p>
        </div>

        {/* Projects Layout Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              className={`relative rounded-sm border border-white/10 bg-[#080808]/75 backdrop-blur-md p-8 md:p-12 overflow-hidden flex flex-col justify-between group transition-all duration-500`}
              style={{
                boxShadow: `0 10px 40px -15px ${project.glowColor}`
              }}
              whileHover={{ 
                borderColor: 'rgba(255, 255, 255, 0.2)',
                y: -6,
                transition: { duration: 0.3 } 
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              data-cursor="view"
            >
              {/* Top Row: Meta details */}
              <div className="flex justify-between items-start mb-8 z-10">
                <div>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-accent-blue/80 uppercase">
                    {project.category}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase mt-2 font-syne group-hover:text-accent-blue transition-colors">
                    {project.title}
                  </h3>
                </div>
                
                {/* External links */}
                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border border-white/10 hover:border-white/35 rounded-full hover:bg-white/5 transition-all text-white/60 hover:text-white"
                    title="View GitHub Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={project.link}
                    className="p-2 border border-white/10 hover:border-white/35 rounded-full hover:bg-white/5 transition-all text-white/60 hover:text-white"
                    title="View Case Study"
                  >
                    <Eye className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm md:text-base font-light text-white/60 leading-relaxed mb-8 z-10">
                {project.description}
              </p>

              {/* Specs / Telemetry Table */}
              <div className="border-t border-b border-white/10 py-5 my-6 z-10 font-mono text-[11px] text-white/65 flex flex-col gap-2 bg-[#050505]/40 px-4 rounded-sm">
                <div className="flex justify-between items-center">
                  <span className="opacity-45 uppercase flex items-center gap-1.5">
                    <Cpu className="w-3 h-3 text-accent-blue" /> System Latency / Spec:
                  </span>
                  <span className="font-bold text-white text-[12px]">{Object.values(project.stats)[0]}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="opacity-45 uppercase flex items-center gap-1.5">
                    <Database className="w-3 h-3 text-accent-purple" /> Database / Linkage:
                  </span>
                  <span className="font-bold text-white text-[12px]">{Object.values(project.stats)[1]}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="opacity-45 uppercase flex items-center gap-1.5">
                    <Award className="w-3 h-3 text-accent-blue" /> Calibration Rate:
                  </span>
                  <span className="font-bold text-white text-[12px]">{Object.values(project.stats)[2]}</span>
                </div>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 mt-4 z-10 font-mono">
                {project.tech.map((t) => (
                  <span 
                    key={t} 
                    className="text-[9px] font-bold uppercase tracking-widest bg-white/5 border border-white/10 px-3 py-1 rounded-full text-white/75 group-hover:border-accent-blue/30 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Background gradient flare */}
              <div className={`absolute -bottom-32 -right-32 w-72 h-72 rounded-full bg-gradient-to-tr ${project.color} filter blur-[60px] opacity-30 group-hover:opacity-60 transition-opacity duration-700 pointer-events-none`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
