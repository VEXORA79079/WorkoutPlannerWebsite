import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  LayoutGrid, 
  RefreshCcw, 
  Play, 
  Clock, 
  Eye,
  Search,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router';
import { toast } from 'sonner';

const videoNodes = [
  { id: 1, title: 'NEURAL_STRETCH_01', category: 'MOBILITY', status: 'SYNCED', duration: '12:40', views: '1.2K' },
  { id: 2, title: 'CORE_ISO_HYBRID', category: 'STRENGTH', status: 'OUTDATED', duration: '08:15', views: '3.4K' },
  { id: 3, title: 'ZENITH_FLOW_MAX', category: 'ENDURANCE', status: 'SYNCED', duration: '25:00', views: '8.9K' },
  { id: 4, title: 'KINETIC_RECOVERY', category: 'RECOVERY', status: 'SYNCED', duration: '15:30', views: '2.1K' },
  { id: 5, title: 'ALPHA_BURST_X', category: 'HIIT', status: 'PENDING', duration: '10:00', views: '0' },
];

export function UpdateVideoNodes() {
  const [isSyncing, setIsSyncing] = React.useState(false);

  const handleGlobalSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      toast.success('GLOBAL_VIDEO_NODES_SYNCED: All assets are now current.');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link to="/admin/portals" className="inline-flex items-center gap-3 text-primary/60 hover:text-primary transition-colors mb-12 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">RETURN_TO_PORTALS</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 flex items-center gap-2">
                  <LayoutGrid className="w-3 h-3 text-primary" />
                  <span className="text-[8px] font-black uppercase tracking-widest text-primary">VIDEO_NODE_MANAGEMENT</span>
                </div>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter leading-none">
                Update Video <span className="text-primary">Nodes</span>.
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-primary transition-colors" />
                <input 
                  placeholder="SEARCH_NODES..." 
                  className="pl-12 pr-6 py-4 w-64 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-white placeholder:text-gray-700 focus:outline-none focus:border-primary/50 transition-all" 
                />
              </div>
              <button 
                onClick={handleGlobalSync}
                disabled={isSyncing}
                className="bg-primary text-black px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_30px_rgba(175,255,0,0.1)] flex items-center gap-3 active:scale-95 disabled:opacity-50"
              >
                {isSyncing ? <RefreshCcw className="w-4 h-4 animate-spin" /> : <RefreshCcw className="w-4 h-4" />}
                SYNC_ALL_ASSETS
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videoNodes.map((node, i) => (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.02] backdrop-blur-3xl rounded-[2.5rem] border border-white/5 p-8 group hover:border-primary/30 transition-all relative overflow-hidden"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-primary group-hover:text-black transition-all duration-500 border border-white/10 group-hover:border-transparent">
                    <Play className="w-6 h-6 ml-1" />
                  </div>
                  <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border ${
                    node.status === 'SYNCED' ? 'bg-primary/5 border-primary/20 text-primary' : 
                    node.status === 'OUTDATED' ? 'bg-orange-500/5 border-orange-500/20 text-orange-400' :
                    'bg-white/5 border-white/10 text-gray-500'
                  }`}>
                    {node.status}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-black text-primary/60 uppercase tracking-widest mb-2 italic">#{node.category}</div>
                  <h3 className="text-xl font-black text-white uppercase italic tracking-tighter mb-6 leading-tight group-hover:text-primary transition-colors">
                    {node.title}
                  </h3>
                </div>

                <div className="flex items-center gap-6 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                    <Clock className="w-3.5 h-3.5" />
                    {node.duration}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                    <Eye className="w-3.5 h-3.5" />
                    {node.views}
                  </div>
                </div>
                
                {node.status === 'OUTDATED' && (
                  <div className="absolute bottom-8 right-8">
                    <AlertCircle className="w-5 h-5 text-orange-400 animate-pulse" />
                  </div>
                )}
              </motion.div>
            ))}
            
            <button className="bg-white/[0.01] hover:bg-white/[0.03] border-2 border-dashed border-white/5 hover:border-primary/30 rounded-[2.5rem] p-8 flex flex-col items-center justify-center gap-4 transition-all group">
              <div className="w-14 h-14 rounded-2xl border-2 border-dashed border-white/10 flex items-center justify-center text-gray-600 group-hover:text-primary group-hover:border-primary transition-all">
                <RefreshCcw className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black text-gray-600 group-hover:text-white uppercase tracking-[0.2em]">INITIALIZE_NEW_NODE</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
