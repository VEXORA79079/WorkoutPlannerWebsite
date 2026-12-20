import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  Brain, 
  Zap, 
  Shield, 
  Play, 
  Pause, 
  Volume2, 
  Maximize, 
  RotateCcw,
  CheckCircle2,
  Lock,
  Wifi,
  ChevronLeft
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router';

export function ZenithMode() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'IDLE' | 'SYNCHRONIZING' | 'ZENITH_ACTIVE' | 'RECOVERY_COMPLETE'>('IDLE');
  const [neuralSync, setNeuralSync] = useState(0);

  useEffect(() => {
    let interval: any;
    if (status === 'SYNCHRONIZING') {
      interval = setInterval(() => {
        setNeuralSync(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setStatus('ZENITH_ACTIVE');
            setIsPlaying(true);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [status]);

  useEffect(() => {
    let interval: any;
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            setStatus('RECOVERY_COMPLETE');
            return 100;
          }
          return prev + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, progress]);

  const handleStartProtocol = () => {
    setStatus('SYNCHRONIZING');
  };

  const videoThumbnail = "https://images.unsplash.com/photo-1604991347727-a237c439b866?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBtZWRpdGF0aW9uJTIwcmVjb3ZlcnklMjBuZW9uJTIwZGFya3xlbnwxfHx8fDE3NzI2MDEyOTd8MA&ixlib=rb-4.1.0&q=80&w=1080";

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12 font-sans selection:bg-cyan-500/30 overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* Back Button */}
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors group">
          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/30">
            <ChevronLeft size={16} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest">Return to Console</span>
        </Link>

        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-8">
          <div className="space-y-2">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-cyan-400 font-mono text-sm tracking-widest"
            >
              <Activity size={14} className="animate-pulse" />
              NEURAL_HANDSHAKE_V2.0
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black tracking-tighter"
            >
              ZENITH <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">MODE</span>
            </motion.h1>
            <p className="text-white/50 max-w-lg text-lg">
              High-intensity bio-neural recovery sequence. Optimizing synaptic flow for maximum athletic performance.
            </p>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col items-end">
              <span className="text-xs text-white/40 font-mono">CONNECTION</span>
              <div className="flex items-center gap-1 text-cyan-400">
                <Wifi size={14} />
                <span className="font-mono text-sm">ENCRYPTED</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs text-white/40 font-mono">STATUS</span>
              <span className="text-sm font-mono text-emerald-400">STABLE</span>
            </div>
          </div>
        </header>

        {/* Main Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Side: Video Player */}
          <div className="lg:col-span-8 space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-3xl group shadow-2xl shadow-cyan-500/5"
            >
              {/* Video Simulated Element */}
              <div className="absolute inset-0">
                <ImageWithFallback 
                  src={videoThumbnail} 
                  alt="Zenith Mode Recovery" 
                  className={`w-full h-full object-cover transition-transform duration-1000 ${isPlaying ? 'scale-110' : 'scale-100'}`}
                />
                {/* Overlays */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 transition-opacity ${isPlaying ? 'opacity-20' : 'opacity-60'}`} />
                
                {/* Animated Scanlines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.01),rgba(0,255,0,0.01),rgba(0,0,255,0.01))] bg-[length:100%_2px,3px_100%] pointer-events-none" />
              </div>

              {/* Player UI */}
              <div className="absolute inset-0 flex items-center justify-center">
                <AnimatePresence>
                  {status === 'IDLE' && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.2 }}
                      onClick={handleStartProtocol}
                      className="group/play relative z-20 w-24 h-24 bg-cyan-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform active:scale-95 shadow-[0_0_50px_rgba(6,182,212,0.5)]"
                    >
                      <Play className="text-black fill-black ml-1" size={32} />
                      <div className="absolute inset-[-10px] border border-cyan-500/30 rounded-full animate-ping" />
                    </motion.button>
                  )}
                  {status === 'SYNCHRONIZING' && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center space-y-4"
                    >
                      <div className="w-16 h-16 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin mx-auto" />
                      <div className="font-mono text-cyan-400 tracking-[0.2em] animate-pulse">
                        SYNCHRONIZING_NEURAL_PATHWAY ({neuralSync}%)
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Video Controls (Static Look) */}
              <div className="absolute bottom-0 left-0 right-0 p-6 space-y-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]" 
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <button onClick={() => setIsPlaying(!isPlaying)} className="hover:text-cyan-400 transition-colors">
                      {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                    </button>
                    <button className="hover:text-cyan-400 transition-colors"><RotateCcw size={18} /></button>
                    <div className="flex items-center gap-2">
                      <Volume2 size={18} />
                      <div className="w-16 h-1 bg-white/20 rounded-full">
                        <div className="w-3/4 h-full bg-white" />
                      </div>
                    </div>
                    <span className="font-mono text-xs opacity-60">
                      {Math.floor((progress * 120) / 100)} / 120 SEC
                    </span>
                  </div>
                  <button className="hover:text-cyan-400 transition-colors"><Maximize size={18} /></button>
                </div>
              </div>

              {/* HUD Elements */}
              <div className="absolute top-6 left-6 flex gap-2">
                <div className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-md text-[10px] font-mono tracking-tighter">
                  CAM_01_RECOVERY
                </div>
                <div className="px-3 py-1 bg-cyan-500/20 backdrop-blur-md border border-cyan-500/30 rounded-md text-[10px] font-mono text-cyan-400">
                  LIVE_METRICS
                </div>
              </div>
            </motion.div>

            {/* Video Meta */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { label: 'BRAIN WAVE', value: 'GAMMA', color: 'text-purple-400', icon: Brain },
                { label: 'RECOVERY RATE', value: '88%', color: 'text-cyan-400', icon: Zap },
                { label: 'BIO_SYMMETRY', value: 'ALIGNING', color: 'text-emerald-400', icon: Shield },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4 backdrop-blur-xl"
                >
                  <div className={`p-2 rounded-lg bg-white/5 ${item.color}`}>
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{item.label}</p>
                    <p className={`font-black text-xl ${item.color}`}>{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Control Panel */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-3xl space-y-8 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl group-hover:bg-cyan-500/10 transition-colors" />
              
              <div className="space-y-2">
                <h3 className="font-bold text-xl flex items-center gap-2">
                  <Lock size={18} className="text-cyan-400" />
                  RECOVERY_FLOW
                </h3>
                <p className="text-sm text-white/40">Automated session initialization protocol.</p>
              </div>

              <div className="space-y-6">
                {[
                  { id: 'S1', label: 'NEURAL_MAPPING', sub: 'Synaptic scan active', complete: status !== 'IDLE' },
                  { id: 'S2', label: 'BIO_FEEDBACK_LOOP', sub: 'Monitoring vitals', complete: status === 'ZENITH_ACTIVE' || status === 'RECOVERY_COMPLETE' },
                  { id: 'S3', label: 'PHASE_SHIFT_INIT', sub: 'Deep recovery mode', complete: status === 'ZENITH_ACTIVE' || status === 'RECOVERY_COMPLETE' },
                  { id: 'S4', label: 'PROTOCOL_ZENITH', sub: 'Peak optimization', complete: status === 'RECOVERY_COMPLETE' },
                ].map((step, i) => (
                  <div key={step.id} className="flex gap-4 relative">
                    {i < 3 && <div className={`absolute left-[11px] top-6 w-[2px] h-10 transition-colors duration-500 ${step.complete ? 'bg-cyan-500' : 'bg-white/10'}`} />}
                    <div className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${step.complete ? 'border-cyan-500 bg-cyan-500 shadow-[0_0_10px_#06b6d4]' : 'border-white/20'}`}>
                      {step.complete ? <CheckCircle2 size={12} className="text-black" /> : <div className="w-1.5 h-1.5 rounded-full bg-white/20" />}
                    </div>
                    <div>
                      <h4 className={`text-xs font-mono transition-colors ${step.complete ? 'text-cyan-400' : 'text-white/40'}`}>{step.label}</h4>
                      <p className="text-[10px] text-white/20 uppercase tracking-tighter">{step.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-mono text-white/40">EFFICIENCY_INDEX</span>
                  <span className="text-xl font-black text-cyan-400">98.4%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '98.4%' }}
                    className="h-full bg-gradient-to-r from-cyan-500 to-purple-500" 
                  />
                </div>
              </div>

              <button 
                disabled={status !== 'IDLE'}
                onClick={handleStartProtocol}
                className={`w-full py-4 rounded-xl font-black text-sm tracking-[0.2em] transition-all duration-300 ${
                  status === 'IDLE' 
                  ? 'bg-white text-black hover:bg-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]' 
                  : 'bg-white/5 text-white/20 cursor-not-allowed'
                }`}
              >
                {status === 'IDLE' ? 'START_PROTOCOL' : status === 'RECOVERY_COMPLETE' ? 'SESSION_ARCHIVED' : 'FLOW_ACTIVE'}
              </button>
            </motion.div>

            {/* Mini Activity Feed */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-xl">
              <h4 className="text-xs font-mono text-white/40 mb-4 tracking-widest">REALTIME_TELEMETRY</h4>
              <div className="space-y-3 font-mono text-[10px]">
                <div className="flex justify-between text-cyan-400">
                  <span>&gt; PULSE_SYNC</span>
                  <span className="animate-pulse">ACTIVE</span>
                </div>
                <div className="flex justify-between text-white/40">
                  <span>&gt; DATA_STREAM_01</span>
                  <span>1.2GB/S</span>
                </div>
                <div className="flex justify-between text-white/40">
                  <span>&gt; ENCRYPTION</span>
                  <span>AES_256</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
