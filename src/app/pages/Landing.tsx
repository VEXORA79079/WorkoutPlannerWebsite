import React from 'react';
import { Link } from 'react-router';
import { Hero } from '../components/Hero';
import { Features } from '../components/Features';
import { VideoLibrary } from '../components/VideoLibrary';
import { BiometricsCTA } from '../components/BiometricsCTA';
import { Testimonials } from '../components/Testimonials';
import { supabase } from '../../utils/supabase/client';
import { projectId } from '/utils/supabase/info';
import { motion } from 'motion/react';
import { Trophy, Flame, Dumbbell, Loader2, LayoutDashboard, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export function Landing() {
  return (
    <div className="w-full bg-background min-h-screen">
      <Hero />
      <Features />
      <BiometricsCTA />
      <Testimonials />
    </div>
  );
}
