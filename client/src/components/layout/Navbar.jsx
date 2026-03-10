import React, { useState } from 'react';
import { Shield, Home, LayoutDashboard, Search, FileText, Github, Menu, X, Wallet, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
const Motion = motion;

const Navbar = ({ activeTab, onTabChange, isHidden, onConnectClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  if (isHidden) return null;

  const navItems = [
    { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'transaction-analyzer', label: 'Transaction Analyzer', icon: <Activity className="w-4 h-4" /> },
    { id: 'analyzer', label: 'Wallet Analyzer', icon: <Search className="w-4 h-4" /> },
    { id: 'reports', label: 'Risk Reports', icon: <FileText className="w-4 h-4" /> },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[98%] max-w-[1360px] z-[100] transition-all duration-500">
      <div className="glass-morphism rounded-[2.5rem] px-8 py-5 flex justify-between items-center border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-2xl">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onTabChange('home')}
        >
          <div className="bg-blue-600 p-2.5 rounded-xl shadow-xl shadow-blue-500/30 group-hover:scale-110 transition-all duration-300">
            <Shield className="w-6 h-6 text-white fill-white/10" />
          </div>
          <span className="text-2xl font-black tracking-tight text-white uppercase hidden sm:inline-block">
            Crypto <span className="text-blue-500">Vault</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl transition-all duration-300 ${
                activeTab === item.id 
                ? 'bg-blue-600 text-white shadow-[0_10px_20px_rgba(37,99,235,0.3)]' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-6">
          <button 
            onClick={onConnectClick}
            className="flex items-center gap-3 bg-white text-slate-950 hover:bg-slate-100 px-6 py-3 rounded-2xl transition-all duration-300 font-black text-sm shadow-xl active:scale-95"
          >
             <Wallet className="w-4 h-4" />
             Connect Wallet
          </button>
        </div>

        {/* Mobile menu button */}
        <button 
          className="lg:hidden p-3 text-white bg-white/5 rounded-2xl border border-white/10"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <Motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="lg:hidden mt-4 glass-morphism rounded-[2.5rem] border border-white/10 overflow-hidden shadow-3xl"
          >
            <div className="p-6 flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`flex items-center gap-4 p-4 rounded-2xl text-lg font-black transition-all ${
                    activeTab === item.id 
                    ? 'bg-blue-600 text-white' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
              <div className="h-px bg-white/10 my-4" />
              <button 
                onClick={() => {
                  onConnectClick();
                  setIsMenuOpen(false);
                }}
                className="w-full bg-white p-5 rounded-2xl text-slate-950 font-black text-lg flex items-center justify-center gap-3 shadow-2xl"
              >
                <Wallet className="w-6 h-6" />
                Connect Wallet
              </button>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
