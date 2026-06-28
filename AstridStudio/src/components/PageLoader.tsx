import React from 'react';
import { motion } from 'motion/react';
import { Settings } from 'lucide-react';

export default function PageLoader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071426] select-none pointer-events-none"
    >
      <div className="flex flex-col items-center justify-center gap-6">
        {/* Large spinning setting icon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 2.5,
            ease: "linear"
          }}
        >
          <Settings className="w-20 h-20 text-[#00CFFF]" />
        </motion.div>

        {/* Loading Text */}
        <div className="text-center mt-2 flex flex-col items-center">
          <h2 className="text-white font-display text-2xl font-bold tracking-tight">
            Astrid Studio
          </h2>
          <p className="text-[#00CFFF]/70 text-xs sm:text-sm tracking-wide font-light mt-1.5 max-w-xs">
            Where Creativity Meets Digital Excellence.
          </p>
          <p className="font-mono text-[10px] sm:text-xs text-[#00CFFF]/45 tracking-[0.2em] uppercase mt-6 animate-pulse">
            loading page informations ...
          </p>
        </div>
      </div>
    </motion.div>
  );
}
