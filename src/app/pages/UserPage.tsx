import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Settings, 
  Shield, 
  Activity, 
  Heart, 
  Zap, 
  Award, 
  Lock,
  Mail,
  Edit2,
  ChevronRight,
  Loader2,
  Clock,
  CheckCircle2,
  LogOut,
  LogIn,
  UserPlus,
  Key
} from 'lucide-react';
import { supabase } from '../../utils/supabase/client';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { toast } from 'sonner';
import { useNavigate } from 'react-router';

export function UserPage() {
  const navigate = useNavigate();
  const [user, setUser] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [authMode, setAuthMode] = React.useState<'login' | 'signup'>('login');
  const [isAuthLoading, setIsAuthLoading] = React.useState(false);
  
  // Auth Form State
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [name, setName] = React.useState('');

  React.useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) toast.error(error.message);
    else {
      toast.success('Session Terminated.');
      navigate('/');
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthLoading(true);

    try {
      if (authMode === 'signup') {
        const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/signup`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
            'apikey': publicAnonKey
          },
          body: JSON.stringify({ email, password, name })
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Profile initialization failed');

        const { data: { session }, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
        
        // Log Login Event
        await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/log-login`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${session?.access_token}`,
            'apikey': publicAnonKey
          }
        });
        
        toast.success('Biometric profile initialized.');
      } else {
        const { data: { session }, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        
        // Log Login Event
        await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/log-login`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${session?.access_token}`,
            'apikey': publicAnonKey
          }
        });

        toast.success('Session Synchronized.');
      }
    } catch (err: any) {
      toast.error(err.message || "Authorization failed");
    } finally {
      setIsAuthLoading(false);
    }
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
      <div className="min-h-screen flex items-center justify-center bg-background pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[160px] -z-0" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-900/5 rounded-full blur-[160px] -z-0" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-xl bg-white/[0.02] border border-white/10 rounded-[3.5rem] p-12 backdrop-blur-3xl relative z-10 shadow-2xl"
        >
          <div className="flex flex-col items-center mb-12">
            <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20 mb-6 shadow-[0_0_30px_rgba(175,255,0,0.1)]">
              <Shield className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic text-center">Athlete <span className="text-primary italic">Terminal</span></h1>
            <p className="text-gray-500 font-bold uppercase tracking-[0.2em] text-[10px] mt-4 text-center">
              Authorization required to access personal biometric data.
            </p>
          </div>

          <div className="flex gap-2 bg-white/5 p-1.5 rounded-2xl mb-10 border border-white/5">
            <button 
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${authMode === 'login' ? 'bg-primary text-black' : 'text-gray-500 hover:text-white'}`}
            >
              SYNC SESSION
            </button>
            <button 
              onClick={() => setAuthMode('signup')}
              className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${authMode === 'signup' ? 'bg-primary text-black' : 'text-gray-500 hover:text-white'}`}
            >
              INITIALIZE PROFILE
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {authMode === 'signup' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 overflow-hidden"
                >
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-2">Display Name</label>
                  <div className="relative group">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                    <input 
                      required
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="EX: ALPHA_ATHLETE"
                      className="w-full pl-14 pr-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-700 focus:border-primary/50 focus:outline-none focus:bg-white/[0.08] transition-all font-black"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-2">Neural Email</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                <input 
                  required
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="EX: SYNC@FITPATH.NET"
                  className="w-full pl-14 pr-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-700 focus:border-primary/50 focus:outline-none focus:bg-white/[0.08] transition-all font-black"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-2">Access Key</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                <input 
                  required
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-14 pr-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-700 focus:border-primary/50 focus:outline-none focus:bg-white/[0.08] transition-all font-black"
                />
              </div>
            </div>

            <button 
              disabled={isAuthLoading}
              className="w-full bg-primary text-black py-6 rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-white shadow-[0_0_50px_rgba(175,255,0,0.1)] transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 mt-10"
            >
              {isAuthLoading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <div style={{ display: 'contents' }}>
                  {authMode === 'login' ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                  {authMode === 'login' ? 'INITIALIZE SESSION' : 'DEPLOY PROFILE'}
                </div>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 min-h-screen bg-background relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-900/5 rounded-full blur-[120px] -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-10 text-center sm:text-left">
              <div className="relative group">
                <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-primary to-indigo-600 p-1 shadow-2xl">
                  <div className="w-full h-full rounded-[2.3rem] bg-background flex items-center justify-center text-5xl font-black italic text-primary">
                    {user.user_metadata?.name?.charAt(0) || user.email?.charAt(0).toUpperCase()}
                  </div>
                </div>
                <button className="absolute -bottom-2 -right-2 p-3 bg-white/10 hover:bg-primary hover:text-black rounded-2xl border border-white/10 transition-all group shadow-xl backdrop-blur-xl">
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
              
              <div>
                <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-4">
                  ATHLETE PROFILE
                </div>
                <h1 className="text-5xl lg:text-7xl font-black text-white tracking-tighter uppercase italic leading-none">
                  {user.user_metadata?.name || user.email?.split('@')[0]}
                </h1>
                <div className="flex flex-wrap justify-center sm:justify-start items-center gap-6 mt-6">
                  <div className="flex items-center gap-2 text-gray-500 font-black text-[10px] uppercase tracking-widest">
                    <Mail className="w-3.5 h-3.5 text-primary/60" />
                    {user.email}
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 font-black text-[10px] uppercase tracking-widest">
                    <Shield className="w-3.5 h-3.5 text-primary/60" />
                    VERIFIED STATUS
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={handleLogout}
                className="px-8 py-5 rounded-full bg-white/5 border border-white/10 text-gray-500 text-[10px] font-black uppercase tracking-widest hover:text-red-500 hover:bg-red-500/10 hover:border-red-500/20 transition-all flex items-center gap-3"
              >
                <LogOut className="w-4 h-4" />
                TERMINATE SESSION
              </button>
              <button className="px-8 py-5 rounded-full bg-primary text-black text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_30px_rgba(175,255,0,0.2)]">
                UPDATE BIOMETRICS
              </button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Biometric Data Nodes */}
          <div className="lg:col-span-2 space-y-12">
            <section className="bg-white/[0.02] border border-white/10 rounded-[3rem] p-10 backdrop-blur-3xl overflow-hidden relative group shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-4">
                  <Activity className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">Vital Performance Nodes</h2>
                </div>
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] italic">LIVE_FEED</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <VitalNode label="HEART RATE" value="72 BPM" trend="STABLE" icon={<Heart className="w-5 h-5 text-red-500" />} />
                <VitalNode label="ENERGY OUTPUT" value="84%" trend="HIGH" icon={<Zap className="w-5 h-5 text-primary" />} />
                <VitalNode label="RECOVERY SCORE" value="92/100" trend="OPTIMAL" icon={<CheckCircle2 className="w-5 h-5 text-indigo-400" />} />
              </div>

              <div className="mt-12 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                    <Award className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">NETWORK ACHIEVEMENT</div>
                    <div className="text-sm font-black text-white uppercase italic tracking-tight">PLATINUM_TIER_ATHLETE</div>
                  </div>
                </div>
                <button className="text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                  VIEW ALL ACHIEVEMENTS <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 shadow-xl">
                <div className="flex items-center gap-4 mb-8">
                  <Clock className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Session History</h3>
                </div>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
                      <div>
                        <div className="text-xs font-black text-white uppercase italic">PROTOCOL_NODE_{i+100}</div>
                        <div className="text-[9px] text-gray-500 font-black uppercase tracking-widest mt-1">FEB 2{i}, 2026</div>
                      </div>
                      <div className="text-[10px] font-black text-primary uppercase tracking-widest italic">COMPLETE</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 shadow-xl">
                <div className="flex items-center gap-4 mb-8">
                  <Key className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Security Node</h3>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">TWO-FACTOR AUTH</span>
                    <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-lg text-[9px] font-black uppercase tracking-widest">ENABLED</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">ENCRYPTION LEVEL</span>
                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest italic font-black">MIL_SPEC_X86</span>
                  </div>
                  <button className="w-full py-4 mt-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest transition-all">
                    REGENERATE ACCESS KEY
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* User Settings / Sidebar */}
          <div className="space-y-12">
            <div className="bg-indigo-600 rounded-[3rem] p-10 text-white relative overflow-hidden group shadow-2xl">
              <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12 group-hover:rotate-45 transition-transform duration-700">
                <Shield className="w-32 h-32 text-white" />
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-6 leading-none">FitPath Pro<br/><span className="text-white/60">Membership</span></h3>
                <p className="text-[10px] font-black text-indigo-100 uppercase tracking-widest leading-relaxed mb-10 opacity-70">
                  You are currently on the PLATINUM TIER. You have full access to all neural training modules and biomechanical analytics.
                </p>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-60">RENEWAL DATE</span>
                  <span className="text-xs font-black uppercase italic tracking-tight">MAR 28, 2026</span>
                </div>
                <button className="w-full bg-white text-indigo-600 font-black uppercase tracking-widest text-[10px] py-5 rounded-2xl transition-all shadow-2xl active:scale-95">
                  MANAGE SUBSCRIPTION
                </button>
              </div>
            </div>

            <div className="bg-white/[0.02] border border-white/10 rounded-[3rem] p-10 shadow-2xl">
              <h3 className="text-xl font-black text-white uppercase italic tracking-tighter mb-8">Node Connections</h3>
              <div className="space-y-6">
                <ConnectionItem label="APPLE HEALTH" status="SYNCED" />
                <ConnectionItem label="STRAVA NODE" status="SYNCED" />
                <ConnectionItem label="WHOOP LINK" status="DISCONNECTED" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VitalNode({ label, value, trend, icon }: { label: string, value: string, trend: string, icon: React.ReactNode }) {
  return (
    <div className="p-6 bg-white/5 rounded-[2rem] border border-white/5 group hover:border-primary/30 transition-all">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-white/5 rounded-lg group-hover:bg-primary group-hover:text-black transition-all">
          {icon}
        </div>
        <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">{label}</span>
      </div>
      <div className="text-2xl font-black text-white uppercase italic tracking-tight mb-2">{value}</div>
      <div className="text-[9px] font-black text-primary uppercase tracking-[0.2em] italic">{trend}</div>
    </div>
  );
}

function ConnectionItem({ label, status }: { label: string, status: string }) {
  const isSynced = status === 'SYNCED';
  return (
    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.03] border border-white/5">
      <span className="text-[10px] font-black text-white uppercase tracking-widest">{label}</span>
      <span className={`text-[9px] font-black uppercase tracking-widest italic ${isSynced ? 'text-primary' : 'text-gray-600'}`}>
        {status}
      </span>
    </div>
  );
}
