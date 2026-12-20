import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Users, 
  Search, 
  ShieldCheck, 
  UserPlus, 
  MoreVertical, 
  Trash2,
  Lock,
  Zap,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router';
import { toast } from 'sonner';

const athletes = [
  { id: '1', name: 'Jaxon Storm', email: 'jaxon@storm.com', access: 'ZENITH', status: 'ACTIVE', lastSync: '12M AGO' },
  { id: '2', name: 'Nova Blade', email: 'nova@blade.io', access: 'ALPHA', status: 'ACTIVE', lastSync: '3H AGO' },
  { id: '3', name: 'Kai Ryker', email: 'kai@ryker.net', access: 'CORE', status: 'INACTIVE', lastSync: '2D AGO' },
  { id: '4', name: 'Luna Vance', email: 'luna@vance.com', access: 'ZENITH', status: 'ACTIVE', lastSync: '5M AGO' },
  { id: '5', name: 'Silas Vane', email: 'silas@vane.org', access: 'ALPHA', status: 'ACTIVE', lastSync: '1H AGO' },
];

export function AthleteAccessMgmt() {
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleUpdateAccess = (name: string) => {
    toast.success(`NODE_ACCESS_RECONFIGURED: Permissions updated for ${name.toUpperCase()}.`);
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 relative overflow-hidden text-white font-sans">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '60px 60px' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link to="/admin/portals" className="inline-flex items-center gap-3 text-primary/60 hover:text-primary transition-colors mb-12 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">RETURN_TO_PORTALS</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-16">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 flex items-center gap-2">
                  <ShieldCheck className="w-3 h-3 text-primary" />
                  <span className="text-[8px] font-black uppercase tracking-widest text-primary">ATHLETE_PERMISSION_MGMT</span>
                </div>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white uppercase italic tracking-tighter leading-none">
                Athlete Access <span className="text-primary">Mgmt</span>.
              </h1>
            </div>

            <div className="flex items-center gap-6">
              <div className="relative group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-primary transition-colors" />
                <input 
                  placeholder="SEARCH_ATHLETE_NODES..." 
                  className="pl-12 pr-6 py-4 w-72 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-white placeholder:text-gray-700 focus:outline-none focus:border-primary/50 transition-all" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="bg-primary text-black px-10 py-5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_40px_rgba(175,255,0,0.15)] flex items-center gap-3 active:scale-95">
                <UserPlus className="w-4 h-4" />
                INITIALIZE_NEW_ATHLETE
              </button>
            </div>
          </div>

          <div className="bg-white/[0.02] backdrop-blur-3xl rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl">
            <div className="p-8 flex items-center justify-between border-b border-white/5 bg-white/[0.01]">
              <div className="flex gap-12 text-[10px] font-black text-gray-500 uppercase tracking-widest px-8">
                <span className="min-w-[280px]">ATHLETE_IDENTITY</span>
                <span className="min-w-[120px]">ACCESS_LEVEL</span>
                <span className="min-w-[120px]">NODE_STATUS</span>
                <span className="min-w-[120px]">LAST_SYNC</span>
              </div>
            </div>

            <div className="divide-y divide-white/5">
              {athletes.filter(a => a.name.toLowerCase().includes(searchQuery.toLowerCase())).map((athlete, i) => (
                <motion.div 
                  key={athlete.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-8 flex items-center justify-between hover:bg-white/[0.01] transition-all group"
                >
                  <div className="flex items-center gap-6 min-w-[280px]">
                    <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-black italic text-gray-400 group-hover:bg-primary group-hover:text-black transition-all">
                      {athlete.name.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-lg font-black text-white uppercase tracking-tight group-hover:text-primary transition-colors">{athlete.name}</span>
                      <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest leading-none mt-1">{athlete.email}</span>
                    </div>
                  </div>

                  <div className="min-w-[120px]">
                    <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg border text-[8px] font-black uppercase tracking-[0.2em] ${
                      athlete.access === 'ZENITH' ? 'border-primary/30 bg-primary/5 text-primary' : 
                      athlete.access === 'ALPHA' ? 'border-indigo-400/30 bg-indigo-400/5 text-indigo-400' :
                      'border-white/10 bg-white/5 text-gray-500'
                    }`}>
                      {athlete.access === 'ZENITH' ? <Zap className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                      {athlete.access}
                    </div>
                  </div>

                  <div className="min-w-[120px]">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${athlete.status === 'ACTIVE' ? 'bg-primary shadow-[0_0_10px_rgba(175,255,0,0.5)]' : 'bg-gray-700'}`} />
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{athlete.status}</span>
                    </div>
                  </div>

                  <div className="min-w-[120px]">
                    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest tabular-nums">{athlete.lastSync}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => handleUpdateAccess(athlete.name)}
                      className="p-3 bg-white/5 hover:bg-primary hover:text-black rounded-xl border border-white/5 transition-all text-gray-500 group-hover:border-primary/20"
                    >
                      <Zap className="w-4 h-4" />
                    </button>
                    <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-all text-gray-500">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-8 p-10 rounded-[3rem] bg-indigo-900/[0.03] border border-indigo-500/10">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
                <ShieldCheck className="w-8 h-8 text-indigo-400" />
              </div>
              <div>
                <span className="text-[8px] font-black text-indigo-400 uppercase tracking-[0.3em]">SECURE_ACCESS_ADVISORY</span>
                <p className="text-[10px] font-black text-white/60 uppercase tracking-widest mt-1">
                  Access level elevation requires secondary neural handshake verification.
                </p>
              </div>
            </div>
            <button className="bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10 transition-all">
              VIEW_ACCESS_AUDIT_LOGS
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
