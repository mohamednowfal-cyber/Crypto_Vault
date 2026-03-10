import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Shield, Activity, BarChart3, Database, ChevronDown, Info } from 'lucide-react';
import DashboardResults from '../components/dashboard/DashboardResults';
import WalletReputationCard from '../components/analyzer/WalletReputationCard';

const Motion = motion;

const WalletAnalyzer = ({ address, setAddress, onAnalyze, analyzing, results, error }) => {
  const [selectedChain, setSelectedChain] = useState('ethereum');
  const [isChainMenuOpen, setIsChainMenuOpen] = useState(false);

  const chains = [
    { id: 'ethereum', name: 'Ethereum', icon: '⟠', color: 'blue' },
    { id: 'polygon', name: 'Polygon', icon: '⬢', color: 'purple' },
    { id: 'bsc', name: 'BSC', icon: '🟡', color: 'yellow' },
    { id: 'solana', name: 'Solana', icon: '◎', color: 'green' },
    { id: 'arbitrum', name: 'Arbitrum', icon: '🔵', color: 'blue' },
    { id: 'avalanche', name: 'Avalanche', icon: '🔺', color: 'red' },
    { id: 'optimism', name: 'Optimism', icon: '🔴', color: 'red' },
    { id: 'base', name: 'Base', icon: '🔵', color: 'blue' },
  ];

  return (
    <div className="max-w-6xl mx-auto py-8">
      {/* Page Header */}
      <div className="mb-12">
        <h1 className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-500 tracking-tight">
          Wallet Intelligence & Risk Analysis
        </h1>
        <p className="text-slate-400 text-lg font-medium">
          Perform a deep scan of any EVM-compatible wallet to identify security risks and exposure.
        </p>
      </div>

      {/* Control Panel */}
      <section className="mb-12 relative z-50">
        <div className="glass-morphism p-10 rounded-[2.5rem] border border-white/10 shadow-3xl relative">
          {/* Subtle background element */}
          <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] pointer-events-none">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
               <Database className="w-32 h-32" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative z-10">
            {/* Blockchain Selector */}
            <div className="lg:col-span-1 z-50 relative">
              <label className="block text-sm font-semibold text-slate-400 mb-2 px-1">Blockchain</label>
              <div className="relative z-50">
                <button 
                  onClick={() => setIsChainMenuOpen(!isChainMenuOpen)}
                  className="w-full flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl px-4 py-4 hover:bg-white/10 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{chains.find(c => c.id === selectedChain).icon}</span>
                    <span className="font-bold">{chains.find(c => c.id === selectedChain).name}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isChainMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isChainMenuOpen && (
                    <Motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 w-full mt-2 glass border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50"
                    >
                      {chains.map(chain => (
                        <button
                          key={chain.id}
                          disabled={chain.disabled}
                          onClick={() => {
                            setSelectedChain(chain.id);
                            setIsChainMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-4 transition-all text-left ${chain.disabled ? 'opacity-40 grayscale cursor-not-allowed' : 'hover:bg-white/5 cursor-pointer'}`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-lg">{chain.icon}</span>
                            <span className="font-semibold">{chain.name}</span>
                          </div>
                          {chain.disabled && <span className="text-[10px] bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">Coming Soon</span>}
                        </button>
                      ))}
                    </Motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Address Input */}
            <div className="lg:col-span-3">
              <label className="block text-sm font-semibold text-slate-400 mb-2 px-1">Wallet Address</label>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5 group-focus-within:text-blue-500 transition-colors" />
                  <input 
                    type="text" 
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter ETH Address (0x...)"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 focus:outline-none transition-all placeholder:text-slate-600 font-mono text-sm"
                  />
                </div>
                <button 
                  onClick={() => onAnalyze()}
                  disabled={analyzing}
                  className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 px-8 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-blue-500/20 text-white min-w-[200px] flex items-center justify-center gap-2 group"
                >
                  {analyzing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Shield className="w-5 h-5 group-hover:animate-pulse" />
                      Run Analysis
                    </>
                  )}
                </button>
              </div>
              {error && (
                <Motion.p 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="mt-3 text-red-400 text-xs flex items-center gap-2 font-medium"
                >
                  <span className="bg-red-400/20 p-1 rounded-full">!</span> {error}
                </Motion.p>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 text-[11px] text-slate-500 font-medium bg-white/5 w-fit px-3 py-1.5 rounded-full border border-white/5">
             <Info className="w-3 h-3" />
             Only read-only access. We never ask for your private keys.
          </div>
        </div>
      </section>

      {/* Results Section */}
      <AnimatePresence mode="wait">
        {results ? (
          <Motion.div 
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <WalletReputationCard walletData={results} />
            <DashboardResults results={results} address={address} />
          </Motion.div>
        ) : !analyzing && (
          <Motion.div 
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            {/* Ready for scan hero */}
            <div className="text-center py-16 glass rounded-[2.5rem] border border-white/5 border-dashed">
              <div className="bg-blue-500/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-blue-400 opacity-50" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Ready for Scan</h3>
              <p className="text-slate-500 max-w-sm mx-auto">
                Enter a wallet address above to generate a comprehensive risk report and asset exposure analysis.
              </p>
            </div>

            {/* Empty State Features */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Dummy Reputation Card */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-500" />
                  Example Reputation Analysis
                </h3>
                <WalletReputationCard 
                  walletData={{
                    walletAgeDays: 450,
                    metrics: { totalTransactions: 852 },
                    riskAnalysis: {
                        suspiciousInteractions: 'Low',
                        transactionAbnormality: 'Low',
                        isFlaggedForFraud: false
                    }
                  }} 
                />
              </div>

              {/* New Feature: Global Threat Feed */}
              <div className="glass-morphism p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-[50px] pointer-events-none rounded-full" />
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-red-500" />
                  Live Network Threats
                </h3>
                <div className="space-y-4 relative z-10">
                  {[
                    { address: "0x7a2...b49", threat: "Phishing Contract Deployer", time: "2m ago", color: "bg-red-500" },
                    { address: "0x1f9...e3a", threat: "Tornado Cash Withdrawal", time: "15m ago", color: "bg-orange-500" },
                    { address: "0x8c3...d22", threat: "Known Drainer Wallet", time: "1h ago", color: "bg-red-500" },
                  ].map((threat, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${threat.color} shadow-[0_0_8px_currentColor]`} />
                        <div>
                          <p className="text-white font-mono text-sm tracking-tight">{threat.address}</p>
                          <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-0.5">{threat.threat}</p>
                        </div>
                      </div>
                      <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">{threat.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WalletAnalyzer;
