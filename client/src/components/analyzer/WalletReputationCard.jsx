import React from 'react';
import { ShieldCheck, ShieldAlert, Activity, AlertTriangle } from 'lucide-react';
import { calculateWalletReputation } from '../../utils/reputationScorer';

const WalletReputationCard = ({ walletData }) => {
  if (!walletData) return null;

  const reputationData = calculateWalletReputation(walletData);
  const { reputationScore, trustLevel, factors } = reputationData;

  // Calculate colors based on score thresholds
  let circleColor = 'text-blue-500'; // Default
  let bgGradient = 'from-blue-600/20 to-blue-900/10';
  let badgeColor = 'bg-blue-600/20 text-blue-400 border-blue-500/30';
  let TrustIcon = ShieldCheck;

  if (reputationScore <= 300) {
    // Dangerous
    circleColor = 'text-red-500';
    bgGradient = 'from-red-600/20 to-red-900/10';
    badgeColor = 'bg-red-600/20 text-red-500 border-red-500/30';
    TrustIcon = ShieldAlert;
  } else if (reputationScore <= 600) {
    // Risky
    circleColor = 'text-orange-500';
    bgGradient = 'from-orange-600/20 to-orange-900/10';
    badgeColor = 'bg-orange-600/20 text-orange-400 border-orange-500/30';
    TrustIcon = AlertTriangle;
  } else if (reputationScore <= 800) {
    // Moderate
    circleColor = 'text-yellow-400';
    bgGradient = 'from-yellow-600/20 to-yellow-900/10';
    badgeColor = 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    TrustIcon = Activity;
  } else {
    // Highly Trusted
    circleColor = 'text-emerald-500';
    bgGradient = 'from-emerald-600/20 to-emerald-900/10';
    badgeColor = 'bg-emerald-600/20 text-emerald-400 border-emerald-500/30';
    TrustIcon = ShieldCheck;
  }

  // Calculate SVG Circle Dash Array
  const circleRadius = 60;
  const cylinderOffset = 2 * Math.PI * circleRadius;
  const strokeDashoffset = cylinderOffset - (reputationScore / 1000) * cylinderOffset;

  return (
    <div className="glass-morphism p-8 rounded-[2.5rem] border border-white/5 bg-slate-900/40 relative overflow-hidden group hover:border-white/10 transition-colors shadow-2xl">
      {/* Dynamic Background Glow */}
      <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${bgGradient} blur-[60px] pointer-events-none opacity-50 group-hover:opacity-70 transition-opacity`} />
      
      <div className="relative z-10 flex flex-col sm:flex-row gap-8 items-center sm:items-start justify-between">
        
        {/* Left Section: Information & Factors */}
        <div className="flex-1 space-y-5">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl bg-white/5 border border-white/10 shadow-inner ${circleColor.replace('text', 'text')}`}>
               <TrustIcon size={20} className={circleColor} />
            </div>
            <div>
              <h3 className="text-white font-black tracking-tight text-lg">Wallet Reputation Score</h3>
              <div className={`mt-1 text-xs font-bold uppercase tracking-widest border px-2 py-0.5 rounded-full inline-flex ${badgeColor}`}>
                {trustLevel}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-slate-400 text-sm font-medium">Key Analytical Factors:</p>
            <ul className="space-y-2">
              {factors.map((factor, idx) => (
                <li key={idx} className="flex items-center gap-2 text-[13px]">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    factor.sentiment === 'positive' ? 'bg-emerald-500' :
                    factor.sentiment === 'negative' ? 'bg-red-500' : 'bg-slate-500'
                  }`} />
                  <span className="text-slate-300 font-medium">{factor.label}:</span>
                  <span className={`font-bold ${
                    factor.sentiment === 'positive' ? 'text-emerald-400' :
                    factor.sentiment === 'negative' ? 'text-red-400' : 'text-slate-400'
                  }`}>{factor.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Section: Circular Indicator */}
        <div className="flex-shrink-0 flex flex-col items-center justify-center relative">
          <div className="relative w-36 h-36 flex items-center justify-center filter drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]">
            {/* Background Track */}
            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r={circleRadius}
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              {/* Animated Progress Ring */}
              <circle
                cx="72"
                cy="72"
                r={circleRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                className={`transition-all duration-1000 ease-out ${circleColor}`}
                strokeDasharray={cylinderOffset}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
            
            {/* Score Text */}
            <div className="absolute flex flex-col items-center justify-center text-center gap-1">
              <span className={`text-4xl font-black tracking-tighter leading-none ${circleColor}`}>
                {reputationScore}
              </span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">/ 1000</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default WalletReputationCard;
