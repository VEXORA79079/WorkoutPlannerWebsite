import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Star, 
  ChevronRight, 
  ChevronLeft,
  X
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const videos = [
  {
    id: 1,
    title: "RECOVERY FLOW : ZENITH MODE",
    trainer: "ARIA THORNE",
    duration: "15 MIN",
    intensity: "VERY LOW",
    rating: "4.9",
    category: "YOGA",
    thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2070&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-woman-doing-yoga-exercises-4739-large.mp4"
  },
  {
    id: 2,
    title: "ENDURANCE LAB : OXYGEN FLOW",
    trainer: "COACH MARCUS",
    duration: "60 MIN",
    intensity: "HIGH",
    rating: "4.8",
    category: "RUNNING",
    thumbnail: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=2070&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-man-running-on-the-beach-1191-large.mp4"
  },
  {
    id: 3,
    title: "POWER PLYOS : VERTICAL THRUST",
    trainer: "JORDAN LEE",
    duration: "35 MIN",
    intensity: "EXTREME",
    rating: "5.0",
    category: "HIIT",
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-man-working-out-in-the-gym-4759-large.mp4"
  },
  {
    id: 4,
    title: "UPPER BODY POWER : ALPHA STRENG1",
    trainer: "COACH ALEX RIVERA",
    duration: "45 MIN",
    intensity: "HIGH",
    rating: "4.9",
    category: "STRENGTH",
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-muscular-man-lifting-weights-4743-large.mp4"
  },
  {
    id: 5,
    title: "HIIT BLAST : NEURAL CORE",
    trainer: "SARAH JENKINS",
    duration: "30 MIN",
    intensity: "EXTREME",
    rating: "5.0",
    category: "CARDIO",
    thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-fitness-woman-jumping-rope-in-the-gym-4762-large.mp4"
  }
];

function NextArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      className="absolute right-0 top-[60%] -translate-y-1/2 z-20 w-14 h-14 bg-white/10 backdrop-blur-3xl border border-white/10 rounded-full text-white hover:bg-primary hover:text-black transition-all flex items-center justify-center shadow-2xl group active:scale-90"
      onClick={onClick}
    >
      <ChevronRight className="w-8 h-8" />
    </button>
  );
}

function PrevArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      className="absolute left-0 top-[60%] -translate-y-1/2 z-20 w-14 h-14 bg-white/10 backdrop-blur-3xl border border-white/10 rounded-full text-white hover:bg-primary hover:text-black transition-all flex items-center justify-center shadow-2xl group active:scale-90"
      onClick={onClick}
    >
      <ChevronLeft className="w-8 h-8" />
    </button>
  );
}

interface VideoLibraryProps {
  onStartSession?: (workout: any) => void;
}

export function VideoLibrary({ onStartSession }: VideoLibraryProps) {
  const [activeVideo, setActiveVideo] = React.useState<any>(null);

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1536,
        settings: { slidesToShow: 4 }
      },
      {
        breakpoint: 1280,
        settings: { slidesToShow: 3 }
      },
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 }
      }
    ]
  };

  return (
    <section className="py-12 bg-black relative" id="video-library">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative">
          <Slider {...sliderSettings}>
            {videos.map((video) => (
              <div key={video.id} className="px-2">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="group cursor-pointer"
                  onClick={() => setActiveVideo(video)}
                >
                  {/* Image Container with Centered Duration */}
                  <div className="relative mb-6">
                    <div className="w-full aspect-square rounded-full overflow-hidden border border-white/5 group-hover:border-primary/40 transition-all duration-700 bg-white/5 shadow-xl">
                      <ImageWithFallback 
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition-all duration-1000"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
                    </div>
                    
                    {/* Centered Duration Text - Matching Image Layout */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <div className="flex flex-col items-center">
                        <span className="text-2xl font-black text-primary tracking-tighter leading-none">{video.duration.split(' ')[0]}</span>
                        <span className="text-[10px] font-black text-primary tracking-[0.2em] uppercase italic">{video.duration.split(' ')[1]}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content - Category & Rating */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[8px] font-black text-primary tracking-[0.2em] uppercase">{video.category}</span>
                    <div className="flex items-center gap-1 text-primary">
                      <Star className="w-3 h-3 fill-primary" />
                      <span className="text-[10px] font-black italic">{video.rating}</span>
                    </div>
                  </div>

                  {/* Title - Compact, Italicized */}
                  <div className="mb-6 h-16">
                    <h3 className="text-lg font-black text-white leading-tight uppercase italic tracking-tighter group-hover:text-primary transition-colors duration-300 line-clamp-2">
                      {video.title}
                    </h3>
                  </div>

                  {/* Trainer Info */}
                  <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                    <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[8px] font-black italic text-gray-500">
                      {video.trainer.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] font-black text-gray-500 tracking-[0.2em] uppercase">{video.trainer}</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Video Player Modal */}
        <AnimatePresence>
          {activeVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] overflow-y-auto bg-black/98 backdrop-blur-2xl px-4 py-8 md:p-12"
              onClick={() => setActiveVideo(null)}
            >
              <div className="min-h-full flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.9, y: 40 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9, y: 40 }}
                  className="w-full max-w-6xl bg-[#080808] rounded-[3rem] overflow-hidden shadow-2xl border border-white/10"
                  onClick={e => e.stopPropagation()}
                >
                  <div className="relative aspect-video bg-black overflow-hidden group/player">
                    <video 
                      src={activeVideo.videoUrl} 
                      className="w-full h-full object-cover"
                      autoPlay 
                      loop 
                      muted 
                      controls
                      playsInline
                    />
                    <button 
                      onClick={() => setActiveVideo(null)}
                      className="absolute top-6 right-6 p-3 bg-black/60 hover:bg-white/10 rounded-full text-white transition-all border border-white/10 z-50 opacity-0 group-hover/player:opacity-100 backdrop-blur-md"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="p-8 md:p-12">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                      <div>
                        <div className="flex items-center gap-4 mb-4">
                          <span className="px-3 py-1 bg-primary/10 rounded-lg text-[10px] font-black text-primary uppercase tracking-widest border border-primary/20">
                            {activeVideo.category}
                          </span>
                          <span className="text-gray-500 font-black text-[10px] uppercase tracking-widest">{activeVideo.duration} • {activeVideo.intensity} INTENSITY</span>
                        </div>
                        <h4 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase italic leading-tight mb-4">{activeVideo.title}</h4>
                        <p className="text-lg text-gray-500 font-medium italic">Master protocol led by {activeVideo.trainer}.</p>
                      </div>
                      
                      <button 
                        onClick={() => {
                          if (onStartSession) {
                            onStartSession(activeVideo);
                            setActiveVideo(null);
                          }
                        }}
                        className="whitespace-nowrap px-10 py-5 bg-primary text-black rounded-full text-xs font-black uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_50px_rgba(175,255,0,0.1)] active:scale-95"
                      >
                        START SESSION
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
