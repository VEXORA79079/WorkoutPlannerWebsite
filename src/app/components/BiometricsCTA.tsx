import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap, Activity, Cpu } from 'lucide-react';
import { Link } from 'react-router';
import biometricsImg from 'figma:asset/5451b1d75d4fb73980b8b25f15173ae3bfeb440f.png';

export function BiometricsCTA() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-20"
    >
      <div className="relative overflow-hidden rounded-[3.5rem] bg-[#0F1110] border border-white/5 shadow-[0_0_80px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row items-center justify-between p-12 lg:p-24 gap-12">
        {/* Background Image Subtle Overlay */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <img 
            src={biometricsImg} 
            alt="" 
            className="w-full h-full object-cover grayscale mix-blend-overlay"
          />
        </div>
        
        <div className="relative z-10 max-w-2xl text-left">
          <h2 className="text-6xl lg:text-8xl font-black text-white leading-[0.85] uppercase italic tracking-tighter mb-10">
            ACCELERATE <br />
            YOUR <br />
            <span className="text-primary not-italic">BIOMETRICS.</span>
          </h2>
          
          <p className="text-xl lg:text-2xl text-[#8E9396] font-medium leading-relaxed max-w-lg">
            Unlock over 500+ visual protocols, expert-led engineering guides, and real-time neural tracking systems.
          </p>
        </div>
        
        <div className="relative z-10">
          <Link 
            to="/login"
            className="group relative inline-flex items-center justify-center bg-primary hover:bg-[#c6ff00] text-black px-16 py-8 rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_50px_rgba(175,255,0,0.3)]"
          >
            <span className="text-lg font-black uppercase tracking-widest whitespace-nowrap">
              INITIALIZE TRAINING
            </span>
            
            {/* Subtle glow behind button */}
            <div className="absolute inset-0 -z-10 bg-primary/20 blur-2xl group-hover:bg-primary/40 transition-colors rounded-full" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

function StatItem({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-[9px] font-black text-gray-500 uppercase tracking-widest">
        {icon} {label}
      </div>
      <div className="text-lg font-black text-white italic tracking-tighter uppercase">{value}</div>
    </div>
  );
}
