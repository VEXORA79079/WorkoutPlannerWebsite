import React from 'react';
import { Link } from 'react-router';
import { Hero } from '../components/Hero';
import { Features } from '../components/Features';
import { BiometricsCTA } from '../components/BiometricsCTA';
import { Testimonials } from '../components/Testimonials';
import { supabase } from '../../utils/supabase/client';
import { projectId } from '/utils/supabase/info';
import { motion as Motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Flame, 
  Dumbbell, 
  Loader2, 
  LayoutDashboard, 
  ArrowRight, 
  ChevronDown
} from 'lucide-react';
import { toast } from 'sonner';

export function Landing() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [showScrollHint, setShowScrollHint] = React.useState(true);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowScrollHint(false);
      } else {
        setShowScrollHint(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full bg-background min-h-screen relative">
      <Motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-[0%]"
        style={{ scaleX }}
      />
      
      <Hero />

      <AnimatePresence>
        {showScrollHint && (
          <Motion.div 
            key="scroll-hint"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em] italic drop-shadow-[0_0_10px_rgba(175,255,0,0.5)]">Scroll for Details</span>
              <Motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <ChevronDown className="w-6 h-6 text-primary" />
              </Motion.div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>

      <Features />
      <BiometricsCTA />
      <Testimonials />
    </div>
  );
}

export default Landing;
