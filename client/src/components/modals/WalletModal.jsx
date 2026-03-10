import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, X, Wallet, ArrowRight, CheckCircle2, Globe } from 'lucide-react';

const Motion = motion;

const WalletModal = ({ isOpen, onClose, onConnect }) => {
  const [address, setAddress] = useState('');
  const [network, setNetwork] = useState('ethereum');
  const [isConnecting, setIsConnecting] = useState(false);

  const networks = [
    { id: 'ethereum', name: 'Ethereum Mainnet', icon: '💎' },
    { id: 'polygon', name: 'Polygon Network', icon: '🟣' },
    { id: 'bnb', name: 'BNB Smart Chain', icon: '🟡' }
  ];

  const handleConnect = () => {
    if (!address) return;
    setIsConnecting(true);
    // Simulate connection delay
    setTimeout(() => {
      onConnect(address, network);
      setIsConnecting(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[200]"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[201] p-6">
            <Motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#020617] border border-white/10 w-full max-w-md rounded-[2.5rem] pointer-events-auto overflow-hidden shadow-3xl relative"
            >
              <div className="p-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-blue-500/10 rounded-xl border border-blue-500/20">
                      <Wallet className="w-5 h-5 text-blue-500" />
                    </div>
                    <h3 className="text-xl font-black text-white uppercase tracking-tight">Connect Protocol</h3>
                  </div>
                  <button 
                    onClick={onClose}
                    className="p-2 hover:bg-white/5 rounded-xl transition-colors text-slate-500 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Address Input */}
                  <div>
                    <label className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2 block px-1">
                      Wallet Identity (ENS or 0x)
                    </label>
                    <div className="relative group">
                      <input 
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="0x71C765... or vitalik.eth"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-mono text-sm focus:outline-none focus:border-blue-500/50 transition-all group-hover:bg-white/10"
                      />
                      {address && (
                        <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-500" />
                      )}
                    </div>
                  </div>

                  {/* Network Selection */}
                  <div>
                    <label className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-4 block px-1">
                      Select Network Layer
                    </label>
                    <div className="grid grid-cols-1 gap-3">
                      {networks.map((net) => (
                        <button
                          key={net.id}
                          onClick={() => setNetwork(net.id)}
                          className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                            network === net.id 
                            ? 'bg-blue-600/10 border-blue-500/50 text-white' 
                            : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{net.icon}</span>
                            <span className="font-bold text-sm">{net.name}</span>
                          </div>
                          {network === net.id && (
                            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    disabled={!address || isConnecting}
                    onClick={handleConnect}
                    className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95 mt-4 ${
                      !address 
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                      : 'bg-white text-slate-950 hover:bg-blue-50 shadow-blue-500/10'
                    }`}
                  >
                    {isConnecting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                        Authorizing...
                      </>
                    ) : (
                      <>
                        Initialize Connection <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[10px] text-slate-600 font-medium uppercase tracking-tight">
                    Secure non-custodial handshake via CryptoVault-Auth-v2
                  </p>
                </div>
              </div>
            </Motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default WalletModal;
