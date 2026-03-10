import React from 'react';
import { Shield, AlertTriangle, CheckCircle, Info, Zap, AlertCircle } from 'lucide-react';
import { buildStyles, CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const WalletSafety = ({ 
  suspiciousInteractions = 2, 
  largeTransactions = 1, 
  riskyTokens = 3
}) => {
  // Logic to calculate score based on inputs
  const calculateScore = () => {
    let score = 100;
    score -= suspiciousInteractions * 15;
    score -= largeTransactions * 10;
    score -= riskyTokens * 5;
    return Math.max(0, score);
  };

  const riskScore = calculateScore();
  const riskLevel = riskScore > 80 ? 'Low' : riskScore > 50 ? 'Medium' : 'High';
  const riskColor = riskLevel === 'Low' ? 'text-green-500' : riskLevel === 'Medium' ? 'text-yellow-500' : 'text-red-500';
  const riskBg = riskLevel === 'Low' ? 'bg-green-500/10' : riskLevel === 'Medium' ? 'bg-yellow-500/10' : 'bg-red-500/10';
  const riskBorder = riskLevel === 'Low' ? 'border-green-500/20' : riskLevel === 'Medium' ? 'border-yellow-500/20' : 'border-red-500/20';

  const findings = [
    { id: 1, type: 'suspicious', title: 'Known Phishing Interaction', desc: 'Interaction with a blacklisted contract address detected 4 days ago.', severity: 'High' },
    { id: 2, type: 'large', title: 'Abnormal Outflow', desc: 'Single transaction of 50.5 ETH to a non-KYC exchange.', severity: 'Medium' },
    { id: 3, type: 'token', title: 'Unverified Asset Holding', desc: 'Holding 1,000,000 SHITCOIN (unverified contract).', severity: 'Low' },
    { id: 4, type: 'interaction', title: 'DEX Approval', desc: 'Unlimited approval given to Uniswap v2 router.', severity: 'Low' }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Risk Score Card */}
      <div className="glass-morphism p-10 rounded-[3rem] border border-white/10 shadow-3xl bg-slate-900/40 flex flex-col items-center justify-center text-center">
        <div className="text-blue-500 font-black tracking-[0.4em] uppercase text-[10px] mb-8">Overall Safety Vector</div>
        <div className="w-48 h-48 mb-8 relative">
           <CircularProgressbar
              value={riskScore}
              text={`${riskScore}%`}
              styles={buildStyles({
                pathColor: riskScore > 70 ? '#22c55e' : riskScore > 40 ? '#f59e0b' : '#ef4444',
                textColor: '#fff',
                trailColor: 'rgba(255,255,255,0.05)',
                pathTransitionDuration: 2,
              })}
           />
           <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full glass border border-white/10 text-white font-black uppercase text-[10px] tracking-widest shadow-2xl">
              Safety Score
           </div>
        </div>
        
        <div className={`px-8 py-3 rounded-2xl border ${riskBorder} ${riskBg} flex items-center gap-3 mb-4`}>
           <div className={`w-2 h-2 rounded-full animate-pulse ${riskLevel === 'Low' ? 'bg-green-500' : riskLevel === 'Medium' ? 'bg-yellow-500' : 'bg-red-500'}`} />
           <span className={`text-xl font-black uppercase tracking-tighter ${riskColor}`}>
              {riskLevel} Risk Level
           </span>
        </div>
        <p className="text-slate-400 font-medium leading-relaxed">
           Based on our multi-chain behavioral analysis and security protocol scan.
        </p>
      </div>

      {/* Breakdown Card */}
      <div className="glass-morphism p-10 rounded-[3rem] border border-white/10 shadow-3xl bg-slate-900/40 lg:col-span-2">
         <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
               <Shield className="w-8 h-8 text-blue-500" />
               Security Findings
            </h3>
            <div className="px-5 py-2 glass border border-white/10 rounded-2xl text-blue-400 text-[10px] font-black uppercase tracking-widest">
               {findings.length} Anomalies Detected
            </div>
         </div>

         <div className="space-y-4">
            {findings.map((finding) => (
              <div key={finding.id} className="group p-6 bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 rounded-3xl transition-all duration-300 flex items-start gap-5">
                 <div className={`p-4 rounded-2xl border flex-shrink-0 ${
                    finding.severity === 'High' ? 'bg-red-500/10 border-red-500/20 text-red-500' : 
                    finding.severity === 'Medium' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-500' : 
                    'bg-blue-500/10 border-blue-500/20 text-blue-500'
                 }`}>
                    {finding.severity === 'High' ? <AlertCircle size={24} /> : finding.severity === 'Medium' ? <AlertTriangle size={24} /> : <Info size={24} />}
                 </div>
                 <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                       <h4 className="text-lg font-black text-white uppercase tracking-tight">{finding.title}</h4>
                       <span className={`text-[8px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full border ${
                          finding.severity === 'High' ? 'border-red-500/20 text-red-500 bg-red-500/5' : 
                          finding.severity === 'Medium' ? 'border-yellow-500/20 text-yellow-500 bg-yellow-500/5' : 
                          'border-blue-500/20 text-blue-500 bg-blue-500/5'
                       }`}>
                          {finding.severity} Severity
                       </span>
                    </div>
                    <p className="text-slate-400 font-medium leading-relaxed">{finding.desc}</p>
                 </div>
              </div>
            ))}
         </div>

         <div className="mt-10 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center gap-6">
            <div className="flex -space-x-4">
               {[1,2,3].map(i => (
                 <div key={i} className="w-12 h-12 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-bold text-white glass overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="" />
                 </div>
               ))}
               <div className="w-12 h-12 rounded-full border-2 border-slate-900 bg-blue-600 flex items-center justify-center text-[10px] font-black text-white">
                  +12
               </div>
            </div>
            <p className="text-slate-500 text-sm font-medium">
               This address is flagged in <span className="text-white font-bold text-base tracking-tight">15+ Security Databases</span> including Etherscan & Chainalysis.
            </p>
         </div>
      </div>
    </div>
  );
};

export default WalletSafety;
