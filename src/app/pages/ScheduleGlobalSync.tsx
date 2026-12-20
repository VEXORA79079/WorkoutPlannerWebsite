import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Bell, 
  Zap, 
  Activity, 
  RefreshCcw, 
  Timer,
  CheckCircle2,
  ChevronRight,
  Database,
  Cpu
} from 'lucide-react';
import { Link } from 'react-router';
import { toast } from 'sonner';

export function ScheduleGlobalSync() {
  const [isScheduling, setIsScheduling] = React.useState(false);
  const [countdown, setCountdown] = React.useState(124); // 2:04 in seconds
  const [syncStatus, setSyncStatus] = React.useState<'IDLE' | 'PREPARING' | 'SYNCING'>('IDLE');

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSyncNow = () => {
    setSyncStatus('PREPARING');
    setTimeout(() => {
      setSyncStatus('SYNCING');
      setTimeout(() => {
        setSyncStatus('IDLE');
        toast.success('GLOBAL_BIOMETRIC_SYNC_COMPLETE: All active nodes are unified.');
        setCountdown(3600); // Reset to 1 hour
      }, 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 relative overflow-hidden font-sans">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[160px] pointer-events-none animate-pulse" />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '50px 50px' }} />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link to="/admin/portals" className="inline-flex items-center gap-3 text-primary/60 hover:text-primary transition-colors mb-12 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">RETURN_TO_PORTALS</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 flex items-center gap-2">
                  <Calendar className="w-3 h-3 text-primary" />
                  <span className="text-[8px] font-black uppercase tracking-widest text-primary">BIOMETRIC_SYNC_CONTROL</span>
                </div>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white uppercase italic tracking-tighter leading-none">
                Global <span className="text-primary">Sync</span>.
              </h1>
            </div>
            
            <div className="bg-white/[0.03] backdrop-blur-3xl border border-white/10 p-8 rounded-[2.5rem] flex items-center gap-12 shadow-2xl relative group overflow-hidden">
               <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all" />
               <div className="relative z-10">
                 <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">NEXT_GLOBAL_SYNC</div>
                 <div className="text-5xl font-black text-white tabular-nums tracking-tighter italic uppercase">{formatTime(countdown)}</div>
               </div>
               <div className="relative z-10">
                 <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">STATUS</div>
                 <div className="text-xl font-black text-white uppercase italic tracking-tighter">{syncStatus === 'IDLE' ? 'NODE_STABLE' : syncStatus}</div>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bg-white/[0.02] backdrop-blur-3xl p-10 rounded-[3rem] border border-white/5 space-y-10">
                <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter flex items-center gap-4">
                  <RefreshCcw className="w-6 h-6 text-primary" />
                  Schedule Interval
                </h3>
                
                <div className="space-y-6">
                  <button className="w-full flex items-center justify-between p-6 rounded-2xl bg-primary text-black font-black uppercase tracking-widest text-[10px] transition-all shadow-[0_0_30px_rgba(175,255,0,0.1)] group">
                    <div className="flex items-center gap-4">
                      <Clock className="w-5 h-5" />
                      EVERY 60 MINUTES
                    </div>
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                  <button className="w-full flex items-center justify-between p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-gray-500 font-black uppercase tracking-widest text-[10px] hover:text-white hover:bg-white/5 transition-all group">
                    <div className="flex items-center gap-4">
                      <Clock className="w-5 h-5" />
                      EVERY 6 HOURS
                    </div>
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="w-full flex items-center justify-between p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-gray-500 font-black uppercase tracking-widest text-[10px] hover:text-white hover:bg-white/5 transition-all group">
                    <div className="flex items-center gap-4">
                      <Clock className="w-5 h-5" />
                      ON_DEMAND_ONLY
                    </div>
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="pt-6 border-t border-white/5 flex flex-col gap-6">
                  <button 
                    onClick={handleSyncNow}
                    disabled={syncStatus !== 'IDLE'}
                    className="w-full bg-white text-black py-6 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-primary transition-all flex items-center justify-center gap-4 active:scale-[0.98] disabled:opacity-50"
                  >
                    {syncStatus === 'IDLE' ? (
                      <div className="flex items-center gap-4">
                        <Zap className="w-5 h-5 fill-current" />
                        OVERRIDE_AND_SYNC_NOW
                      </div>
                    ) : (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white/[0.02] backdrop-blur-3xl rounded-[3rem] border border-white/5 p-10 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                    <Database className="w-32 h-32" />
                 </div>
                 <h3 className="text-xl font-black text-white uppercase italic tracking-tighter mb-10 relative z-10 flex items-center gap-3">
                    <Bell className="w-5 h-5 text-indigo-400" />
                    Sync Notification Hub
                 </h3>
                 <div className="space-y-6 relative z-10">
                   <div className="p-5 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center gap-5 group/item hover:bg-white/5 transition-all">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Activity className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-[10px] font-black text-white uppercase tracking-widest">Global Broadcast</div>
                        <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest leading-none mt-1">Notify all active athlete nodes via push.</p>
                      </div>
                      <div className="ml-auto w-10 h-6 bg-primary rounded-full p-1 relative">
                        <div className="w-4 h-4 bg-black rounded-full ml-auto shadow-md" />
                      </div>
                   </div>
                   <div className="p-5 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center gap-5 group/item hover:bg-white/5 transition-all opacity-50">
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                        <Cpu className="w-5 h-5 text-indigo-400" />
                      </div>
                      <div>
                        <div className="text-[10px] font-black text-white uppercase tracking-widest">Neural Calibration</div>
                        <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest leading-none mt-1">Force recalibration of biometric sensors.</p>
                      </div>
                      <div className="ml-auto w-10 h-6 bg-white/10 rounded-full p-1 relative">
                        <div className="w-4 h-4 bg-black rounded-full shadow-md" />
                      </div>
                   </div>
                 </div>
              </div>

              <div className="bg-primary text-black rounded-[3rem] p-10 shadow-2xl relative overflow-hidden flex items-center justify-between group">
                <div className="relative z-10 max-w-[60%]">
                  <h3 className="text-2xl font-black uppercase italic tracking-tighter leading-none mb-3">Core Health</h3>
                  <p className="text-[9px] font-black uppercase tracking-widest opacity-70">Unified platform synchronization is currently operating at optimal efficiency (99.99%).</p>
                </div>
                <div className="w-20 h-20 rounded-full border-4 border-black/10 flex items-center justify-center text-2xl font-black italic relative z-10">
                  A+
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                  <Activity className="w-40 h-40" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Loader2({ className }: { className?: string }) {
  return <RefreshCcw className={`animate-spin ${className}`} />;
}
