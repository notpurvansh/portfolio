'use client';

import { motion } from 'framer-motion';
import { Award, Star, Compass, Terminal, ShieldCheck, ExternalLink } from 'lucide-react';

const achievements = [
  {
    title: "1st Place — Hackathon SRM AP",
    org: "SRM University AP",
    date: "March 2025",
    desc: "Designed and built an edge-computing solution using ESP32 nodes to track local environmental parameters, winning the top prize among 80+ competing teams.",
    icon: <Award className="w-5 h-5 text-accent-blue" />,
    link: "#"
  },
  {
    title: "IoT Systems Engineering Intern",
    org: "TechLink Embedded Solutions",
    date: "May — July 2025",
    desc: "Collaborated on firmware engineering for low-voltage sensor grids. Integrated telemetry reporting algorithms saving 15% packet overhead in cellular IoT nodes.",
    icon: <Terminal className="w-5 h-5 text-accent-purple" />,
    link: "#"
  },
  {
    title: "AWS Cloud Clubs Captain",
    org: "Amazon Web Services Student Community",
    date: "Aug 2025 — Present",
    desc: "Appointed to lead the cloud computing community at SRM University AP. Conducted hands-on technical sessions covering EC2, Serverless, and IoT Core systems.",
    icon: <Compass className="w-5 h-5 text-accent-blue" />,
    link: "#"
  },
  {
    title: "AWS Certified Cloud Practitioner",
    org: "Amazon Web Services (AWS)",
    date: "Issued Nov 2025",
    desc: "Validated deep knowledge of core cloud services, billing models, security structures, and serverless compute deployment architectures.",
    icon: <ShieldCheck className="w-5 h-5 text-accent-purple" />,
    link: "#"
  },
  {
    title: "Research Paper Presentation",
    org: "International IoT Conference",
    date: "January 2026",
    desc: "Presented a student research paper on optimizing mesh communications protocols in battery-operated ultrasound environmental sensor grids.",
    icon: <Star className="w-5 h-5 text-accent-blue" />,
    link: "#"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative w-full bg-black text-white py-24 md:py-32 border-t border-white/10">
      
      {/* Soft neon ambient background glows */}
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-accent-blue/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div>
            <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] uppercase opacity-40">TROPHY ROOM</span>
            <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter mt-2 font-syne">
              Milestones &amp; Awards
            </h2>
          </div>
          <a
            href="https://www.linkedin.com/in/purvansh-naradasu/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest border border-white/20 hover:border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all"
            data-cursor="true"
          >
            LinkedIn Profile <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <motion.a
              key={idx}
              href={item.link}
              className="group border border-white/10 bg-[#080808]/70 backdrop-blur-md p-8 rounded-sm hover:border-accent-blue/30 transition-all duration-500 flex flex-col justify-between min-h-[300px]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.08, duration: 0.6 }}
              data-cursor="read"
            >
              <div>
                {/* Header: Icon & Organization */}
                <div className="flex justify-between items-center mb-6">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-full group-hover:scale-110 transition-transform duration-500">
                    {item.icon}
                  </div>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest opacity-40 group-hover:opacity-75 transition-opacity">
                    {item.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight font-syne leading-tight group-hover:text-accent-blue transition-colors">
                  {item.title}
                </h3>
                
                {/* Description */}
                <p className="text-xs font-light text-white/50 leading-relaxed mt-4">
                  {item.desc}
                </p>
              </div>

              {/* Card Footer */}
              <div className="mt-8 border-t border-white/10 pt-4 flex justify-between items-center">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-white/70">
                  {item.org}
                </span>
                <span className="text-accent-blue opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
