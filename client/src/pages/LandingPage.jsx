import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Shield, 
  Layers, 
  ArrowRight, 
  Search, 
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AssetExposure from '../components/dashboard/AssetExposure';

const Motion = motion;

const LandingPage = ({ onStartAnalyze, isStatsViewActive }) => {
  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    if (isStatsViewActive) {
      isStatsViewActive(showStats);
    }
  }, [showStats, isStatsViewActive]);

  return (
    <div className="relative min-h-screen bg-[#020617] overflow-hidden selection:bg-blue-500/30">
      {/* Immersive Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid-white opacity-20" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-600/10 via-transparent to-transparent" />
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-600/20 blur-[120px] rounded-full animate-pulse delay-1000" />
        
        {/* Animated Background Coin */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl opacity-[0.05] filter blur-[1px] animate-float pointer-events-none">
          <img 
            src="/crypto_landing_coin_hero_1773133476685.png" 
            alt="" 
            className="w-full h-auto"
          />
        </div>

        {/* Circuit/Tech Lines (SVG) */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="circuit" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M0 50 H100 M50 0 V100" stroke="rgba(59,130,246,0.2)" strokeWidth="0.5" fill="none" />
              <circle cx="50" cy="50" r="2" fill="rgba(59,130,246,0.3)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>
      </div>

      {/* Hero Content */}
      <section className="relative z-10 pt-20 pb-12 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Text Area */}
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full flex flex-col items-center mt-12"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/10 text-cyan-400 text-[10px] font-black tracking-[0.3em] uppercase mb-8 shadow-3xl">
            <Zap className="w-3 h-3 fill-cyan-400/20" /> 
            Blockchain Security Protocol v4.0
          </div>
          
          <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black mb-8 leading-[0.9] tracking-tighter text-white uppercase drop-shadow-2xl">
            Crypto <span className="text-blue-500">Vault</span> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-500">
              Intelligence
            </span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-lg sm:text-2xl text-slate-400 max-w-4xl mx-auto mb-10 leading-relaxed font-medium px-4">
            Detect crypto wallet risks before they compromise your funds. Institutional-grade safety evaluations, behavioral intelligence, and precise asset exposure maps.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <button 
              onClick={() => onStartAnalyze('')}
              className="group h-16 px-10 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-2xl text-lg font-black transition-all shadow-[0_10px_30px_rgba(37,99,235,0.4)] active:scale-95 flex items-center gap-3 text-white uppercase tracking-widest"
            >
              Analyze Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </button>
            <button 
              onClick={() => setShowStats(true)}
              className="h-16 px-10 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-lg font-bold transition-all backdrop-blur-md flex items-center gap-3 text-white uppercase tracking-widest"
            >
              View Stats <Search className="w-5 h-5 opacity-50" />
            </button>
          </div>
        </Motion.div>
      </section>

      {/* Stats Modal */}
      <AnimatePresence>
        {showStats && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <Motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setShowStats(false)}
               className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl" 
            />
            <Motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="relative w-full max-w-4xl glass-morphism p-10 rounded-[3rem] border border-white/10 shadow-3xl bg-slate-900/40 max-h-[90vh] overflow-y-auto"
            >
               <div className="flex justify-between items-center mb-10">
                  <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Global Security Stats</h2>
                  <button onClick={() => setShowStats(false)} className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all">
                    <X className="w-6 h-6 text-white" />
                  </button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                  <div className="p-8 bg-blue-600/10 rounded-3xl border border-blue-600/20">
                     <div className="text-blue-500 text-xs font-black uppercase tracking-widest mb-2">Total Scanned</div>
                     <div className="text-4xl font-black text-white">4.2M+</div>
                  </div>
                  <div className="p-8 bg-indigo-600/10 rounded-3xl border border-indigo-600/20">
                     <div className="text-indigo-500 text-xs font-black uppercase tracking-widest mb-2">Risks Identified</div>
                     <div className="text-4xl font-black text-white">128K</div>
                  </div>
                  <div className="p-8 bg-cyan-600/10 rounded-3xl border border-cyan-600/20">
                     <div className="text-cyan-500 text-xs font-black uppercase tracking-widest mb-2">Funds Secured</div>
                     <div className="text-4xl font-black text-white">$1.4B</div>
                  </div>
               </div>

               <div className="bg-slate-950/50 p-8 rounded-[2.5rem] border border-white/5">
                  <AssetExposure />
               </div>
            </Motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Feature Section (Simplified) */}
      <section className="relative z-10 py-16 px-6 bg-slate-900/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
           <div className="text-center mb-24">
              <div className="text-blue-500 font-black tracking-[0.4em] uppercase text-xs mb-6">Advanced Metrics</div>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase">Institutional Grade <br /> <span className="text-slate-500">Protection Layer</span></h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20">
              {[
                { title: "Behavioral DNA", desc: "Advanced logic mapping for every transaction segment across EVM chains.", icon: <Shield className="text-blue-500" /> },
                { title: "Institutional Risk", desc: "Enterprise-grade metrics for protocol integrity and liquidity safety.", icon: <Layers className="text-indigo-500" /> },
                { title: "Real-time Atomic", desc: "Live scanning of multi-chain assets and dependencies with zero lag.", icon: <Zap className="text-cyan-500" /> }
              ].map((feature, i) => (
                <div key={i} className="flex flex-col items-center text-center md:items-start md:text-left gap-8 bg-white/[0.02] p-10 rounded-[3rem] border border-white/5 group hover:bg-white/[0.05] transition-all">
                   <div className="flex-shrink-0 w-20 h-20 glass rounded-3xl flex items-center justify-center border border-white/10 group-hover:bg-blue-600 transition-all duration-500 shadow-2xl">
                      {React.cloneElement(feature.icon, { size: 36, className: "group-hover:text-white transition-colors" })}
                   </div>
                   <div className="text-left">
                      <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">{feature.title}</h3>
                      <p className="text-slate-400 font-medium leading-[1.7] text-lg">{feature.desc}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
