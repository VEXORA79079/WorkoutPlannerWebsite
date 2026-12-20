import React from 'react';
import { motion as Motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Flame, 
  Dumbbell, 
  Loader2, 
  Plus, 
  Calendar, 
  Activity, 
  Heart,
  TrendingUp,
  ChevronRight,
  ArrowRight,
  Clock,
  Target,
  Zap,
  Cpu,
  BarChart3,
  ShieldAlert,
  ChevronDown,
  ArrowUp,
  Brain,
  Coffee,
  Moon,
  Wind
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { VideoLibrary } from '../components/VideoLibrary';
import { ActiveSession } from '../components/ActiveSession';
import { LogProtocolModal } from '../components/LogProtocolModal';
import { Link, useSearchParams } from 'react-router';
import { supabase } from '../../utils/supabase/client';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import * as kv from '/supabase/functions/server/kv_store';

export function Dashboard() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [isAdmin, setIsAdmin] = React.useState(false);
  const [isSessionActive, setIsSessionActive] = React.useState(false);
  const [isLogModalOpen, setIsLogModalOpen] = React.useState(false);
  const [recentWorkouts, setRecentWorkouts] = React.useState<any[]>([]);
  const [selectedWorkout, setSelectedWorkout] = React.useState<any>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const fetchWorkouts = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/get-workouts`, {
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
          'apikey': publicAnonKey
        }
      });
      if (response.ok) {
        const data = await response.json();
        setRecentWorkouts(data.workouts || []);
      }
    } catch (e) {
      console.error("Failed to fetch workouts", e);
    }
  };

  React.useEffect(() => {
    // Check auth and setup
    const init = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          // Check for admin role if needed
          setIsAdmin(true);
          await fetchWorkouts();

          // Check for handshake completion
          const hasHandshaked = sessionStorage.getItem('handshake_complete');
          if (hasHandshaked) {
            toast.success('NEURAL_HANDSHAKE_VERIFIED: Connection Stable', {
              description: 'Biometric sync completed with Core Node.',
              icon: <Zap className="w-4 h-4 text-primary" />,
              className: 'bg-black border-primary/20 text-white'
            });
            sessionStorage.removeItem('handshake_complete');
          }
          
          // Check for auto-start param
          if (searchParams.get('start') === 'true') {
            setSelectedWorkout({
              title: "NEURAL PERFORMANCE",
              videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-man-working-out-in-the-gym-4759-large.mp4"
            });
            setIsSessionActive(true);
            // Clear the param
            const newParams = new URLSearchParams(searchParams);
            newParams.delete('start');
            setSearchParams(newParams, { replace: true });
          }

          // Check for log protocol param
          if (searchParams.get('log') === 'true') {
            setIsLogModalOpen(true);
            const newParams = new URLSearchParams(searchParams);
            newParams.delete('log');
            setSearchParams(newParams, { replace: true });
          }
        }
      } catch (e) {
        console.error("Auth init failed", e);
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, [searchParams, setSearchParams]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6">
        <div className="relative">
          <Motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 border-2 border-primary/20 rounded-full border-t-primary"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Cpu className="w-8 h-8 text-primary animate-pulse" />
          </div>
        </div>
        <div className="text-[10px] font-black uppercase tracking-[0.5em] text-primary animate-pulse">Syncing Biometrics...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black relative">
      <Motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-[0%]"
        style={{ scaleX }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/5 px-8 py-6">
        <div className="max-w-[1800px] mx-auto flex justify-between items-center">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-2xl font-black italic tracking-tighter group flex items-center gap-3">
              <div className="w-8 h-8 bg-primary text-black flex items-center justify-center rounded-lg group-hover:rotate-12 transition-transform">FP</div>
              FITPATH<span className="text-primary text-4xl leading-none">.</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6 ml-12">
              <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-white transition-colors">CONSOLE</button>
              <button className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors">METRICS</button>
              <button className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors">NUTRITION</button>
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 bg-white/5 px-4 py-2 rounded-2xl border border-white/5">
              <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
              <div className="text-[10px] font-black uppercase tracking-widest text-primary">Live Neural Stream</div>
            </div>
            <div className="w-12 h-12 bg-white/10 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer group">
              <Plus className="w-6 h-6 group-hover:text-black transition-colors" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1800px] mx-auto px-8 py-12">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
          
          {/* Left Column - Primary Metrics */}
          <div className="xl:col-span-8 space-y-10">
            {/* Hero Metric */}
            <div className="relative overflow-hidden bg-white/5 border border-white/10 p-12 rounded-[3rem] group">
              <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[150px] -mr-40 -mt-40 pointer-events-none" />
              
              <div className="flex flex-col md:flex-row justify-between items-end gap-12 relative z-10">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <Activity className="text-primary w-6 h-6" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 italic">Core Readiness Index</span>
                  </div>
                  <h1 className="text-9xl font-black italic tracking-tighter leading-none text-white">
                    94<span className="text-primary text-4xl">.8</span>
                  </h1>
                  <div className="flex gap-4">
                    <div className="px-4 py-2 bg-primary/10 rounded-full border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest">Optimal Sync</div>
                    <div className="px-4 py-2 bg-white/5 rounded-full border border-white/10 text-white/50 text-[10px] font-black uppercase tracking-widest">+2.4% vs Prev</div>
                  </div>
                </div>

                <div className="flex-1 w-full h-[200px] max-w-md min-w-0">
                   <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                    <AreaChart data={[
                      { v: 65 }, { v: 72 }, { v: 68 }, { v: 85 }, { v: 82 }, { v: 94 }
                    ]}>
                      <defs>
                        <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#AFFF00" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#AFFF00" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area 
                        type="monotone" 
                        dataKey="v" 
                        stroke="#AFFF00" 
                        strokeWidth={4} 
                        fillOpacity={1} 
                        fill="url(#colorMetric)" 
                        animationDuration={2000}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Performance Nodes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Zap, label: "Power Output", val: "382", unit: "W", color: "text-blue-500", bg: "bg-blue-500/10" },
                { icon: Heart, label: "Recovery HR", val: "54", unit: "BPM", color: "text-red-500", bg: "bg-red-500/10" },
                { icon: Wind, label: "Oxygen Cap", val: "68", unit: "VO2", color: "text-primary", bg: "bg-primary/10" }
              ].map((node, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] hover:border-white/20 transition-all cursor-pointer group">
                  <div className={`w-12 h-12 ${node.bg} ${node.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <node.icon className="w-6 h-6" />
                  </div>
                  <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{node.label}</div>
                  <div className="text-3xl font-black italic tracking-tighter text-white">
                    {node.val}<span className="text-xs text-gray-500 ml-1">{node.unit}</span>
                  </div>
                </div>
              ))}
            </div>

            <VideoLibrary onStartSession={(workout) => {
              setSelectedWorkout(workout);
              setIsSessionActive(true);
            }} />

            {/* Protocol History */}
            <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 italic">Recent Protocols</span>
                </div>
                <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-white transition-colors">View All</button>
              </div>

              <div className="space-y-4">
                {recentWorkouts.length === 0 ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                      <ShieldAlert className="w-6 h-6 text-white/10" />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20">No protocol data ingested</p>
                  </div>
                ) : (
                  recentWorkouts.slice(0, 5).map((workout: any, i: number) => (
                    <Motion.div 
                      key={workout.id || i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center justify-between p-6 bg-white/5 border border-white/5 rounded-[2rem] hover:bg-white/10 transition-colors group"
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary transition-colors">
                          <Dumbbell className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
                        </div>
                        <div>
                          <div className="text-sm font-black italic text-white uppercase tracking-tighter">{workout.workoutName}</div>
                          <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{new Date(workout.createdAt).toLocaleDateString()} • {workout.duration} MIN</div>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                        workout.intensity === 'EXTREME' ? 'bg-red-500/20 text-red-500' : 
                        workout.intensity === 'HIGH' ? 'bg-orange-500/20 text-orange-500' :
                        'bg-primary/20 text-primary'
                      }`}>
                        {workout.intensity}
                      </div>
                    </Motion.div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Secondary Data */}
          <div className="xl:col-span-4 space-y-10">
            {/* Quick Actions */}
            <div className="space-y-4">
              <button 
                onClick={() => setIsLogModalOpen(true)}
                className="w-full group bg-primary text-black px-12 py-8 rounded-[2.5rem] shadow-[0_0_50px_rgba(175,255,0,0.1)] flex items-center gap-6 transition-all hover:bg-white active:scale-95 text-left"
              >
                <div className="p-4 bg-black/10 rounded-2xl group-hover:rotate-12 transition-transform">
                  <Dumbbell className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">DATA INGESTION</div>
                  <div className="text-2xl font-black uppercase italic tracking-tighter leading-none">LOG PROTOCOL</div>
                </div>
              </button>
              
              <button 
                onClick={() => {
                  setSelectedWorkout({
                    title: "NEURAL PERFORMANCE",
                    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-man-working-out-in-the-gym-4759-large.mp4"
                  });
                  setIsSessionActive(true);
                }}
                className="w-full group bg-white text-black px-12 py-8 rounded-[2.5rem] shadow-[0_0_50px_rgba(255,255,255,0.05)] flex items-center gap-6 transition-all hover:bg-primary active:scale-95 border border-white/10"
              >
                <div className="p-4 bg-black/10 rounded-2xl group-hover:rotate-12 transition-transform">
                  <Activity className="w-8 h-8" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">REAL-TIME SYNC</div>
                  <div className="text-2xl font-black uppercase italic tracking-tighter leading-none">START SESSION</div>
                </div>
              </button>
            </div>

            {/* Neural Insights */}
            <div className="bg-black/40 border border-white/10 rounded-[3rem] p-8 space-y-8 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Brain className="w-5 h-5 text-primary" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic">Neural Handshake</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </div>

              <div className="space-y-6">
                <Link to="/zenith-mode" className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-3 block hover:border-primary/50 hover:bg-white/10 transition-all group">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className="text-[8px] font-black uppercase tracking-widest text-primary">Critical Alert</span>
                  </div>
                  <p className="text-xs text-gray-400 font-medium leading-relaxed uppercase italic">
                    Muscle fatigue threshold reached in Lower Node. Suggest 12m cold-sync recovery protocol.
                  </p>
                  <div className="flex items-center gap-2 text-[10px] font-black text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    INITIALIZE ZENITH MODE <ArrowRight size={10} />
                  </div>
                </Link>
                
                <div className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-3">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-blue-500" />
                    <span className="text-[8px] font-black uppercase tracking-widest text-blue-500">Goal Protocol</span>
                  </div>
                  <p className="text-xs text-gray-400 font-medium leading-relaxed uppercase italic">
                    92% towards Hypertrophy baseline. 3 intense sessions remaining this cycle.
                  </p>
                </div>
              </div>
            </div>

            {/* Ingestion Hub */}
            <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <Coffee className="w-5 h-5 text-orange-500" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Ingestion In</span>
                </div>
                <div className="text-xl font-black italic text-white">2,840<span className="text-[10px] ml-1 uppercase text-gray-500">kcal</span></div>
              </div>
              
              <div className="space-y-4">
                {[
                  { label: "Protein", p: 85, color: "bg-primary" },
                  { label: "Carbs", p: 40, color: "bg-blue-500" },
                  { label: "Fats", p: 65, color: "bg-orange-500" }
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[8px] font-black uppercase tracking-widest text-gray-500 italic">
                      <span>{item.label}</span>
                      <span>{item.p}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <Motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.p}%` }}
                        transition={{ duration: 1.5, delay: i * 0.2 }}
                        className={`h-full ${item.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      
      <AnimatePresence>
        {isSessionActive && (
          <ActiveSession 
            workoutName={selectedWorkout?.title || "NEURAL PERFORMANCE"}
            videoUrl={selectedWorkout?.videoUrl || "https://assets.mixkit.co/videos/preview/mixkit-man-working-out-in-the-gym-4759-large.mp4"}
            onClose={() => {
              setIsSessionActive(false);
              setSelectedWorkout(null);
            }}
          />
        )}
        {isLogModalOpen && (
          <LogProtocolModal 
            onClose={() => setIsLogModalOpen(false)} 
            onSuccess={fetchWorkouts}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default Dashboard;
