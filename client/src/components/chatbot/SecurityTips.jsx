import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Info } from 'lucide-react';

const SecurityTips = () => {
  const tips = [
    "Never share your seed phrase or private keys with anyone.",
    "Always double-check destination addresses character by character.",
    "Avoid unknown tokens appearing in your wallet (unclaimed airdrops).",
    "Analyze wallet risk scores before interacting with a new DEX.",
    "Use hardware wallets for long-term storage of protocol assets.",
    "Enable 2FA on all centralized exchange accounts.",
    "Revoke token approvals periodically for unverified contracts."
  ];

  const [currentTip, setCurrentTip] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip(prev => (prev + 1) % tips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [tips.length]);

  return (
    <div className="hidden lg:flex w-[100px] bg-white/[0.01] border-l border-white/5 flex-col items-center py-6 gap-8 overflow-hidden relative">
      <div className="absolute inset-0 bg-blue-500/5 blur-[80px] pointer-events-none" />
      
      <div className="p-2.5 bg-blue-600/10 rounded-xl border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)] relative z-10" title="Security Awareness">
        <Info size={18} className="text-blue-500" />
      </div>

      <div className="flex-1 flex flex-col justify-center gap-8 relative z-10 w-full">
        <AnimatePresence mode="wait">
          <Motion.div
            key={currentTip}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full rotate-90 whitespace-nowrap flex items-center justify-center pointer-events-none"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 filter drop-shadow-md">
              Forensic Tip: <span className="text-blue-400 font-semibold">{tips[currentTip]}</span>
            </span>
          </Motion.div>
        </AnimatePresence>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03] z-0">
          <ShieldAlert size={120} className="text-blue-500" />
        </div>
      </div>

      <div className="flex flex-col gap-2 relative z-10">
         <div className={`w-1 h-6 rounded-full transition-all duration-1000 ${currentTip % 2 === 0 ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]' : 'bg-slate-800'}`} />
         <div className={`w-1 h-6 rounded-full transition-all duration-1000 ${currentTip % 2 === 1 ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]' : 'bg-slate-800'}`} />
      </div>
    </div>
  );
};

export default SecurityTips;
