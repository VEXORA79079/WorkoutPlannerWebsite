import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Target, 
  BarChart3, 
  Users, 
  ShieldCheck, 
  Trophy 
} from 'lucide-react';

const features = [
  {
    icon: <Target className="w-8 h-8 text-primary" />,
    title: "Precision Targeting",
    description: "Whether you're looking to shred fat, build mass, or peak for performance, we engineer every path."
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-primary" />,
    title: "Neural Analytics",
    description: "Visual biometric data and deep performance analytics help you monitor your evolution with surgical precision."
  },
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: "Reactive Routines",
    description: "Our dynamic engine adapts your training volume and intensity based on your actual daily output."
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Elite Network",
    description: "Join a high-performance community of athletes sharing advanced protocols and competitive benchmarks."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: "Bio-Verification",
    description: "Every protocol is triple-verified by elite performance coaches and professional sports scientists."
  },
  {
    icon: <Trophy className="w-8 h-8 text-primary" />,
    title: "System Rewards",
    description: "Unlock exclusive gear and achievement nodes as you dominate your weekly performance cycles."
  }
];

export function Features() {
  return (
    <section id="features" className="py-32 bg-background overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6"
          >
            SYSTEM CAPABILITIES
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black text-white mt-4 mb-8 tracking-tighter uppercase italic"
          >
            Engineered for <span className="text-primary underline underline-offset-[12px] decoration-4">Power</span>.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            The FitPath architecture provides the raw tools required to maintain peak output and accelerate your biometric evolution.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-10 rounded-[2.5rem] border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-primary/30 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="mb-8 p-5 rounded-2xl bg-white/5 border border-white/5 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-500 inline-block shadow-xl">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-black text-white mb-4 tracking-tight uppercase italic">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed font-medium">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[180px] translate-y-1/2 translate-x-1/4 pointer-events-none" />
    </section>
  );
}
