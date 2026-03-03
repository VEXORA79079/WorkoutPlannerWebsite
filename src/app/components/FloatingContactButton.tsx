import React from 'react';
import { GmailLogo } from './GmailLogo';
import { motion } from 'motion/react';

export function FloatingContactButton() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.5, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="fixed bottom-8 right-8 z-[100]"
    >
      <a 
        href="mailto:fitpath85@gmail.com" 
        className="block transition-all hover:scale-110 active:scale-90"
        title="Contact Support"
      >
        <div className="relative group">
          <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="bg-white p-4 rounded-full shadow-2xl border border-gray-100 relative z-10">
            <GmailLogo className="w-8 h-8 md:w-10 md:h-10" />
          </div>
          <div className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-indigo-500"></span>
          </div>
        </div>
      </a>
    </motion.div>
  );
}
