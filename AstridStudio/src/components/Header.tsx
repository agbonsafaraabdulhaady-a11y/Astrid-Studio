import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onScrollToCalculator: () => void;
  onScrollToContact: () => void;
  onScrollToServices: () => void;
  onScrollToTestimonials: () => void;
  onScrollToFAQ: () => void;
}

export default function Header({
  onScrollToCalculator,
  onScrollToContact,
  onScrollToServices,
  onScrollToTestimonials,
  onScrollToFAQ,
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#071426]/90 backdrop-blur-md border-b border-[#00CFFF]/10 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand Anchor */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
            id="nav-logo"
          >
            {/* High-Fidelity SVG Logo mimicking the uploaded image asset */}
            <div className="relative w-10 h-10 flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full transform transition-transform duration-500 group-hover:rotate-12"
              >
                {/* Background glowing layer */}
                <defs>
                  <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00CFFF" />
                    <stop offset="100%" stopColor="#7DE3FF" />
                  </linearGradient>
                </defs>
                {/* Sleek styled Capital 'A' */}
                <path
                  d="M50,12 L85,82 L65,82 L50,48 L35,82 L15,82 Z"
                  fill="url(#logo-grad)"
                />
                <path
                  d="M50,12 L65,82 L50,58 L35,82 Z"
                  fill="#FFFFFF"
                  opacity="0.85"
                />
                {/* Horizontal custom swoosh curvature */}
                <path
                  d="M30,62 Q50,42 70,62 Q50,52 30,62 Z"
                  fill="#071426"
                />
              </svg>
              {/* Sparkle icon overlapping to represent the star sparkles */}
              <div className="absolute bottom-1 right-1 bg-white p-0.5 rounded-full border border-[#00CFFF] shadow-md animate-pulse">
                <Sparkles className="w-2.5 h-2.5 text-[#00CFFF]" />
              </div>
            </div>

            <div className="flex flex-col">
              <span className={`font-display font-semibold text-xl tracking-wider group-hover:text-[#00CFFF] transition-colors duration-300 ${
                isScrolled ? 'text-white' : 'text-[#071426]'
              }`}>
                ASTRID<span className="text-[#00CFFF]">.</span>
              </span>
              <span className={`font-mono text-[9px] tracking-widest uppercase leading-none transition-colors duration-300 ${
                isScrolled ? 'text-[#7DE3FF]/80' : 'text-[#071426]/60'
              }`}>
                Studio
              </span>
            </div>
          </a>

          {/* Desktop Navigation links */}
          <div className="hidden md:flex items-center gap-8" id="desktop-links">
            <button
              onClick={onScrollToServices}
              className={`text-sm font-medium hover:underline decoration-[#00CFFF] decoration-2 underline-offset-4 transition-all ${
                isScrolled ? 'text-[#D9E3EA] hover:text-white' : 'text-[#071426]/85 hover:text-[#071426]'
              }`}
            >
              Our Solutions
            </button>
            <button
              onClick={onScrollToCalculator}
              className={`text-sm font-medium hover:underline decoration-[#00CFFF] decoration-2 underline-offset-4 transition-all ${
                isScrolled ? 'text-[#D9E3EA] hover:text-white' : 'text-[#071426]/85 hover:text-[#071426]'
              }`}
            >
              Cost Calculator
            </button>
            <button
              onClick={onScrollToTestimonials}
              className={`text-sm font-medium hover:underline decoration-[#00CFFF] decoration-2 underline-offset-4 transition-all ${
                isScrolled ? 'text-[#D9E3EA] hover:text-white' : 'text-[#071426]/85 hover:text-[#071426]'
              }`}
            >
              Why Astrid
            </button>
            <button
              onClick={onScrollToFAQ}
              className={`text-sm font-medium hover:underline decoration-[#00CFFF] decoration-2 underline-offset-4 transition-all ${
                isScrolled ? 'text-[#D9E3EA] hover:text-white' : 'text-[#071426]/85 hover:text-[#071426]'
              }`}
            >
              FAQs
            </button>
          </div>

          {/* Glowing CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onScrollToCalculator}
              className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-xs font-semibold text-white rounded-lg group bg-gradient-to-br from-[#00CFFF] to-[#7DE3FF] group-hover:from-[#00CFFF] group-hover:to-[#7DE3FF] hover:text-dark focus:ring-4 focus:outline-none focus:ring-cyan-800 cursor-pointer"
              id="header-cta"
            >
              <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-[#071426] rounded-md group-hover:bg-opacity-0">
                Calculate Project
              </span>
            </button>
            <button
              onClick={onScrollToContact}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00CFFF] text-[#071426] font-semibold text-xs hover:bg-[#7DE3FF] transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              Direct Quote
            </button>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 focus:outline-none transition-colors ${
                isScrolled ? 'text-[#D9E3EA] hover:text-[#00CFFF]' : 'text-[#071426] hover:text-[#00CFFF]'
              }`}
              aria-label="Toggle menu"
              id="hamburger-btn"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-[#071426]/95 backdrop-blur-lg border-b border-[#00CFFF]/20"
            id="mobile-drawer"
          >
            <div className="px-6 pt-4 pb-6 space-y-4 flex flex-col">
              {[
                { label: "Our Solutions", action: onScrollToServices },
                { label: "Cost Calculator", action: onScrollToCalculator },
                { label: "Why Astrid", action: onScrollToTestimonials },
                { label: "FAQs", action: onScrollToFAQ },
                { label: "Contact & Quote", action: onScrollToContact },
              ].map((item, index) => (
                <motion.button
                  key={item.label}
                  initial={{ x: -15, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.04 + 0.1, duration: 0.25, ease: "easeOut" }}
                  onClick={() => {
                    item.action();
                    setIsOpen(false);
                  }}
                  className="text-left py-2 text-[#D9E3EA] hover:text-[#00CFFF] text-base font-medium border-b border-white/5 transition-colors"
                >
                  {item.label}
                </motion.button>
              ))}

              <motion.div 
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.25, ease: "easeOut" }}
                className="pt-4 flex flex-col sm:flex-row gap-3"
              >
                <button
                  onClick={() => {
                    onScrollToCalculator();
                    setIsOpen(false);
                  }}
                  className="w-full py-2.5 text-center text-xs font-semibold text-white rounded-lg bg-gradient-to-r from-[#00CFFF] to-[#7DE3FF] hover:opacity-90 active:scale-95 transition-all"
                >
                  Calculate Project
                </button>
                <button
                  onClick={() => {
                    onScrollToContact();
                    setIsOpen(false);
                  }}
                  className="w-full py-2.5 text-center text-xs font-semibold text-[#071426] bg-white rounded-lg hover:bg-[#D9E3EA] active:scale-95 transition-all"
                >
                  Request Consultation
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
