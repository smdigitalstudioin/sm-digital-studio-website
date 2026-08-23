import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0F172A] text-white"
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          animate={{ scale: [0.9, 1.1, 0.9], rotate: [0, 180, 360] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-emerald-400 p-0.5 shadow-2xl flex items-center justify-center mb-6"
        >
          <div className="w-full h-full bg-[#0F172A] rounded-[14px] flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-blue-400" />
          </div>
        </motion.div>

        <h1 className="text-2xl font-bold tracking-tight font-heading mb-2">
          SM <span className="text-blue-500">DIGITAL STUDIO</span>
        </h1>
        <p className="text-xs tracking-widest text-slate-400 uppercase font-medium">
          Design • Develop • Analyze
        </p>

        <div className="w-48 h-1 bg-slate-800 rounded-full mt-6 overflow-hidden">
          <motion.div
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full bg-gradient-to-r from-blue-600 to-emerald-400 rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
}
