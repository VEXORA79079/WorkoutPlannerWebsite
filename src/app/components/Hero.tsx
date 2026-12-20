import React from 'react';
import { motion as Motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link, useNavigate } from 'react-router';
import { supabase } from '../../utils/supabase/client';

export function Hero() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  React.useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
    });
  }, []);

  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
          <Motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16 lg:mb-0 relative z-10"
          >
            <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-8">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(175,255,0,1)]" />
              Over 500,000+ Active Athletes
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-8 uppercase">
              Build your <br />
              <span className="text-primary italic">ultimate</span> <br />
              routine.
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-400 mb-12 max-w-lg leading-relaxed font-medium">
              Precision-engineered workout planners designed for peak performance. Whether you're lifting heavy, running distance, or mastering mobility.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <Link 
                to={isLoggedIn ? "/dashboard?start=true" : "/login"} 
                className="group bg-primary text-black px-12 py-6 rounded-full text-sm font-black uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_40px_rgba(175,255,0,0.2)] hover:shadow-[0_0_60px_rgba(175,255,0,0.4)] active:scale-95 text-center flex items-center gap-3"
              >
                {isLoggedIn ? "START PROTOCOL" : "ACCESS PORTAL"} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                to="/zenith-mode"
                className="group border border-white/10 text-white px-10 py-6 rounded-full text-sm font-black uppercase tracking-widest hover:border-cyan-400 hover:text-cyan-400 transition-all active:scale-95 text-center flex items-center gap-3 bg-white/5 backdrop-blur-md"
              >
                ZENITH RECOVERY <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_#22d3ee]" />
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-8 pt-8 border-t border-white/5">
              <div className="flex flex-col gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-tight">Direct <br />Access</span>
              </div>
              <div className="flex flex-col gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-tight">Expert <br />Insights</span>
              </div>
              <div className="flex flex-col gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-tight">Cloud <br />Sync</span>
              </div>
            </div>
          </Motion.div>

          <Motion.div 
            initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 lg:h-[700px] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
                alt="Elite Athlete Training"
                className="w-full h-full object-cover grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
              
              {/* Floating UI Elements */}
              <div className="absolute bottom-10 left-10 right-10 p-8 bg-black/60 backdrop-blur-xl border border-white/10 rounded-3xl">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">CURRENT SESSION</div>
                    <div className="text-xl font-black text-white">MORNING HIIT ALPHA</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">INTENSITY</div>
                    <div className="text-xl font-black text-primary">EXTREME</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background Glows */}
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px] -z-10" />
          </Motion.div>
        </div>
      </div>
    </div>
  );
}
