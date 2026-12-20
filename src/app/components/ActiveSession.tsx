import React from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Activity, 
  Heart, 
  Flame, 
  Clock, 
  Zap, 
  ShieldCheck,
  Cpu,
  RefreshCw
} from 'lucide-react';

interface ActiveSessionProps {
  onClose: () => void;
  workoutName: string;
  videoUrl: string;
}

export function ActiveSession({ onClose, workoutName, videoUrl }: ActiveSessionProps) {
  const [stage, setStage] = React.useState<'init' | 'active' | 'complete'>('init');
  const [heartRate, setHeartRate] = React.useState(72);
  const [calories, setCalories] = React.useState(0);
  const [elapsed, setElapsed] = React.useState(0);

  // Simulation loops
  React.useEffect(() => {
    if (stage === 'init') {
      const timer = setTimeout(() => setStage('active'), 3000);
      return () => clearTimeout(timer);
    }

    if (stage === 'active') {
      const hrInterval = setInterval(() => {
        setHeartRate(prev => {
          const change = Math.floor(Math.random() * 5) - 2;
          return Math.min(185, Math.max(110, prev + change + 1));
        });
      }, 1000);

      const calInterval = setInterval(() => {
        setCalories(prev => prev + 0.2);
      }, 500);

      const timeInterval = setInterval(() => {
        setElapsed(prev => prev + 1);
      }, 1000);

      return () => {
        clearInterval(hrInterval);
        clearInterval(calInterval);
        clearInterval(timeInterval);
      };
    }
  }, [stage]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {stage === 'init' && (
          <Motion.div 
            key="init"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="text-center space-y-6"
          >
            <div className="relative">
              <Motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 md:w-48 md:h-48 border-2 border-primary/20 rounded-full border-t-primary shadow-[0_0_50px_rgba(175,255,0,0.2)] mx-auto"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Cpu className="w-10 h-10 text-primary animate-pulse" />
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-white italic tracking-tighter uppercase mb-2">NEURAL_HANDSHAKE</h2>
              <p className="text-primary text-[10px] font-black uppercase tracking-[0.4em] animate-pulse">Initializing Biometric Sync...</p>
            </div>
          </Motion.div>
        )}

        {stage === 'active' && (
          <Motion.div 
            key="active"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative w-full h-full overflow-hidden"
          >
            {/* Background Video */}
            <video 
              src={videoUrl}
              className="fixed inset-0 w-full h-full object-cover opacity-40 grayscale contrast-125"
              autoPlay
              loop
              muted
              playsInline
            />
            
            {/* Scanline Effect */}
            <div className="fixed inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none" />

            {/* HUD Overlay */}
            <div className="relative h-full p-4 md:p-6 lg:p-10 flex flex-col justify-between z-10">
              {/* Header HUD */}
              <div className="flex justify-between items-start shrink-0">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-2xl">
                    <Activity className="w-4 h-4 text-primary" />
                    <div>
                      <div className="text-[7px] font-black text-gray-500 uppercase tracking-widest">CURRENT PROTOCOL</div>
                      <div className="text-sm md:text-base font-black text-white uppercase italic tracking-tighter">{workoutName}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 text-primary">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                    <span className="text-[9px] font-black uppercase tracking-widest">LIVE STREAM SYNCED</span>
                  </div>
                </div>

                <button 
                  onClick={() => setStage('complete')}
                  className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-full hover:bg-red-500 hover:text-black transition-all group"
                >
                  <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                </button>
              </div>

              {/* Central HUD Elements */}
              <div className="flex-1 flex justify-center items-center min-h-0">
                {/* Heart Rate Node */}
                <div className="text-center group scale-75 md:scale-100 transition-transform">
                  <div className="relative inline-block">
                    <Motion.div 
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity }}
                      className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"
                    />
                    <div className="relative w-28 h-28 md:w-32 md:h-32 border-2 border-primary/20 rounded-full flex items-center justify-center bg-black/40 backdrop-blur-xl">
                      <div className="text-center">
                        <Heart className="w-5 h-5 text-primary mx-auto mb-1 animate-pulse" />
                        <div className="text-3xl md:text-4xl font-black text-white italic tracking-tighter leading-none">{heartRate}</div>
                        <div className="text-[7px] font-black text-gray-500 uppercase tracking-widest">BPM</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer HUD */}
              <div className="grid grid-cols-3 gap-2 md:gap-4 lg:gap-6 shrink-0">
                {[
                  { icon: Clock, label: "ELAPSED", val: formatTime(elapsed), color: "text-primary", bg: "bg-primary/10" },
                  { icon: Flame, label: "ENERGY", val: `${Math.floor(calories)}`, color: "text-orange-500", bg: "bg-orange-500/10" },
                  { icon: Zap, label: "LOAD", val: `${(45 + (elapsed / 10)).toFixed(1)}%`, color: "text-blue-500", bg: "bg-blue-500/10" }
                ].map((stat, i) => (
                  <div key={i} className="bg-black/40 backdrop-blur-xl border border-white/10 p-3 md:p-5 lg:p-6 rounded-2xl md:rounded-3xl flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-2 md:gap-5 justify-center md:justify-start">
                    <div className={`p-2 md:p-3 ${stat.bg} rounded-xl`}>
                      <stat.icon className={`w-4 h-4 md:w-6 md:h-6 ${stat.color}`} />
                    </div>
                    <div>
                      <div className="text-[6px] md:text-[8px] font-black text-gray-500 uppercase tracking-widest mb-0.5">{stat.label}</div>
                      <div className="text-lg md:text-2xl font-black text-white italic tabular-nums">{stat.val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Motion.div>
        )}

        {stage === 'complete' && (
          <Motion.div 
            key="complete"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-lg p-12 bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-3xl"
          >
            <div className="w-24 h-24 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(175,255,0,0.2)]">
              <ShieldCheck className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-4">PROTOCOL CONCLUDED</h2>
            <p className="text-gray-500 font-medium mb-12 uppercase tracking-widest text-xs">Biometric data has been successfully synchronized with the central performance node.</p>
            
            <div className="grid grid-cols-2 gap-6 mb-12">
              <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">TOTAL CALS</div>
                <div className="text-2xl font-black text-white italic">{Math.floor(calories)}</div>
              </div>
              <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">PEAK HR</div>
                <div className="text-2xl font-black text-white italic">{heartRate}</div>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="w-full bg-primary text-black py-6 rounded-full font-black uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_40px_rgba(175,255,0,0.2)]"
            >
              RETURN TO CONSOLE
            </button>
          </Motion.div>
        )}
      </AnimatePresence>
    </Motion.div>
  );
}
