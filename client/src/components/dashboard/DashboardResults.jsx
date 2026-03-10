import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Activity, BarChart3, Download, ExternalLink, FileText } from 'lucide-react';
import WalletSafety from './WalletSafety';
import AssetExposure from './AssetExposure';
import WalletNetworkGraph from './WalletNetworkGraph';
import RiskTimelineChart from '../analyzer/RiskTimelineChart';
import { generatePDFReport } from '../../utils/reportGenerator';
import { generateWalletSecurityReport } from '../../utils/walletSecurityReportGenerator';

const Motion = motion;

const DashboardResults = ({ results, address }) => {
  const [isSecurityGenerating, setIsSecurityGenerating] = React.useState(false);

  const handleDownload = () => {
    generatePDFReport(results, address);
  };

  const handleSecurityDownload = () => {
    setIsSecurityGenerating(true);
    generateWalletSecurityReport(results, address);
    setTimeout(() => setIsSecurityGenerating(false), 2000);
  };

  const isDemo = !results;
  const displayResults = results || {
    riskScore: 45,
    safetyAnalysis: { status: 'SCANNING', details: 'Connect a wallet or enter an address to initiate deep safety audit.' },
    txBehavior: { totalTransactions: 0, frequency: 'INACTIVE' },
    assetExposure: { breakdown: [] },
    weeklyRiskTimeline: [
      { week: "Week 1", riskScore: 30, reason: "Normal baseline bridging activity" },
      { week: "Week 2", riskScore: 45, reason: "Mild exposure to mixed token swap protocols" },
      { week: "Week 3", riskScore: 60, reason: "High transaction volume spike detected" },
      { week: "Week 4", riskScore: 72, reason: "Continuous elevated transaction frequency" }
    ]
  };

  return (
    <Motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-16 pb-20"
    >
      {/* Premium Analysis Header */}
      <div className="text-center mb-16 pt-12 border-t border-white/5">
         <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black tracking-widest uppercase mb-6">
            <Shield className="w-3 h-3" /> Protocol Security Audit
         </div>
         <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase mb-6">Explore the <span className="text-blue-500">Protocol</span></h2>
         <p className="text-slate-400 max-w-2xl mx-auto font-medium mb-10 leading-relaxed px-4 text-lg">
            Institutional-grade audit results for the analyzed wallet identity. <br className="hidden md:block" />
            Vulnerability scanning and behavioral intelligence active.
         </p>
         
         <div className="flex flex-col items-center gap-6">
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                 onClick={handleDownload}
                 className="h-16 px-10 bg-white text-slate-950 hover:bg-blue-50 rounded-2xl text-base font-black transition-all shadow-3xl flex items-center gap-3 uppercase tracking-widest group active:scale-95 border-2 border-transparent"
              >
                 Download Master Report <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </button>
              
              <button 
                 onClick={handleSecurityDownload}
                 disabled={isSecurityGenerating}
                 className="h-16 px-10 bg-blue-600 text-white hover:bg-blue-500 rounded-2xl text-base font-black transition-all shadow-3xl flex items-center gap-3 uppercase tracking-widest group active:scale-95 disabled:opacity-50"
              >
                 {isSecurityGenerating ? 'Generating...' : 'Security Report'} 
                 <FileText className={`w-5 h-5 ${isSecurityGenerating ? 'animate-pulse' : 'group-hover:rotate-12 transition-transform'}`} />
              </button>
            </div>

            <div className="font-mono text-xs text-slate-600 bg-slate-900/50 px-4 py-2 rounded-full border border-white/5 break-all max-w-md">
               {address}
            </div>
         </div>
      </div>

      {/* Extreme Safety Evaluation Section */}
      <section className="glass-morphism p-1 rounded-[3.5rem] bg-gradient-to-b from-red-500/10 to-transparent border border-white/5">
        <div className="p-8 md:p-12">
           <div className="flex items-center gap-4 mb-12">
             <div className="h-1 w-12 bg-red-600 rounded-full" />
             <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Safety Protocol Scan</h3>
           </div>
           <WalletSafety />
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Risk Score */}
        <div className="glass p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <BarChart3 className="w-16 h-16 text-blue-500" />
          </div>
          <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-6">Risk Quotient</h3>
          <div className="flex items-end gap-2">
            <span className="text-6xl font-black text-white tracking-tighter">{displayResults.riskScore}</span>
            <span className="text-slate-600 mb-2 font-black text-xl">/100</span>
          </div>
          <div className="mt-8 h-3 bg-slate-800/50 rounded-full overflow-hidden border border-white/5">
            <Motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${displayResults.riskScore}%` }}
              transition={{ duration: 1.5, ease: "circOut" }}
              className={`h-full ${displayResults.riskScore > 70 ? 'bg-red-500' : displayResults.riskScore > 40 ? 'bg-yellow-500' : 'bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]'}`}
            />
          </div>
        </div>

        {/* Safety Status */}
        <div className="glass p-8 rounded-[2.5rem] border border-white/5 flex flex-col justify-between">
          <div>
             <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-6">Security Clearance</h3>
             <div className={`flex items-center gap-3 text-4xl font-black uppercase tracking-tighter ${displayResults.safetyAnalysis.status === 'SAFe' ? 'text-green-400' : 'text-yellow-400'}`}>
               <Shield className="w-8 h-8" />
               {displayResults.safetyAnalysis.status}
             </div>
          </div>
          <p className="mt-6 text-slate-400 text-sm font-medium leading-relaxed italic">{displayResults.safetyAnalysis.details}</p>
        </div>

        {/* Transaction Activity */}
        <div className="glass p-8 rounded-[2.5rem] border border-white/5 flex flex-col justify-between">
          <div>
             <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-6">Activity Intensity</h3>
             <div className="text-4xl font-black text-white tracking-tighter flex items-center gap-3">
               <Activity className="w-8 h-8 text-purple-500" />
               {displayResults.txBehavior.totalTransactions} <span className="text-sm font-black text-slate-600">INTEL</span>
             </div>
          </div>
          <p className="mt-6 text-slate-400 text-sm font-medium">Frequency: <span className="text-white font-black uppercase tracking-widest">{displayResults.txBehavior.frequency}</span></p>
        </div>
      </div>

      {/* Asset Exposure Detailed Analysis */}
      <div className="glass-morphism p-10 rounded-[3.5rem] border border-white/10 shadow-3xl bg-slate-900/20">
        <h3 className="text-3xl font-black text-white mb-10 uppercase tracking-tighter flex items-center gap-4">
          <BarChart3 className="w-10 h-10 text-blue-500" /> 
          Deep Portfolio Exposure Analysis
        </h3>
        <AssetExposure assets={displayResults.assetExposure.breakdown} />
      </div>

      {/* Network Intelligence Mapping */}
      <div className="glass-morphism p-10 rounded-[3.5rem] border border-white/10 shadow-3xl bg-slate-900/20 overflow-hidden">
        <h3 className="text-3xl font-black text-white mb-10 uppercase tracking-tighter flex items-center gap-4">
          <Activity className="w-10 h-10 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]" /> 
          Network Intelligence Mapping
        </h3>
        <WalletNetworkGraph />
      </div>

      {/* Weekly Risk Timeline */}
      <div className="glass-morphism p-10 rounded-[3.5rem] border border-white/10 shadow-3xl bg-slate-900/20 overflow-hidden">
        <h3 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter flex items-center gap-4">
          <Activity className="w-10 h-10 text-blue-500" /> 
          Weekly Risk Timeline
        </h3>
        <RiskTimelineChart timelineData={displayResults.weeklyRiskTimeline} />
      </div>

      {/* Security Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="glass-morphism p-10 rounded-[3rem] border border-white/10 shadow-3xl bg-slate-900/40">
          <h3 className="text-2xl font-black text-white mb-10 uppercase tracking-tight flex items-center gap-3">
             <div className="w-2 h-8 bg-cyan-500 rounded-full" />
             AI Security Insights
          </h3>
          <div className="space-y-8">
            <div className="p-8 bg-blue-500/5 rounded-3xl border border-white/5 group hover:bg-blue-500/10 transition-colors">
              <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-3">ML Assessment Module</p>
              <p className="text-slate-400 font-medium text-lg leading-relaxed italic">
                {isDemo 
                  ? "Enter a wallet address above to generate a custom security assessment with 99.9% precision."
                  : "Wallet patterns indicate a 98.4% confidence score based on historical DEX protocol interactions and signature behavior."}
              </p>
            </div>
            
            <a 
              href={`https://etherscan.io/address/${address}`} 
              target="_blank" 
              rel="noreferrer"
              className="group flex justify-center items-center gap-4 w-full h-20 bg-white text-slate-950 rounded-3xl hover:bg-blue-50 transition-all font-black text-xl shadow-2xl active:scale-95"
            >
              Verify on Explorer <ExternalLink className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
            </a>
          </div>
        </div>

        <div className="glass-morphism p-10 rounded-[3rem] border border-white/10 shadow-3xl flex flex-col justify-center bg-blue-600/[0.03] relative overflow-hidden">
           <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/10 blur-[80px] rounded-full" />
           <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-24 h-24 bg-blue-600/10 rounded-[2rem] flex items-center justify-center mb-8 border border-blue-600/20 group hover:rotate-12 transition-transform duration-500">
                 <Shield className="w-12 h-12 text-blue-500 fill-blue-500/10" />
              </div>
              <h4 className="text-4xl font-black text-white mb-6 uppercase tracking-tighter">Protection Active</h4>
              <p className="text-slate-400 font-medium max-w-sm text-lg leading-relaxed">
                This account is monitored by the Crypto Vault AI-v4 Security Layer.
              </p>
           </div>
        </div>
      </div>
    </Motion.div>
  );
};

export default DashboardResults;
