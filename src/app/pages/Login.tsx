import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dumbbell, 
  ArrowLeft, 
  Mail, 
  Lock, 
  User, 
  ShieldCheck, 
  ChevronRight,
  Loader2,
  UserPlus,
  LogIn,
  Activity,
  Cpu
} from 'lucide-react';
import { useNavigate, Link } from 'react-router';
import { supabase } from '../../utils/supabase/client';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { toast } from 'sonner';

function NeuralHandshakeOverlay() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-2xl flex flex-col items-center justify-center gap-8"
    >
      <div className="relative">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="w-64 h-64 border border-primary/20 rounded-full flex items-center justify-center"
        >
          <div className="w-56 h-56 border border-primary/40 rounded-full flex items-center justify-center">
            <div className="w-48 h-48 border border-primary/60 rounded-full animate-pulse" />
          </div>
        </motion.div>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="p-6 bg-primary rounded-3xl shadow-[0_0_80px_rgba(175,255,0,0.4)]"
          >
            <Activity className="w-12 h-12 text-black" />
          </motion.div>
        </div>

        {/* Binary Stream Visuals */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 0 }}
            animate={{ 
              opacity: [0, 1, 0], 
              y: [-100, 100],
              x: Math.sin(i) * 150
            }}
            transition={{ 
              duration: 2 + Math.random(), 
              repeat: Infinity, 
              delay: i * 0.2 
            }}
            className="absolute top-1/2 left-1/2 text-primary/40 font-mono text-[8px] tracking-widest pointer-events-none"
          >
            {Math.random() > 0.5 ? '1' : '0'}{Math.random() > 0.5 ? '1' : '0'}{Math.random() > 0.5 ? '1' : '0'}
          </motion.div>
        ))}
      </div>

      <div className="text-center space-y-4">
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-4xl font-black text-white italic tracking-tighter uppercase"
        >
          Neural Handshake <span className="text-primary">Syncing</span>
        </motion.h3>
        <div className="flex flex-col items-center gap-2">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 240 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="h-1 bg-primary rounded-full"
          />
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.5em] animate-pulse">
            Verifying Biometric Hash...
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function Login() {
  const navigate = useNavigate();
  const [isLoginTypeSelected, setIsLoginTypeSelected] = React.useState(false);
  const [loginMode, setLoginMode] = React.useState<'user' | 'admin' | null>(null);
  const [userAuthView, setUserAuthView] = React.useState<'login' | 'signup'>('login');
  const [isLoading, setIsLoading] = React.useState(false);
  const [isHandshaking, setIsHandshaking] = React.useState(false);

  // Form states
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [name, setName] = React.useState('');

  const handleModeSelect = (mode: 'user' | 'admin') => {
    setLoginMode(mode);
    setIsLoginTypeSelected(true);
    setUserAuthView('login');
  };

  const handleHandshakeSync = async (token: string) => {
    try {
      sessionStorage.setItem('handshake_complete', 'true');
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/log-login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'apikey': publicAnonKey
        }
      });
    } catch (e) {
      console.error("Handshake log failed", e);
    }
  };

  const handleDemoLogin = async () => {
    setIsLoading(true);
    const demoEmail = 'demo@fitpath.com';
    const demoPassword = 'password123';
    const demoName = 'DEMO ATHLETE';

    try {
      const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
        email: demoEmail,
        password: demoPassword,
      });

      if (!loginError && loginData.session) {
        setIsHandshaking(true);
        await handleHandshakeSync(loginData.session.access_token);
        toast.success('System access granted: Demo Mode');
        setTimeout(() => navigate('/dashboard?log=true'), 2500);
        return;
      }

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
          'apikey': publicAnonKey
        },
        body: JSON.stringify({ email: demoEmail, password: demoPassword, name: demoName })
      });

      if (response.ok) {
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
          email: demoEmail,
          password: demoPassword,
        });
        if (signInError || !signInData.session) throw signInError || new Error("No session");
        
        setIsHandshaking(true);
        await handleHandshakeSync(signInData.session.access_token);
        toast.success('Demo profile initialized. Welcome.');
        setTimeout(() => navigate('/dashboard?log=true'), 2500);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to initialize demo terminal');
      }
    } catch (err: any) {
      toast.error(err.message || "Authentication failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (loginMode === 'admin') {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        toast.success('Admin authorization confirmed.');
        navigate('/admin');
      } else {
        if (userAuthView === 'signup') {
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
          if (!response.ok) throw new Error(result.error || 'Signup failed');

          const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
            email,
            password,
          });
          if (signInError || !signInData.session) throw signInError || new Error("No session");

          setIsHandshaking(true);
          await handleHandshakeSync(signInData.session.access_token);
          toast.success('Profile creation successful.');
          setTimeout(() => navigate('/dashboard?log=true'), 2500);
        } else {
          const { data: signInData, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });
          if (error || !signInData.session) throw error || new Error("No session");
          
          setIsHandshaking(true);
          await handleHandshakeSync(signInData.session.access_token);
          toast.success('Session initialized.');
          setTimeout(() => navigate('/dashboard?log=true'), 2500);
        }
      }
    } catch (err: any) {
      toast.error(err.message || "Authorization failed");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      <AnimatePresence>
        {isHandshaking && (
          <NeuralHandshakeOverlay />
        )}
      </AnimatePresence>

      {/* Background VFX */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[160px] -z-0" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-900/10 rounded-full blur-[160px] -z-0" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg relative z-10"
      >
        <div className="bg-white/[0.02] backdrop-blur-3xl rounded-[3rem] shadow-2xl border border-white/10 overflow-hidden">
          <AnimatePresence mode="wait">
            {!isLoginTypeSelected ? (
              <motion.div
                key="type-selector"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-12"
              >
                <div className="flex flex-col items-center mb-12">
                  <div className="p-4 bg-primary/10 rounded-[1.5rem] mb-6 border border-primary/20 shadow-[0_0_30px_rgba(175,255,0,0.1)]">
                    <Dumbbell className="w-12 h-12 text-primary" />
                  </div>
                  <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">FITPATH <span className="text-primary italic">PORTAL</span></h2>
                  <p className="text-gray-500 font-bold text-center mt-3 uppercase tracking-[0.2em] text-[10px]">
                    Select Access Protocol
                  </p>
                </div>

                <div className="space-y-6">
                  <button 
                    onClick={() => handleModeSelect('user')}
                    className="w-full flex items-center justify-between p-8 rounded-[2rem] border border-white/5 bg-white/5 hover:bg-white/10 hover:border-primary/40 group transition-all duration-500"
                  >
                    <div className="flex items-center gap-6">
                      <div className="p-4 bg-primary/10 text-primary rounded-2xl group-hover:bg-primary group-hover:text-black transition-all duration-500">
                        <User className="w-8 h-8" />
                      </div>
                      <div className="text-left">
                        <div className="text-xl font-black text-white leading-none uppercase italic tracking-tighter">ATHLETE ACCESS</div>
                        <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest mt-2 group-hover:text-primary/70 transition-colors">INITIALIZE PERSONAL PROTOCOLS</div>
                      </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-primary group-hover:translate-x-2 transition-all duration-500" />
                  </button>

                  <button 
                    onClick={() => navigate('/admin')}
                    className="w-full flex items-center justify-between p-8 rounded-[2rem] border border-white/5 bg-white/5 hover:bg-white/10 hover:border-primary/40 group transition-all duration-500"
                  >
                    <div className="flex items-center gap-6">
                      <div className="p-4 bg-white/5 text-gray-400 rounded-2xl group-hover:bg-primary group-hover:text-black transition-all duration-500">
                        <ShieldCheck className="w-8 h-8" />
                      </div>
                      <div className="text-left">
                        <div className="text-xl font-black text-white leading-none uppercase italic tracking-tighter">CONTROL CENTER</div>
                        <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest mt-2 group-hover:text-primary/70 transition-colors">SYSTEM ADMINISTRATION HUB</div>
                      </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-primary group-hover:translate-x-2 transition-all duration-500" />
                  </button>
                </div>

                <div className="mt-12 text-center">
                  <Link to="/" className="text-[10px] font-black text-gray-600 hover:text-primary uppercase tracking-[0.3em] transition-colors">
                    TERMINATE CONNECTION
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="p-12"
              >
                <div className="flex justify-between items-center mb-10">
                  <button 
                    onClick={() => setIsLoginTypeSelected(false)}
                    className="flex items-center gap-3 text-[10px] font-black text-gray-500 hover:text-primary uppercase tracking-[0.3em] transition-colors group"
                  >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    BACK
                  </button>
                  {loginMode === 'user' && (
                    <div className="bg-white/5 p-1 rounded-full flex gap-1 border border-white/5">
                      <button 
                        onClick={() => setUserAuthView('login')}
                        className={`px-5 py-2 text-[10px] font-black rounded-full transition-all uppercase tracking-widest ${userAuthView === 'login' ? 'bg-primary text-black' : 'text-gray-500 hover:text-white'}`}
                      >
                        LOG IN
                      </button>
                      <button 
                        onClick={() => setUserAuthView('signup')}
                        className={`px-5 py-2 text-[10px] font-black rounded-full transition-all uppercase tracking-widest ${userAuthView === 'signup' ? 'bg-primary text-black' : 'text-gray-500 hover:text-white'}`}
                      >
                        SIGN UP
                      </button>
                    </div>
                  )}
                </div>

                <div className="mb-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-primary/10 rounded-xl border border-primary/20">
                      {userAuthView === 'login' ? <LogIn className="w-6 h-6 text-primary" /> : <UserPlus className="w-6 h-6 text-primary" />}
                    </div>
                    <h3 className="text-4xl font-black text-white tracking-tighter uppercase italic leading-none">
                      {userAuthView === 'login' ? 'Session Sync' : 'Initialize'}
                    </h3>
                  </div>
                  <p className="text-gray-500 font-bold uppercase tracking-[0.2em] text-[10px]">
                    {userAuthView === 'login' 
                      ? 'Confirm credentials for system access.' 
                      : 'Deploy new athlete profile to network.'}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {loginMode === 'user' && userAuthView === 'signup' && (
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-2">Display Name</label>
                      <div className="relative group">
                        <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                        <input 
                          required
                          type="text" 
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="EX: JOHN_DOE"
                          className="w-full pl-14 pr-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-700 focus:border-primary/50 focus:outline-none focus:bg-white/[0.08] transition-all font-black"
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-2">Neural Email</label>
                    <div className="relative group">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                      <input 
                        required
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="EX: ALPHA@ATHLETE.COM"
                        className="w-full pl-14 pr-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-700 focus:border-primary/50 focus:outline-none focus:bg-white/[0.08] transition-all font-black"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center ml-2">
                      <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Access Key</label>
                    </div>
                    <div className="relative group">
                      <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" />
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
                    disabled={isLoading}
                    className="w-full bg-primary text-black py-6 rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-white shadow-[0_0_50px_rgba(175,255,0,0.1)] transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
                  >
                    {isLoading ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <div style={{ display: 'contents' }}>
                        {userAuthView === 'login' ? 'INITIALIZE SESSION' : 'DEPLOY PROFILE'}
                        <ChevronRight className="w-5 h-5" />
                      </div>
                    )}
                  </button>

                  {userAuthView === 'login' && (
                    <button
                      type="button"
                      onClick={handleDemoLogin}
                      disabled={isLoading}
                      className="w-full mt-4 flex items-center justify-center gap-3 py-5 px-6 rounded-2xl border border-white/5 bg-white/5 text-gray-400 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white/10 hover:text-primary transition-all active:scale-[0.98]"
                    >
                      <Cpu className="w-4 h-4" />
                      INITIALIZE DEMO OVERRIDE
                    </button>
                  )}
                </form>

                <div className="mt-12 pt-10 border-t border-white/5 text-center">
                  <p className="text-gray-600 font-black text-[10px] uppercase tracking-[0.3em]">
                    {userAuthView === 'login' ? (
                      <div style={{ display: 'contents' }}>UNREGISTERED? <button onClick={() => setUserAuthView('signup')} className="text-primary hover:underline ml-2">INITIALIZE NEW PROFILE</button></div>
                    ) : (
                      <div style={{ display: 'contents' }}>ACTIVE PROFILE? <button onClick={() => setUserAuthView('login')} className="text-primary hover:underline ml-2">SYNC SESSION</button></div>
                    )}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
