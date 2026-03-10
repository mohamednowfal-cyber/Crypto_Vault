import React from 'react';
import { Search } from 'lucide-react';

const WalletInput = ({ address, setAddress, onAnalyze, analyzing, error }) => {
  return (
    <section className="mb-12">
      <div className="glass p-8 rounded-3xl border border-white/10 shadow-2xl">
        <h2 className="text-2xl font-semibold mb-2">Scan Any Wallet</h2>
        <p className="text-slate-400 mb-6 text-sm">Enter an Ethereum or EVM compatible address to analyze risks.</p>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Paste Ethereum / EVM address (0x...)"
              className="w-full bg-slate-900 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all placeholder:text-slate-500 text-white"
            />
          </div>
          <button 
            onClick={() => onAnalyze()}
            disabled={analyzing}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 px-8 py-4 rounded-2xl font-semibold transition-all shadow-lg shadow-blue-500/20 text-white min-w-[160px]"
          >
            {analyzing ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing...
              </span>
            ) : 'Analyze Risk'}
          </button>
        </div>
        {error && <p className="mt-4 text-red-400 text-sm flex items-center gap-2">
          <span>⚠️</span> {error}
        </p>}
      </div>
    </section>
  );
};

export default WalletInput;
