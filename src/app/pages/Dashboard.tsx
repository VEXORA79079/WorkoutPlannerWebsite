import React from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  Flame, 
  Dumbbell, 
  Loader2, 
  Plus, 
  Calendar, 
  Activity, 
  TrendingUp,
  ChevronRight,
  Clock,
  Target,
  Zap,
  Cpu,
  BarChart3,
  ShieldAlert
} from 'lucide-react';
import { supabase } from '../../utils/supabase/client';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { toast } from 'sonner';
import { VideoLibrary } from '../components/VideoLibrary';
import { BiometricsCTA } from '../components/BiometricsCTA';
import { Link } from 'react-router';

export function Dashboard() {
  const [user, setUser] = React.useState<any>(null);
  const [isLoggingWorkout, setIsLoggingWorkout] = React.useState(false);
  const [recentWorkouts, setRecentWorkouts] = React.useState<any[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isAdmin, setIsAdmin] = React.useState(false);

  React.useEffect(() => {
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      if (session?.user) {
        setIsAdmin(session.user.user_metadata?.role === 'admin' || session.user.email === 'admin@fitpath.com');
        fetchWorkouts(session.access_token);
      }
      setIsLoading(false);
    };
    fetchUser();
  }, []);

  const fetchWorkouts = async (token: string) => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/get-workouts`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'apikey': publicAnonKey
        }
      });
      if (response.ok) {
        const data = await response.json();
        setRecentWorkouts(data.workouts || []);
      }
    } catch (err) {
      console.error('Error fetching workouts:', err);
    }
  };

  const handleLogWorkout = async () => {
    setIsLoggingWorkout(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const workouts = [
        { name: "Morning HIIT", duration: "45 min", intensity: "High" },
        { name: "Power Lifting", duration: "60 min", intensity: "Very High" },
        { name: "Recovery Yoga", duration: "30 min", intensity: "Low" },
        { name: "Evening Run", duration: "25 min", intensity: "Medium" }
      ];
      const randomWorkout = workouts[Math.floor(Math.random() * workouts.length)];

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/log-workout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`,
          'apikey': publicAnonKey
        },
        body: JSON.stringify({
          workoutName: randomWorkout.name,
          duration: randomWorkout.duration,
          intensity: randomWorkout.intensity
        })
      });

      if (response.ok) {
        toast.success(`Protocol Logged: ${randomWorkout.name}!`);
        if (session) fetchWorkouts(session.access_token);
      } else {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to log protocol');
      }
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsLoggingWorkout(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success('Session Terminated.');
    setUser(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4 text-center">
        <div className="p-12 rounded-[3rem] bg-white/5 border border-white/10 backdrop-blur-3xl max-w-md">
          <ShieldAlert className="w-16 h-16 text-primary mx-auto mb-6" />
          <h1 className="text-3xl font-black text-white mb-6 uppercase tracking-tighter italic">AUTHENTICATION REQUIRED</h1>
          <p className="text-gray-500 font-bold mb-8 uppercase tracking-widest text-xs">Initialize session to access your personal dashboard.</p>
          <a 
            href="/login" 
            className="block w-full bg-primary text-black py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-white transition-all shadow-[0_0_40px_rgba(175,255,0,0.2)]"
          >
            SYNC CREDENTIALS
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20">
            <div className="max-w-3xl">
              <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6">
                ATHLETE CONSOLE v4.2
              </div>
              <h1 className="text-6xl lg:text-8xl font-black text-white tracking-tighter leading-none mb-8 uppercase italic">
                Welcome back, <br />
                <span className="text-primary italic">{user.user_metadata?.name || user.email?.split('@')[0]}</span>.
              </h1>
              <p className="text-xl text-gray-500 font-medium leading-relaxed">
                Biometric systems online. All performance nodes are ready for synchronization.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-6">
              {isAdmin && (
                <Link 
                  to="/admin"
                  className="px-8 py-5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-black transition-all flex items-center gap-3"
                >
                  <Cpu className="w-4 h-4" />
                  COMMANDER OVERRIDE
                </Link>
              )}
              <button 
                onClick={handleLogout}
                className="px-8 py-5 rounded-full border border-white/5 text-gray-500 hover:text-red-500 hover:bg-red-500/10 hover:border-red-500/20 text-[10px] font-black uppercase tracking-widest transition-all"
              >
                TERMINATE SESSION
              </button>
              <button 
                onClick={handleLogWorkout}
                disabled={isLoggingWorkout}
                className="group bg-primary text-black px-12 py-8 rounded-[2.5rem] shadow-[0_0_50px_rgba(175,255,0,0.1)] flex items-center gap-6 transition-all hover:bg-white active:scale-95 disabled:opacity-50"
              >
                <div className="p-4 bg-black/10 rounded-2xl group-hover:rotate-12 transition-transform">
                  {isLoggingWorkout ? <Loader2 className="w-8 h-8 animate-spin" /> : <Plus className="w-8 h-8" />}
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">DATA INGESTION</div>
                  <div className="text-2xl font-black uppercase italic tracking-tighter leading-none">LOG PROTOCOL</div>
                </div>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            <StatsCard 
              icon={<Trophy className="w-6 h-6" />}
              label="NETWORK RANK"
              value="#1,420"
              status="ACTIVE"
            />
            <StatsCard 
              icon={<Flame className="w-6 h-6" />}
              label="CONSISTENCY STREAK"
              value="8 CYCLES"
              status="+12% AVG"
            />
            <StatsCard 
              icon={<Activity className="w-6 h-6" />}
              label="KINETIC TIME"
              value="12.5 HRS"
              status="OPTIMAL"
            />
            <StatsCard 
              icon={<Target className="w-6 h-6" />}
              label="NODE COMPLETION"
              value="85%"
              status="UPWARD"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-20">
              <section id="workouts">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
                      <BarChart3 className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">Activity Stream</h2>
                  </div>
                  <button className="text-primary font-black uppercase tracking-widest text-[10px] flex items-center gap-2 hover:gap-3 transition-all">
                    FULL LOG <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-2">
                  {recentWorkouts.length > 0 ? (
                    recentWorkouts.slice(0, 6).map((workout, i) => (
                      <ActivityItem 
                        key={i} 
                        workout={workout} 
                        index={i} 
                        userName={workout.name || user.user_metadata?.name || user.email?.split('@')[0]} 
                      />
                    ))
                  ) : (
                    <div className="p-16 text-center text-gray-600 bg-white/[0.02] border border-white/5 border-dashed rounded-[2.5rem] uppercase font-black text-sm tracking-widest">
                      SYSTEM IDLE. NO RECENT PROTOCOLS DETECTED.
                    </div>
                  )}
                </div>
              </section>

              <VideoLibrary />
            </div>

            <div className="space-y-12">
              <div className="bg-white/[0.02] backdrop-blur-3xl rounded-[3rem] border border-white/10 p-10 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
                
                <div className="flex items-center gap-4 mb-10">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Sync Progress</h3>
                </div>
                
                <div className="space-y-10">
                  <ProgressItem label="CARDIO TARGET" current={4} total={5} percent={80} />
                  <ProgressItem label="STRENGTH BUILD" current={2} total={3} percent={66} />
                  <ProgressItem label="SYSTEM RECOVERY" current={1} total={1} percent={100} />
                  
                  <div className="pt-10 border-t border-white/5">
                    <div className="flex items-center justify-between mb-6">
                      <span className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-500">
                        <Calendar className="w-4 h-4 text-primary/60" />
                        NEXT NODE
                      </span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary italic">IN 03 DAYS</span>
                    </div>
                    <p className="text-xs font-medium text-gray-500 italic leading-relaxed uppercase tracking-tight">
                      "Neural feedback confirms consistency. Maintain current output for peak synchronization."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-20">
            <BiometricsCTA />
          </div>
        </motion.div>
      </div>
      
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
    </div>
  );
}

function StatsCard({ icon, label, value, status }: { icon: React.ReactNode, label: string, value: string, status: string }) {
  return (
    <div className="bg-white/[0.02] backdrop-blur-3xl p-8 rounded-[2.5rem] border border-white/5 hover:border-primary/30 transition-all duration-500 group relative overflow-hidden">
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
      <div className="flex items-center gap-4 mb-6 relative z-10">
        <div className="p-3 bg-primary/10 text-primary rounded-xl border border-primary/20 group-hover:bg-primary group-hover:text-black transition-all duration-500">
          {icon}
        </div>
        <div className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{status}</div>
      </div>
      <div className="relative z-10">
        <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{label}</div>
        <div className="text-3xl font-black text-white tracking-tighter italic uppercase">{value}</div>
      </div>
    </div>
  );
}

function ProgressItem({ label, current, total, percent }: { label: string, current: number, total: number, percent: number }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end">
        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</span>
        <span className="text-sm font-black text-white italic">{current}/{total}</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full ${percent === 100 ? 'bg-primary shadow-[0_0_10px_rgba(175,255,0,0.5)]' : 'bg-white/40'}`}
        />
      </div>
    </div>
  );
}

function ActivityItem({ workout, index, userName }: { workout: any, index: number, userName: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="py-8 border-b border-white/5 flex items-center justify-between group hover:bg-white/[0.01] transition-all px-4 -mx-4"
    >
      <div className="flex items-center gap-8 min-w-[240px]">
        <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 text-sm font-black italic">
          {userName.charAt(0).toUpperCase()}
        </div>
        <span className="text-lg font-black text-white uppercase tracking-tight">{userName}</span>
      </div>

      <div className="flex-grow px-12">
        <h3 className="text-xl font-black text-white uppercase italic tracking-tighter leading-none mb-1 group-hover:text-primary transition-colors">
          {workout.workoutName.replace(/\s+/g, '_').toUpperCase()}
        </h3>
        <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] italic">
          {workout.intensity.toUpperCase()} INTENSITY
        </p>
      </div>

      <div className="flex items-center gap-12">
        <span className="text-lg font-black text-white/60 tabular-nums">
          {workout.duration === "45 min" ? "45:00" : 
           workout.duration === "60 min" ? "60:00" : 
           workout.duration === "30 min" ? "30:00" : 
           workout.duration === "25 min" ? "25:00" : workout.duration}
        </span>
        
        <div className="px-5 py-1.5 rounded-lg border border-primary/30 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(175,255,0,0.1)]">
          VERIFIED
        </div>
      </div>
    </motion.div>
  );
}
