import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Activity, 
  Download, 
  Wifi, 
  WifiOff, 
  User, 
  Zap, 
  Clock,
  RefreshCw,
  Search,
  Filter,
  ShieldCheck,
  Terminal
} from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { supabase } from '../../utils/supabase/client';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { toast } from 'sonner';

interface EnrichedUser {
  id: string;
  email: string;
  name: string;
  lastSignIn: string | null;
  createdAt: string;
  latestActivity: string;
  status: 'ONLINE' | 'OFFLINE';
}

export function UserActivitySync() {
  const navigate = useNavigate();
  const [users, setUsers] = React.useState<EnrichedUser[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  const fetchUsers = async (showToast = false) => {
    try {
      setIsRefreshing(true);
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/admin/login');
        return;
      }

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/list-users`, {
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
          'apikey': publicAnonKey
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch user synchronization data');
      }

      const data = await response.json();
      setUsers(data.users || []);
      if (showToast) toast.success("PROTOCOL_STREAM_SYNCHRONIZED: Global athlete nodes updated.");
    } catch (err: any) {
      console.error("Fetch users error:", err);
      toast.error(`SYNC_ERROR: ${err.message}`);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  React.useEffect(() => {
    fetchUsers();
    const interval = setInterval(() => fetchUsers(false), 30000); // Auto-refresh every 30s
    return () => clearInterval(interval);
  }, [navigate]);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleExport = () => {
    const data = JSON.stringify(users, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fitpath_protocol_export_${new Date().toISOString()}.json`;
    a.click();
    toast.success("DATA_EXPORTED: Protocol synchronization logs compiled.");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <Activity className="w-12 h-12 text-primary animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">CONNECTING_TO_LIVE_STREAM...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 relative overflow-hidden text-white font-sans">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '60px 60px' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-16">
            <div>
              <Link to="/admin/portals" className="inline-flex items-center gap-3 text-primary/60 hover:text-primary transition-colors mb-12 group">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">RETURN_TO_COMMAND</span>
              </Link>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 flex items-center gap-2">
                  <Activity className="w-3 h-3 text-primary" />
                  <span className="text-[8px] font-black uppercase tracking-widest text-primary">ADMIN_LIVE_PROTOCOL_STREAM</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isRefreshing ? 'bg-primary animate-ping' : 'bg-primary'}`} />
                  <span className="text-[8px] font-black text-white/40 uppercase tracking-widest">STREAMING_REALTIME</span>
                </div>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-black text-white uppercase italic tracking-tighter leading-none">
                Live Protocol <span className="text-primary">Stream</span>.
              </h1>
              <p className="mt-6 text-gray-500 font-bold text-xs uppercase tracking-[0.2em] max-w-xl leading-relaxed">
                REAL-TIME SYNCHRONIZATION OF ATHLETE TRAINING DATA ACROSS GLOBAL NODES.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => fetchUsers(true)}
                disabled={isRefreshing}
                className="p-5 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all text-gray-400 disabled:opacity-50"
              >
                <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
              </button>
              <button 
                onClick={handleExport}
                className="bg-[#111] hover:bg-white hover:text-black border border-white/10 px-8 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 shadow-xl active:scale-95 group"
              >
                <Download className="w-4 h-4 text-primary group-hover:text-black" />
                EXPORT_DATA
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 mb-12">
            <div className="flex-1 relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-primary transition-colors" />
              <input 
                placeholder="FILTER_ATHLETE_STREAM..." 
                className="pl-14 pr-8 py-6 w-full bg-white/[0.03] border border-white/10 rounded-3xl text-[11px] font-black uppercase tracking-[0.2em] text-white placeholder:text-gray-700 focus:outline-none focus:border-primary/40 focus:bg-white/[0.05] transition-all" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="px-8 py-6 rounded-3xl bg-white/[0.03] border border-white/10 flex items-center gap-8">
                <div className="flex flex-col">
                  <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">CONNECTED_ATHLETES</span>
                  <span className="text-xl font-black text-primary italic leading-none mt-1">{users.filter(u => u.status === 'ONLINE').length}</span>
                </div>
                <div className="w-px h-8 bg-white/10" />
                <div className="flex flex-col">
                  <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">TOTAL_NODES</span>
                  <span className="text-xl font-black text-white italic leading-none mt-1">{users.length}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0A0A0A]/80 backdrop-blur-3xl rounded-[3.5rem] border border-white/5 overflow-hidden shadow-2xl relative">
            {/* Table Header */}
            <div className="grid grid-cols-12 p-10 border-b border-white/5 bg-white/[0.01]">
              <div className="col-span-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] px-4">ATHLETE_IDENTIFIER</div>
              <div className="col-span-3 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">ACTIVE_PROTOCOL</div>
              <div className="col-span-2 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">NODE_STATUS</div>
              <div className="col-span-2 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">LAST_HANDSHAKE</div>
              <div className="col-span-1"></div>
            </div>

            <div className="min-h-[400px] relative">
              <AnimatePresence mode="popLayout">
                {filteredUsers.length > 0 ? (
                  <div className="divide-y divide-white/5">
                    {filteredUsers.map((user, i) => (
                      <motion.div 
                        key={user.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: i * 0.03 }}
                        className="grid grid-cols-12 p-10 items-center hover:bg-white/[0.02] transition-all group relative"
                      >
                        {/* Glow effect for online users */}
                        {user.status === 'ONLINE' && (
                          <div className="absolute inset-y-0 left-0 w-1 bg-primary shadow-[0_0_20px_rgba(175,255,0,0.8)]" />
                        )}

                        <div className="col-span-4 flex items-center gap-8 px-4">
                          <div className="relative">
                            <div className={`w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-xs font-black italic text-gray-400 group-hover:bg-primary group-hover:text-black transition-all duration-500 shadow-lg ${user.status === 'ONLINE' ? 'ring-2 ring-primary/20' : ''}`}>
                              {user.name.charAt(0)}
                            </div>
                            {user.status === 'ONLINE' && (
                              <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full border-4 border-black animate-pulse" />
                            )}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-xl font-black text-white uppercase italic tracking-tighter group-hover:text-primary transition-colors leading-none">{user.name}</span>
                            <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest mt-2">{user.email}</span>
                          </div>
                        </div>

                        <div className="col-span-3">
                          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-xl bg-white/5 border border-white/10 group-hover:border-primary/20 transition-all">
                            <Zap className={`w-3.5 h-3.5 ${user.status === 'ONLINE' ? 'text-primary' : 'text-gray-600'}`} />
                            <span className={`text-[10px] font-black uppercase tracking-widest ${user.latestActivity === 'NO_RECENT_PROTOCOL' ? 'text-gray-700' : 'text-white'}`}>
                              {user.latestActivity}
                            </span>
                          </div>
                        </div>

                        <div className="col-span-2">
                          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] ${
                            user.status === 'ONLINE' 
                              ? 'bg-primary/10 text-primary border border-primary/30' 
                              : 'bg-white/5 text-gray-600 border border-white/10'
                          }`}>
                            {user.status === 'ONLINE' ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                            {user.status}
                          </div>
                        </div>

                        <div className="col-span-2">
                          <div className="flex items-center gap-2.5 text-white/40 group-hover:text-white/60 transition-colors">
                            <Clock className="w-3.5 h-3.5" />
                            <span className="text-[10px] font-black uppercase tracking-widest tabular-nums">
                              {user.lastSignIn ? new Date(user.lastSignIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'}
                            </span>
                          </div>
                        </div>

                        <div className="col-span-1 flex justify-end px-4">
                          <button 
                            onClick={() => {
                              toast.info(`NODE_TELEMETRY: Accessing detailed logs for ${user.name.toUpperCase()}...`);
                            }}
                            className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center hover:bg-primary hover:text-black transition-all group/btn"
                          >
                            <User className="w-5 h-5 text-gray-600 group-hover/btn:text-black" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-40 px-10 text-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-8 border border-white/10"
                    >
                      <Activity className="w-10 h-10 text-gray-700" />
                    </motion.div>
                    <h3 className="text-xl font-black text-gray-600 uppercase italic tracking-tighter mb-4">
                      NO GLOBAL PROTOCOL SYNCHRONIZATION DETECTED IN CURRENT CYCLE.
                    </h3>
                    <p className="text-[10px] font-black text-gray-800 uppercase tracking-[0.3em] max-w-sm mb-12">
                      AWAITING ATHLETE NODE INITIALIZATION OR ACTIVE TELEMETRY UPLOAD.
                    </p>
                    <button 
                      onClick={async () => {
                        try {
                          setIsRefreshing(true);
                          const { data: { session } } = await supabase.auth.getSession();
                          const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/seed-data`, {
                            method: 'POST',
                            headers: {
                              'Authorization': `Bearer ${session?.access_token}`,
                              'apikey': publicAnonKey
                            }
                          });
                          if (response.ok) {
                            toast.success("SYSTEM_INITIALIZED: Athlete nodes and protocol logs synchronized.");
                            fetchUsers();
                          } else {
                            throw new Error("Initialization failed");
                          }
                        } catch (err) {
                          toast.error("INITIALIZATION_FAILED: Handshake sync error.");
                        } finally {
                          setIsRefreshing(false);
                        }
                      }}
                      disabled={isRefreshing}
                      className="px-10 py-5 bg-primary text-black rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white transition-all shadow-[0_0_50px_rgba(175,255,0,0.15)] flex items-center gap-3 active:scale-95 mx-auto"
                    >
                      {isRefreshing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                      INITIALIZE_DEMO_ATHLETES
                    </button>
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Subtle overlay grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '30px 30px' }} />
          </div>

          <div className="mt-20 p-12 rounded-[3.5rem] bg-primary/[0.02] border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex items-center gap-8">
              <div className="w-20 h-20 rounded-[2rem] bg-primary/10 flex items-center justify-center shadow-[0_0_40px_rgba(175,255,0,0.1)]">
                <Terminal className="w-10 h-10 text-primary" />
              </div>
              <div>
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">SYSTEM_OVERSIGHT_ADVISORY</span>
                <p className="text-sm font-black text-white/80 uppercase tracking-widest mt-2 leading-relaxed">
                  ALL PROTOCOL SYNCHRONIZATION EVENTS ARE LOGGED IN THE IMMUTABLE <span className="text-primary italic">ZENITH_LEDGER</span>.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1,2,3].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-black bg-white/5 flex items-center justify-center text-[10px] font-black text-white/20">
                    N{i}
                  </div>
                ))}
              </div>
              <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">ACTIVE_MONITORING_NODES</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
