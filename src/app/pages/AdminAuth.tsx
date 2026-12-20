import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Mail, 
  Lock, 
  User, 
  ArrowLeft,
  Loader2,
  LayoutDashboard,
  ShieldAlert,
  ChevronRight,
  Database,
  Users,
  Terminal,
  Cpu
} from 'lucide-react';
import { useNavigate, Link } from 'react-router';
import { supabase } from '../../utils/supabase/client';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { toast } from 'sonner';

export function AdminAuth() {
  const navigate = useNavigate();
  const [authView, setAuthView] = React.useState<'login' | 'signup'>('login');
  const [isLoading, setIsLoading] = React.useState(false);

  // Form states
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [name, setName] = React.useState('');

  React.useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { session: currentSession } } = await supabase.auth.getSession();
    if (currentSession?.user) {
      if (currentSession.user.user_metadata?.role === 'admin' || currentSession.user.email === 'admin@fitpath.com') {
        navigate('/admin');
      } else {
        // Not an admin, stay on login
      }
    }
  };

  const handleQuickAdminAccess = async () => {
    setIsLoading(true);
    const adminEmail = 'admin@fitpath.com';
    const adminPass = 'admin123';
    const adminName = 'SYSTEM_COMMANDER';

    try {
      // Try login first
      const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
        email: adminEmail,
        password: adminPass,
      });

      if (!loginError) {
        toast.success('Admin authorization confirmed via override.');
        navigate('/admin');
        return;
      }

      // If failed, attempt to initialize via signup
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
          'apikey': publicAnonKey
        },
        body: JSON.stringify({ 
          email: adminEmail, 
          password: adminPass, 
          name: adminName,
          role: 'admin' 
        })
      });

      if (response.ok) {
        await supabase.auth.signInWithPassword({ email: adminEmail, password: adminPass });
        toast.success('Admin credentials initialized and synced.');
        navigate('/admin');
      } else {
        const err = await response.json();
        throw new Error(err.error || 'Initialization failed');
      }
    } catch (err: any) {
      toast.error(err.message || "Initialization failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (authView === 'signup') {
        const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/signup`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
            'apikey': publicAnonKey
          },
          body: JSON.stringify({ 
            email, 
            password, 
            name, 
            role: 'admin' 
          })
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Admin signup failed');

        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;

        toast.success('Admin account created. Welcome to the Control Center.');
        navigate('/admin');
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        
        if (data.user.user_metadata?.role === 'admin' || data.user.email === 'admin@fitpath.com') {
          toast.success('Access granted. Welcome back, Commander.');
          navigate('/admin');
        } else {
          toast.error("Restricted access. This area is for administrators only.");
          await supabase.auth.signOut();
        }
      }
    } catch (err: any) {
      // Clearer error handling for the user
      const msg = err.message === 'Invalid login credentials' 
        ? "Access Denied: Credentials do not match the administrative database."
        : err.message || "Authentication failed";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      {/* Neon Glows */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-900/10 rounded-full blur-[160px] pointer-events-none" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl relative z-10"
      >
        <div className="flex justify-between items-center mb-8 px-6">
          <Link to="/" className="flex items-center gap-3 text-primary font-black uppercase tracking-[0.3em] text-[10px] hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            RETURN TO TERMINAL
          </Link>
          <div className="flex items-center gap-2 text-red-500 text-[10px] font-black uppercase tracking-[0.2em]">
            <ShieldAlert className="w-4 h-4 animate-pulse" />
            RESTRICTED AREA
          </div>
        </div>

        <div className="bg-white/[0.02] backdrop-blur-3xl rounded-[3.5rem] border border-white/10 shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="bg-primary p-12 flex flex-col justify-between text-black relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <Database className="absolute -bottom-10 -right-10 w-48 h-48 rotate-12" />
                <Users className="absolute top-20 -left-10 w-40 h-40 -rotate-12" />
              </div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mb-10 shadow-2xl">
                  <ShieldCheck className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-4xl font-black tracking-tighter mb-6 uppercase italic leading-[0.9]">Control <br />Center.</h2>
                <p className="text-black/70 font-bold text-xs uppercase tracking-widest leading-relaxed">
                  Enter secondary authentication to synchronize with the FitPath administrative hub.
                </p>
              </div>

              <div className="relative z-10 mt-16 space-y-4">
                <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-black/60">
                  <LayoutDashboard className="w-4 h-4" />
                  REAL-TIME CORE ANALYTICS
                </div>
              </div>
            </div>

            <div className="p-12 bg-black/40">
              <div className="mb-10">
                <div className="flex gap-6 mb-8">
                  <button onClick={() => setAuthView('login')} className={`text-[10px] font-black tracking-widest uppercase transition-all ${authView === 'login' ? 'text-primary underline underline-offset-8 decoration-2' : 'text-gray-600'}`}>SYNC SESSION</button>
                  <button onClick={() => setAuthView('signup')} className={`text-[10px] font-black tracking-widest uppercase transition-all ${authView === 'signup' ? 'text-primary underline underline-offset-8 decoration-2' : 'text-gray-600'}`}>REGISTER NODE</button>
                </div>
                <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic">{authView === 'login' ? 'Admin Access' : 'Create Node'}</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {authView === 'signup' && (
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Node Name</label>
                    <div className="relative group">
                      <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-primary transition-colors" />
                      <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-white/5 border border-white/10 text-white pl-12 pr-4 py-4 rounded-2xl focus:border-primary/50 focus:outline-none focus:bg-white/[0.08] transition-all font-black text-sm" placeholder="EX: COMMANDER_01" />
                    </div>
                  </div>
                )}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Admin Email</label>
                  <div className="relative group">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-primary transition-colors" />
                    <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-white/5 border border-white/10 text-white pl-12 pr-4 py-4 rounded-2xl focus:border-primary/50 focus:outline-none focus:bg-white/[0.08] transition-all font-black text-sm" placeholder="ADMIN@FITPATH.COM" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Security Key</label>
                  <div className="relative group">
                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-primary transition-colors" />
                    <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-white/5 border border-white/10 text-white pl-12 pr-4 py-4 rounded-2xl focus:border-primary/50 focus:outline-none focus:bg-white/[0.08] transition-all font-black text-sm" placeholder="••••••••" />
                  </div>
                </div>
                
                <div className="pt-4 space-y-4">
                  <button disabled={isLoading} className="w-full bg-primary text-black py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white flex items-center justify-center gap-3 transition-all shadow-[0_0_40px_rgba(175,255,0,0.1)] active:scale-95">
                    {isLoading ? <Loader2 className="animate-spin" /> : <div className="flex items-center gap-3">INITIALIZE CONNECTION <ChevronRight className="w-4 h-4" /></div>}
                  </button>

                  {authView === 'login' && (
                    <button 
                      type="button"
                      onClick={handleQuickAdminAccess}
                      disabled={isLoading}
                      className="w-full bg-white/5 border border-white/10 text-gray-400 py-4 rounded-2xl font-black uppercase tracking-widest text-[9px] hover:text-primary hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                    >
                      <Cpu className="w-3.5 h-3.5" />
                      ADMIN_OVERRIDE_INITIALIZATION
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
