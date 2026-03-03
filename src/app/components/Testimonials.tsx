import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const testimonials = [
  {
    name: "ALEX RIVERS",
    role: "ELITE MARATHONER",
    quote: "FitPath recalibrated my entire training cycle. The predictive analytics are surgical.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjB3b21hbiUyMGZpdG5lc3N8ZW58MXx8fHwxNzcyMjYwODUwfDA&ixlib=rb-4.1.0&q=80&w=200"
  },
  {
    name: "JORDAN SMITH",
    role: "PRO BODYBUILDER",
    quote: "I've run every protocol on the market. This is the first system that matches my intensity.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjBtYW4lMjBmaXRuZXNzfGVufDF8fHx8MTc3MjI2MDg1MHww&ixlib=rb-4.1.0&q=80&w=200"
  },
  {
    name: "SARAH CHEN",
    role: "MOBILITY COACH",
    quote: "The interface is pure focus. My athletes stay in the zone and deliver results every time.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjB3b21hbiUyMGZpdG5lc3N8ZW58MXx8fHwxNzcyMjYwODUwfDA&ixlib=rb-4.1.0&q=80&w=200"
  }
];

export function Testimonials() {
  return (
    <section className="py-32 bg-background overflow-hidden relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6"
          >
            SYSTEM REVIEWS
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl lg:text-7xl font-black text-white tracking-tighter mb-8 uppercase italic"
          >
            Trusted by the <span className="text-primary italic">Elite</span>.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            Thousands of high-performance athletes have synchronized their training with our architecture.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-12 rounded-[2.5rem] bg-white/[0.02] backdrop-blur-3xl border border-white/5 hover:border-primary/20 transition-all duration-500 relative group"
            >
              <Quote className="absolute top-10 right-10 w-16 h-16 text-primary/5 group-hover:text-primary/10 transition-colors duration-500" />
              
              <p className="text-xl font-bold text-white mb-10 leading-relaxed italic tracking-tight relative z-10 uppercase">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-5">
                <div className="relative">
                  <ImageWithFallback 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full border-4 border-background flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-black tracking-tight text-lg italic uppercase leading-none mb-2">{testimonial.name}</h4>
                  <p className="text-primary text-[10px] font-black uppercase tracking-widest">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-full h-full opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(175, 255, 0, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(175, 255, 0, 0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
    </section>
  );
}
