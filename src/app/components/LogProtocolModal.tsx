import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Dumbbell, 
  Clock, 
  Zap, 
  CheckCircle2, 
  Loader2,
  AlertCircle
} from 'lucide-react';
import { supabase } from '../../utils/supabase/client';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { toast } from 'sonner';

interface LogProtocolModalProps {
  onClose: () => void;
  onSuccess?: () => void;
}

export function LogProtocolModal({ onClose, onSuccess }: LogProtocolModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    workoutName: '',
    duration: '',
    intensity: 'MEDIUM'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    console.log("[ZENITH_DEBUG] Initializing handshake sync v3...");
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        toast.error("Handshake expired. Please re-authenticate.");
        return;
      }

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-89d9fedf/log-workout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
          'apikey': publicAnonKey
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        let errorData;
        try {
          const text = await response.text();
          try {
            errorData = JSON.parse(text);
          } catch (e) {
            errorData = { error: `HTTP_ERROR_${response.status}`, details: text };
          }
        } catch (e) {
          errorData = { error: `NETWORK_ERROR_${response.status}` };
        }
        
        const finalMsg = errorData.error || errorData.message || `Handshake failed at status code: ${response.status}`;
        throw new Error(`[NEURAL_SYNC_FAILURE] ${finalMsg}`);
      }

      setStep(3);
      toast.success("Protocol data ingested successfully");
      setTimeout(() => {
        onSuccess?.();
        onClose();
      }, 2000);
    } catch (error: any) {
      console.error("[ZENITH_SYNC_FAIL]", error);
      toast.error(`[SYNC_ERROR] ${error.message || "Encryption error during data ingestion"}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const intensities = ['LOW', 'MEDIUM', 'HIGH', 'EXTREME'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/5"
      >
        {/* Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
        
        <div className="p-8 md:p-10 space-y-8">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-primary font-mono text-[10px] tracking-[0.3em]">
                <Dumbbell size={12} />
                DATA_INGESTION_HUB
              </div>
              <h2 className="text-3xl font-black italic tracking-tighter text-white uppercase">Log Protocol</h2>
            </div>
            <button 
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 border border-white/10 text-white/40 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.form 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={(e) => { e.preventDefault(); setStep(2); }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Protocol Name</label>
                    <input 
                      required
                      type="text"
                      placeholder="e.g. ALPHA_CHEST_PUMP"
                      value={formData.workoutName}
                      onChange={(e) => setFormData({...formData, workoutName: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/10 focus:outline-none focus:border-primary/50 transition-colors uppercase font-mono italic"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Duration (Min)</label>
                    <div className="relative">
                      <input 
                        required
                        type="number"
                        placeholder="45"
                        value={formData.duration}
                        onChange={(e) => setFormData({...formData, duration: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/10 focus:outline-none focus:border-primary/50 transition-colors font-mono"
                      />
                      <Clock size={16} className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20" />
                    </div>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-white text-black rounded-2xl font-black text-sm tracking-widest hover:bg-primary transition-all active:scale-95"
                >
                  NEXT_PHASE
                </button>
              </motion.form>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Select Intensity Level</label>
                  <div className="grid grid-cols-2 gap-4">
                    {intensities.map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setFormData({...formData, intensity: lvl})}
                        className={`py-4 rounded-2xl border font-black text-[10px] tracking-widest transition-all ${
                          formData.intensity === lvl 
                          ? 'bg-primary border-primary text-black shadow-[0_0_20px_rgba(175,255,0,0.2)]' 
                          : 'bg-white/5 border-white/10 text-white/40 hover:border-white/30'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setStep(1)}
                    className="flex-1 py-5 border border-white/10 rounded-2xl font-black text-sm tracking-widest text-white/40 hover:text-white transition-all"
                  >
                    BACK
                  </button>
                  <button 
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex-[2] py-5 bg-primary text-black rounded-2xl font-black text-sm tracking-widest hover:bg-white transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : 'INITIALIZE_SYNC'}
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center text-center space-y-6"
              >
                <div className="relative">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 12 }}
                    className="w-24 h-24 bg-primary rounded-full flex items-center justify-center"
                  >
                    <CheckCircle2 size={48} className="text-black" />
                  </motion.div>
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 bg-primary rounded-full -z-10"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black italic text-white uppercase tracking-tighter">Sync Complete</h3>
                  <p className="text-xs text-white/40 font-mono tracking-widest uppercase italic">Data Ingested into Neural Database</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Info */}
        <div className="p-6 bg-white/5 border-t border-white/10 flex items-center justify-between text-[8px] font-mono text-white/20 uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <Zap size={10} className="text-primary" />
            ENCRYPTION: AES_256
          </div>
          <div>STATUS: SECURE</div>
        </div>
      </motion.div>
    </div>
  );
}
