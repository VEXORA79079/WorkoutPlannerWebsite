import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Cpu, 
  Zap, 
  Activity, 
  Users, 
  Timer,
  Terminal,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';

export function DeployProtocol() {
  const navigate = useNavigate();
  const [isDeploying, setIsDeploying] = React.useState(false);
  const [step, setStep] = React.useState(0);
  const [config, setConfig] = React.useState({
    intensity: 'high',
    duration: '45',
    athletes: 'global'
  });

  const handleDeploy = async () => {
    setIsDeploying(true);
    // Simulate multi-stage neural handshake deployment
    await new Promise(r => setTimeout(r, 800));
    setStep(1);
    await new Promise(r => setTimeout(r, 1200));
    setStep(2);
    await new Promise(r => setTimeout(r, 1000));
    setStep(3);
    await new Promise(r => setTimeout(r, 800));
    
    toast.success('PROTOCOL_DEPLOYED: All nodes synchronized.');
    navigate('/admin/portals');
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Background FX */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[160px] pointer-events-none animate-pulse" />
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link to="/admin/portals" className="inline-flex items-center gap-3 text-primary/60 hover:text-primary transition-colors mb-12 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">RETURN_TO_PORTALS</span>
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 flex items-center gap-2">
              <Zap className="w-3 h-3 text-primary" />
              <span className="text-[8px] font-black uppercase tracking-widest text-primary">INITIALIZING_NEW_PROTOCOL</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter leading-none mb-16">
            Protocol <span className="text-primary">Deployment</span>.
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Configuration Side */}
            <div className="space-y-8">
              <div className="bg-white/[0.02] backdrop-blur-3xl p-8 rounded-[2.5rem] border border-white/5 space-y-8">
                <div>
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-4">Neural Intensity Level</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['LOW', 'MED', 'HIGH'].map(level => (
                      <button 
                        key={level}
                        onClick={() => setConfig({...config, intensity: level.toLowerCase()})}
                        className={`py-4 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${config.intensity === level.toLowerCase() ? 'bg-primary border-primary text-black shadow-[0_0_20px_rgba(175,255,0,0.2)]' : 'bg-white/5 border-white/10 text-gray-500 hover:text-white hover:border-white/20'}`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-4">Session Duration (MIN)</label>
                  <div className="relative">
                    <Timer className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                    <select 
                      value={config.duration}
                      onChange={(e) => setConfig({...config, duration: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 text-white pl-12 pr-4 py-4 rounded-xl focus:border-primary/50 focus:outline-none appearance-none font-black text-sm"
                    >
                      <option value="15">15 MINUTES</option>
                      <option value="30">30 MINUTES</option>
                      <option value="45">45 MINUTES</option>
                      <option value="60">60 MINUTES</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-4">Target Athlete Nodes</label>
                  <div className="relative">
                    <Users className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                    <select 
                      value={config.athletes}
                      onChange={(e) => setConfig({...config, athletes: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 text-white pl-12 pr-4 py-4 rounded-xl focus:border-primary/50 focus:outline-none appearance-none font-black text-sm"
                    >
                      <option value="global">GLOBAL BROADCAST (ALL)</option>
                      <option value="zenith">ZENITH-LEVEL ONLY</option>
                      <option value="alpha">ALPHA_TEST_GROUP</option>
                    </select>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleDeploy}
                disabled={isDeploying}
                className="w-full bg-primary text-black py-6 rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs hover:bg-white transition-all shadow-[0_0_50px_rgba(175,255,0,0.15)] flex items-center justify-center gap-4 group active:scale-[0.98]"
              >
                {isDeploying ? <Loader2 className="animate-spin" /> : <div className="flex items-center gap-4">INITIALIZE_DEPLOYMENT <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></div>}
              </button>
            </div>

            {/* Status Side */}
            <div className="bg-white/[0.02] backdrop-blur-3xl rounded-[2.5rem] border border-white/5 p-8 relative overflow-hidden flex flex-col">
              <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
                <div className="flex items-center gap-3">
                  <Activity className={`w-5 h-5 ${isDeploying ? 'text-primary animate-pulse' : 'text-gray-600'}`} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-white">Handshake_Terminal</span>
                </div>
                <div className="text-[8px] font-black text-primary/40 uppercase tracking-widest">STABLE_CONNECTION</div>
              </div>

              <div className="flex-grow space-y-6 font-mono text-[10px] text-gray-500 overflow-y-auto max-h-[300px] scrollbar-hide">
                <AnimatePresence mode="popLayout">
                  {isDeploying && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <p className="text-primary italic">[{new Date().toLocaleTimeString()}] INITIATING_NEURAL_LINK...</p>
                      {step >= 1 && <p className="text-indigo-400">[{new Date().toLocaleTimeString()}] SYNCING_BIOMETRIC_NODES... OK</p>}
                      {step >= 2 && <p className="text-white">[{new Date().toLocaleTimeString()}] UPLOADING_PROTOCOL_PAYLOAD... 100%</p>}
                      {step >= 3 && <p className="text-primary italic">[{new Date().toLocaleTimeString()}] GLOBAL_HANDSHAKE_COMPLETE.</p>}
                      <div className="pt-4 flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-primary" />
                        <span className="w-2 h-4 bg-primary animate-pulse" />
                      </div>
                    </motion.div>
                  )}
                  {!isDeploying && (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                      <Cpu className="w-12 h-12 text-white/5 mb-4" />
                      <p className="uppercase tracking-[0.2em] font-black text-white/20">Awaiting Deployment Command</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/5">
                <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-[0.3em] mb-3">
                  <span className="text-gray-500">Node_Sync_Progress</span>
                  <span className="text-primary">{isDeploying ? (step === 3 ? '100%' : step === 2 ? '75%' : '45%') : '0%'}</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: isDeploying ? (step === 3 ? '100%' : step === 2 ? '75%' : '45%') : '0%' }}
                    className="h-full bg-primary shadow-[0_0_10px_rgba(175,255,0,0.5)]" 
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
