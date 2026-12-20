import React from 'react';
import { motion } from 'motion/react';
import { Navigate } from 'react-router';
import { 
  Users, 
  Dumbbell, 
  TrendingUp, 
  Settings, 
  Search, 
  Bell, 
  ChevronRight, 
  LayoutGrid,
  Calendar,
  ShieldCheck,
  ShieldAlert,
  MoreVertical,
  ArrowUpRight,
  Loader2,
  Cpu,
  Database,
  Activity,
  Terminal,
  Download
} from 'lucide-react';
import { supabase } from '../../utils/supabase/client';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { toast } from 'sonner';
import { Link } from 'react-router';

export function AdminDashboard() {
  const [isAdmin, setIsAdmin] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);
  const [stats, setStats] = React.useState({
    totalUsers: 0,
    activeAthletes: 0,
    workoutsLogged: 0,
    platformUptime: '99.9%'
  });
  const [recentLogs, setRecentLogs] = React.useState<any[]>([]);

  React.useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setIsLoading(false);
        return;
      }
      
      const isAdminUser = session.user.email === 'admin@fitpath.com' || session.user.app_metadata?.role === 'admin' || session.user.user_metadata?.role === 'admin';
      setIsAdmin(isAdminUser); 
      
      if (isAdminUser) {
        fetchAdminData(session.access_token);
      }
      setIsLoading(false);
    };
    checkAuth();
  }, []);

  const fetchAdminData = async (token: string) => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/admin-stats`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'apikey': publicAnonKey
        }
      });
      if (response.ok) {
        const data = await response.json();
        setStats(data.stats);
        setRecentLogs(data.recentLogs || []);
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="pt-32 pb-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Admin Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-16">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="px-4 py-1.5 rounded-full bg-primary text-black text-[10px] font-black uppercase tracking-[0.3em] italic">
                  ADMINISTRATIVE HUB
                </div>
                <div className="flex items-center gap-2 text-primary/60 text-[10px] font-black uppercase tracking-[0.2em]">
                  <Cpu className="w-3.5 h-3.5" />
                  NODE_STABLE
                </div>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white tracking-tighter uppercase italic leading-none">
                Platform <span className="text-primary italic">Intelligence</span>.
              </h1>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="relative hidden md:block group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-primary transition-colors" />
                <input 
                  placeholder="SEARCH ATHLETE DATABASE..." 
                  className="pl-12 pr-6 py-4 w-72 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-white placeholder:text-gray-700 focus:outline-none focus:border-primary/50 transition-all" 
                />
              </div>
              <button className="p-4 bg-white/5 text-gray-500 hover:text-primary hover:bg-white/10 rounded-full border border-white/5 transition-all relative">
                <Bell className="w-6 h-6" />
                <span className="absolute top-3 right-3 w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_rgba(175,255,0,0.8)]" />
              </button>
              <button className="bg-primary text-black px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_40px_rgba(175,255,0,0.2)] flex items-center gap-3">
                <Settings className="w-4 h-4" />
                SYSTEM_CONFIG
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AdminStatsCard 
              label="TOTAL ATHLETES" 
              value={stats.totalUsers.toString() || "24.8K"} 
              trend="+12% AVG" 
              icon={<Users className="w-6 h-6" />}
              status="OPTIMAL"
            />
            <AdminStatsCard 
              label="ACTIVE CYCLES" 
              value={stats.activeAthletes.toString() || "1,420"} 
              trend="+5% STABLE" 
              icon={<Activity className="w-6 h-6" />}
              status="LIVE"
            />
            <AdminStatsCard 
              label="PROTOCOLS LOGGED" 
              value={stats.workoutsLogged.toString() || "84.2K"} 
              trend="+18% FLOW" 
              icon={<Database className="w-6 h-6" />}
              status="SYNCED"
            />
            <AdminStatsCard 
              label="SYSTEM UPTIME" 
              value={stats.platformUptime || "99.9%"} 
              trend="NO_LATENCY" 
              icon={<ShieldCheck className="w-6 h-6" />}
              status="STABLE"
            />
          </div>

          {/* Main Content Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Recent Logs Table */}
            <div className="lg:col-span-2 bg-white/[0.02] backdrop-blur-3xl rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl">
              <div className="p-10 flex items-center justify-between border-b border-white/5 bg-white/[0.01]">
                <div>
                  <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">Live Protocol Stream</h3>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-1">Real-time synchronization of athlete training data</p>
                </div>
                <button className="p-4 bg-white/5 text-primary hover:bg-primary hover:text-black rounded-xl border border-white/5 transition-all flex items-center gap-3 text-[10px] font-black uppercase tracking-widest">
                  <Download className="w-4 h-4" /> EXPORT_DATA
                </button>
              </div>
                <div className="space-y-2">
                  {recentLogs.length > 0 ? recentLogs.map((log, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className={`py-5 border-b border-white/5 flex items-center justify-between group hover:bg-white/[0.01] transition-all px-8 ${log.isLogin ? 'bg-primary/5' : ''}`}
                    >
                      <div className="flex items-center gap-6 min-w-[280px]">
                        <div className={`w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[10px] font-black italic ${log.isLogin ? 'bg-primary text-black' : 'bg-white/5 text-gray-400'}`}>
                          {log.isLogin ? <Terminal className="w-4 h-4" /> : (log.user || 'A').charAt(0).toUpperCase()}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-base font-black text-white uppercase tracking-tight group-hover:text-primary transition-colors">{log.user.toUpperCase()}</span>
                          <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">{log.email}</span>
                        </div>
                      </div>

                      <div className="flex-grow">
                        <h3 className="text-base font-black text-white uppercase italic tracking-tighter leading-none mb-1">
                          {log.workoutName.replace(/\s+/g, '_').toUpperCase()}
                        </h3>
                        <p className={`text-[8px] font-black uppercase tracking-[0.2em] italic ${log.isLogin ? 'text-indigo-400' : 'text-primary'}`}>
                          {log.isLogin ? 'NEURAL_HANDSHAKE' : `${log.intensity.toUpperCase()} INTENSITY`}
                        </p>
                      </div>

                      <div className="flex items-center gap-10">
                        <span className="text-base font-black text-white/60 tabular-nums">
                          {log.isLogin ? '--:--' : (log.duration.includes(":") ? log.duration : 
                           log.duration.includes("min") ? log.duration.replace(" min", ":00") : log.duration)}
                        </span>
                        <div className={`px-4 py-1.5 rounded-lg border text-[8px] font-black uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(175,255,0,0.1)] ${log.isLogin ? 'border-indigo-500/30 bg-indigo-500/5 text-indigo-400' : 'border-primary/30 bg-primary/5 text-primary'}`}>
                          {log.isLogin ? 'AUTHORIZED' : 'VERIFIED'}
                        </div>
                      </div>
                    </motion.div>
                  )) : (
                    <div className="p-16 text-center text-gray-600 uppercase font-black text-sm tracking-widest italic">
                      No global protocol synchronization detected in current cycle.
                    </div>
                  )}
                </div>
            </div>

            {/* Sidebar Controls */}
            <div className="space-y-12">
              <div className="bg-white/[0.02] backdrop-blur-3xl rounded-[3rem] border border-white/10 p-10 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="flex items-center justify-between mb-10 relative z-10">
                  <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Quick Actions</h3>
                  <Link to="/admin/portals" className="text-[9px] font-black text-primary hover:text-white transition-colors uppercase tracking-[0.2em]">VIEW_ALL_PORTALS</Link>
                </div>
                <div className="space-y-6 relative z-10">
                  <QuickActionButton icon={<Activity className="w-5 h-5" />} label="LIVE PROTOCOL STREAM" to="/admin/portals/user-activity" />
                  <QuickActionButton icon={<Dumbbell className="w-5 h-5" />} label="DEPLOY NEW PROTOCOL" to="/admin/portals/deploy" />
                  <QuickActionButton icon={<LayoutGrid className="w-5 h-5" />} label="UPDATE VIDEO NODES" to="/admin/portals/update-nodes" />
                  <QuickActionButton icon={<Users className="w-5 h-5" />} label="ATHLETE ACCESS MGMT" to="/admin/portals/athlete-mgmt" />
                  <QuickActionButton icon={<Calendar className="w-5 h-5" />} label="SCHEDULE GLOBAL SYNC" to="/admin/portals/global-sync" />
                </div>
              </div>

              <div className="bg-primary text-black rounded-[3rem] p-10 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                  <ShieldCheck className="w-32 h-32" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <ShieldCheck className="w-6 h-6" />
                    <h3 className="text-2xl font-black uppercase italic tracking-tighter">Security Audit</h3>
                  </div>
                  <p className="text-black/70 font-black text-[10px] uppercase tracking-widest leading-relaxed mb-10">
                    Platform health: OPTIMAL. Neural link integrity is 100%. No unauthorized intrusion detected in current cycle.
                  </p>
                  <button className="w-full bg-black text-primary hover:bg-white hover:text-black font-black uppercase tracking-widest text-[10px] py-5 rounded-2xl transition-all shadow-2xl active:scale-95">
                    VIEW SECURITY CONSOLE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
    </div>
  );
}

function AdminStatsCard({ label, value, trend, icon, status }: { label: string, value: string, trend: string, icon: React.ReactNode, status: string }) {
  return (
    <div className="bg-white/[0.02] backdrop-blur-3xl p-8 rounded-[2.5rem] border border-white/5 hover:border-primary/40 transition-all duration-500 group relative overflow-hidden">
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="p-4 bg-primary/10 text-primary rounded-2xl border border-primary/20 group-hover:bg-primary group-hover:text-black transition-all duration-500 shadow-xl">
          {icon}
        </div>
        <span className="text-[10px] font-black text-primary px-3 py-1 rounded-lg border border-primary/20 bg-primary/10 flex items-center gap-2 italic uppercase tracking-widest">
           {trend}
        </span>
      </div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-2">
          <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{label}</div>
          <div className="text-[10px] font-black text-primary/60 uppercase tracking-[0.2em]">{status}</div>
        </div>
        <div className="text-4xl font-black text-white tracking-tighter italic uppercase leading-none">{value}</div>
      </div>
    </div>
  );
}

function QuickActionButton({ icon, label, to }: { icon: React.ReactNode, label: string, to?: string }) {
  const Component = to ? Link : 'button';
  return (
    <Component to={to as string} className="w-full flex items-center justify-between p-5 rounded-2xl bg-white/[0.03] hover:bg-primary hover:text-black border border-white/5 hover:border-primary transition-all duration-300 group text-left">
      <div className="flex items-center gap-5">
        <div className="p-2.5 bg-white/5 rounded-xl group-hover:bg-black/10 transition-all text-gray-500 group-hover:text-black">
          {icon}
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
      </div>
      <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-black transition-colors" />
    </Component>
  );
}
