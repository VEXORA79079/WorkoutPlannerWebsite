import React from 'react';
import { motion } from 'motion/react';
import { 
  Dumbbell, 
  LayoutGrid, 
  Users, 
  Calendar, 
  ChevronRight, 
  ArrowLeft,
  ShieldCheck,
  Cpu,
  Terminal,
  Activity
} from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { supabase } from '../../utils/supabase/client';
import { toast } from 'sonner';

const portals = [
  {
    id: 'deploy-protocol',
    title: 'DEPLOY NEW PROTOCOL',
    icon: <Dumbbell className="w-6 h-6" />,
    description: 'Initialize secondary training modules',
    status: 'READY',
    to: '/admin/portals/deploy'
  },
  {
    id: 'update-nodes',
    title: 'UPDATE VIDEO NODES',
    icon: <LayoutGrid className="w-6 h-6" />,
    description: 'Sync global visual assets',
    status: 'ACTIVE',
    to: '/admin/portals/update-nodes'
  },
  {
    id: 'athlete-mgmt',
    title: 'ATHLETE ACCESS MGMT',
    icon: <Users className="w-6 h-6" />,
    description: 'Control user permissions & levels',
    status: 'STABLE',
    to: '/admin/portals/athlete-mgmt'
  },
  {
    id: 'user-activity',
    title: 'LIVE PROTOCOL STREAM',
    icon: <Activity className="w-6 h-6" />,
    description: 'Real-time athlete synchronization data',
    status: 'ONLINE',
    to: '/admin/portals/user-activity'
  },
  {
    id: 'global-sync',
    title: 'SCHEDULE GLOBAL SYNC',
    icon: <Calendar className="w-6 h-6" />,
    description: 'Configure real-time biometrics',
    status: 'PENDING',
    to: '/admin/portals/global-sync'
  }
];

export function AdminPortals() {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/admin/login');
        return;
      }
      
      const isAdminUser = session.user.email === 'admin@fitpath.com' || 
                          session.user.app_metadata?.role === 'admin' || 
                          session.user.user_metadata?.role === 'admin';
      
      if (!isAdminUser) {
        toast.error("UNAUTHORIZED_ACCESS: Restricted to Command-level nodes.");
        navigate('/admin/login');
      } else {
        setIsAdmin(true);
      }
      setIsLoading(false);
    };
    checkAuth();
  }, [navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <Activity className="w-12 h-12 text-primary animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">SYNCHRONIZING_CORE...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-900/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '60px 60px' }} />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <Link to="/admin" className="inline-flex items-center gap-3 text-primary/60 hover:text-primary transition-colors mb-12 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">RETURN_TO_COMMAND</span>
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 flex items-center gap-2">
              <ShieldCheck className="w-3 h-3 text-primary" />
              <span className="text-[8px] font-black uppercase tracking-widest text-primary">ADMIN_PORTALS_HUB</span>
            </div>
            <div className="flex items-center gap-2 text-white/40 text-[8px] font-black uppercase tracking-widest">
              <Cpu className="w-3 h-3" />
              SYSTEM_READY
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter leading-none">
            Administrative <span className="text-primary">Portals</span>.
          </h1>
          <p className="mt-6 text-gray-500 font-bold text-xs uppercase tracking-[0.2em] max-w-xl leading-relaxed">
            Select an operational node to manage platform-wide parameters, athlete deployment, and global synchronization protocols.
          </p>
        </motion.div>

        <div className="grid gap-6">
          {portals.map((portal, index) => (
            <motion.div
              key={portal.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <button 
                onClick={() => {
                  if (portal.to) {
                    navigate(portal.to);
                  } else {
                    toast.info(`${portal.title} protocol initialized.`);
                  }
                }}
                className="w-full flex items-center justify-between p-8 rounded-[2rem] bg-[#0A0A0A] hover:bg-white/[0.04] border border-white/5 hover:border-primary/50 transition-all duration-500 group relative overflow-hidden text-left"
              >
                {/* Subtle Grid overlay within card */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none group-hover:opacity-[0.07] transition-opacity" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '20px 20px' }} />
                
                <div className="flex items-center gap-8">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 group-hover:bg-primary group-hover:text-black transition-all duration-500 shadow-xl border border-white/10 group-hover:border-transparent">
                    {portal.icon}
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-4 mb-1">
                      <h3 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tighter group-hover:text-primary transition-colors">
                        {portal.title}
                      </h3>
                      <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[8px] font-black text-white/40 uppercase tracking-widest group-hover:text-primary/60 group-hover:border-primary/20 transition-all">
                        {portal.status}
                      </div>
                    </div>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">
                      {portal.description}
                    </p>
                  </div>
                </div>

                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-all bg-white/[0.02]">
                  <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-primary transition-all group-hover:translate-x-1" />
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-8 rounded-[2.5rem] bg-primary/[0.02] border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Terminal className="w-6 h-6 text-primary" />
            </div>
            <div>
              <span className="text-[8px] font-black text-primary uppercase tracking-[0.3em]">SYSTEM_ADVISORY</span>
              <p className="text-[10px] font-black text-white uppercase tracking-widest mt-1">
                ALL ADMINISTRATIVE ACTIONS ARE LOGGED IN THE NEURAL_HANDSHAKE STREAM.
              </p>
            </div>
          </div>
          <button className="px-8 py-4 bg-primary text-black rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white transition-all shadow-[0_0_30px_rgba(175,255,0,0.15)]">
            VIEW_AUDIT_LOGS
          </button>
        </div>
      </div>
    </div>
  );
}
