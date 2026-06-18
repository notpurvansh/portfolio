'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '@/components/BrandIcons';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate sending email
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSent(true);
    setFormState({ name: '', email: '', message: '' });
    
    setTimeout(() => setIsSent(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <footer id="contact" className="relative w-full bg-black text-white border-t border-white/10 pt-24 overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60vw] h-[30vw] bg-accent-blue/10 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* Core Layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
          
          {/* Left Side: Contact Details */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] uppercase opacity-45">GET IN TOUCH</span>
              <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mt-2 mb-6 font-syne">
                Let&#x27;s Create.
              </h2>
              <p className="text-sm md:text-base font-light text-white/60 leading-relaxed max-w-md">
                Have an interesting IoT prototype, an AI challenge, a short film project, or just want to discuss low-level firmware architecture? Let&#x27;s connect.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="mt-12 lg:mt-24 flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest opacity-40">Direct Mail</span>
                <a 
                  href="mailto:purvanshnaradasu30@gmail.com" 
                  className="text-lg md:text-2xl font-medium hover:text-accent-blue hover:italic transition-all break-all"
                  data-cursor="mail"
                >
                  purvanshnaradasu30@gmail.com
                </a>
              </div>

              {/* Social links */}
              <div className="flex flex-col gap-1 mt-6">
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest opacity-40">Network channels</span>
                <div className="flex flex-wrap gap-4 mt-2">
                  <a
                    href="https://github.com/notpurvansh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 border border-white/10 hover:border-white rounded-full text-[10px] font-mono font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                    data-cursor="true"
                  >
                    <GithubIcon className="w-3.5 h-3.5" /> GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/purvansh-naradasu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 border border-white/10 hover:border-white rounded-full text-[10px] font-mono font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                    data-cursor="true"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" /> LinkedIn
                  </a>
                  <a
                    href="https://www.instagram.com/notpurvansh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 border border-white/10 hover:border-white rounded-full text-[10px] font-mono font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                    data-cursor="true"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" /> Instagram
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side: Form */}
          <div className="border border-white/10 bg-[#080808]/80 backdrop-blur-md p-8 md:p-12 rounded-sm shadow-2xl relative">
            <h3 className="text-xl font-bold uppercase font-syne mb-6 border-b border-white/10 pb-4">
              Send a Secure Signal
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6 font-mono text-xs">
              
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="opacity-45 uppercase font-bold tracking-wider">Ident / Name</label>
                <input 
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="w-full bg-[#050505]/60 border border-white/10 rounded-sm p-4 text-white focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="opacity-45 uppercase font-bold tracking-wider">Return Address / Email</label>
                <input 
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                  className="w-full bg-[#050505]/60 border border-white/10 rounded-sm p-4 text-white focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="opacity-45 uppercase font-bold tracking-wider">Payload / Message</label>
                <textarea 
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Type your transmission here..."
                  className="w-full bg-[#050505]/60 border border-white/10 rounded-sm p-4 text-white focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all resize-none"
                />
              </div>

              {/* Send Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest rounded-sm hover:bg-accent-blue hover:text-white transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                data-cursor="true"
              >
                {isSubmitting ? (
                  <span>Transmitting...</span>
                ) : isSent ? (
                  <span>Signal Sent Successfully!</span>
                ) : (
                  <>
                    <span>Transmit Signal</span> <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

        {/* Large Outlined Text Banner "LET'S TALK" */}
        <div className="w-full flex justify-center mb-10 overflow-hidden font-syne select-none">
          <a
            href="mailto:purvanshnaradasu30@gmail.com"
            className="w-full block hover:text-white stroke-text-heavy transition-all duration-700 text-center"
            style={{
              fontSize: '15vw',
              lineHeight: '0.85',
              fontWeight: 900
            }}
            data-cursor="contact"
          >
            LET&#x27;S TALK
          </a>
        </div>

        {/* Horizontal dividing info line */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center py-6 border-t border-white/10 text-[9px] font-mono font-bold uppercase tracking-[0.25em] opacity-40 text-center gap-4">
          <span>© 2026 PURVANSH NARADASU</span>
          <span className="hidden md:inline">CODED IN NEXT.JS &amp; TAILWIND CSS</span>
          <span>SRM UNIVERSITY AP CSE DEPT</span>
        </div>

      </div>

      {/* Infinite Marquee Ticker Footer */}
      <div className="w-full border-t border-white/10 bg-[#020202] py-6 relative overflow-hidden select-none">
        <div className="flex whitespace-nowrap animate-marquee font-syne text-[8vw] font-black uppercase tracking-tighter opacity-[0.035] leading-none pointer-events-none">
          <span className="mx-8">EMBEDDED SYSTEMS · INTERNET OF THINGS · COMPUTER VISION · MACHINE LEARNING · C++ DEVELOPMENT · SHORT FILMS · COLOR GRADING · </span>
          <span className="mx-8">EMBEDDED SYSTEMS · INTERNET OF THINGS · COMPUTER VISION · MACHINE LEARNING · C++ DEVELOPMENT · SHORT FILMS · COLOR GRADING · </span>
          <span className="mx-8">EMBEDDED SYSTEMS · INTERNET OF THINGS · COMPUTER VISION · MACHINE LEARNING · C++ DEVELOPMENT · SHORT FILMS · COLOR GRADING · </span>
        </div>
      </div>

    </footer>
  );
}
