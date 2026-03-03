import React from 'react';
import { Dumbbell, Instagram, Twitter, Facebook, Cpu } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background pt-32 pb-16 overflow-hidden relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-20 mb-32">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-10 group">
              <div className="p-2 bg-primary rounded-lg group-hover:rotate-12 transition-transform shadow-[0_0_20px_rgba(175,255,0,0.3)]">
                <Dumbbell className="w-6 h-6 text-black" />
              </div>
              <span className="text-3xl font-black text-white tracking-tighter uppercase italic">FITPATH<span className="text-primary">.</span></span>
            </div>
            <p className="text-gray-500 text-lg leading-relaxed max-w-sm mb-12 font-medium italic">
              Synchronizing human performance with elite engineering protocols. Join the high-output network.
            </p>
            <div className="flex gap-6 mb-8 items-center">
              <a href="#" className="p-4 rounded-full bg-white/5 text-gray-400 hover:bg-primary hover:text-black transition-all active:scale-95 border border-white/5 shadow-xl">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="p-4 rounded-full bg-white/5 text-gray-400 hover:bg-primary hover:text-black transition-all active:scale-95 border border-white/5 shadow-xl">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="p-4 rounded-full bg-white/5 text-gray-400 hover:bg-primary hover:text-black transition-all active:scale-95 border border-white/5 shadow-xl">
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-10 italic">SYSTEM NODES</h4>
            <ul className="space-y-6">
              <li><a href="#features" className="text-gray-400 hover:text-white font-black text-xs uppercase tracking-widest transition-colors leading-none">CORE FEATURES</a></li>
              <li><a href="#workouts" className="text-gray-400 hover:text-white font-black text-xs uppercase tracking-widest transition-colors leading-none">PROTOCOLS</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white font-black text-xs uppercase tracking-widest transition-colors leading-none">ATHLETE FEEDBACK</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white font-black text-xs uppercase tracking-widest transition-colors leading-none">ABOUT ARCHITECTURE</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-10 italic">TERMINAL SUPPORT</h4>
            <ul className="space-y-6">
              <li><a href="#" className="text-gray-400 hover:text-white font-black text-xs uppercase tracking-widest transition-colors leading-none">HELP CONSOLE</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white font-black text-xs uppercase tracking-widest transition-colors leading-none">PRIVACY SECURITY</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white font-black text-xs uppercase tracking-widest transition-colors leading-none">CORE TERMS</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white font-black text-xs uppercase tracking-widest transition-colors leading-none">EXPERT PARTNERS</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <Cpu className="w-5 h-5 text-primary opacity-50" />
            <p className="text-gray-600 font-black text-[10px] uppercase tracking-[0.3em]">
              © {new Date().getFullYear()} FITPATH TECHNOLOGIES INC. v4.2.0-STABLE
            </p>
          </div>
          <div className="flex gap-10">
            <a href="#" className="text-gray-600 hover:text-primary text-[10px] font-black uppercase tracking-[0.3em] transition-colors">STATUS: OPTIMAL</a>
            <a href="#" className="text-gray-600 hover:text-primary text-[10px] font-black uppercase tracking-[0.3em] transition-colors">SITEMAP</a>
            <a href="#" className="text-gray-600 hover:text-primary text-[10px] font-black uppercase tracking-[0.3em] transition-colors">COOKIES</a>
          </div>
        </div>
      </div>
      
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2" />
    </footer>
  );
}
