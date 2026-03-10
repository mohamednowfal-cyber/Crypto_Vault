import React from 'react';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'framer-motion';

const Motion = motion;

const Layout = ({ children, activeTab, onTabChange, isHidden, onConnectClick }) => {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-['Plus_Jakarta_Sans'] selection:bg-blue-500/30">
      {/* Background Decorative Blobs - Global */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[20%] left-[-5%] w-[30%] h-[30%] bg-indigo-600/5 blur-[100px] rounded-full" />
      </div>

      <Navbar activeTab={activeTab} onTabChange={onTabChange} isHidden={isHidden} onConnectClick={onConnectClick} />
      
      <main className="relative z-10 min-h-[calc(100vh-80px)]">
        <AnimatePresence mode="wait">
          <Motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            {children}
          </Motion.div>
        </AnimatePresence>
      </main>

      <footer className="relative z-10 bg-slate-950 border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500 text-sm font-bold uppercase tracking-widest">
           <div className="flex items-center gap-2 text-white">
             <div className="w-2 h-2 rounded-full bg-blue-500" />
             CRYPTRORISK AI ENGINE ACTIVE
           </div>
           {/* Navigation Links Removed per User Request */}
           <div className="flex gap-10">
           </div>
           <div className="text-slate-700">&copy; 2026 Crypto Vault</div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
