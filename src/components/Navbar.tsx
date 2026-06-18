'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Cinematic', href: '#cinematic' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Smooth scroll helper
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-[100] mix-blend-difference text-white px-6 md:px-12 py-6 flex justify-between items-center pointer-events-none">
        {/* Logo */}
        <div className="pointer-events-auto">
          <a 
            href="#home" 
            onClick={(e) => handleScroll(e, '#home')}
            className="text-2xl font-extrabold tracking-tighter font-syne"
            data-cursor="true"
          >
            PURVANSH.
          </a>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 pointer-events-auto font-mono text-[10px] uppercase tracking-widest font-bold">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="relative py-1 opacity-60 hover:opacity-100 transition-opacity duration-300 block"
              data-cursor="true"
            >
              <span>{link.name}</span>
            </a>
          ))}
          <div className="flex items-center gap-6 ml-4 pl-6 border-l border-white/20">
            <a
              href="mailto:purvanshnaradasu30@gmail.com"
              className="px-5 py-2 border border-white/20 hover:bg-white hover:text-black transition-all duration-300 rounded-full text-[9px] uppercase tracking-widest font-bold"
              data-cursor="mail"
            >
              Let&#x27;s Talk
            </a>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden pointer-events-auto text-white p-1"
          data-cursor="true"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-[95] bg-black text-white flex flex-col justify-center items-center px-10 md:hidden"
          >
            <nav className="flex flex-col items-center gap-6 text-xl font-bold font-syne uppercase tracking-wider">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className="hover:text-accent-blue transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                href="mailto:purvanshnaradasu30@gmail.com"
                className="mt-6 px-8 py-3 border border-white/20 rounded-full text-xs uppercase tracking-widest font-mono hover:bg-white hover:text-black transition-colors"
              >
                Let&#x27;s Talk
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
