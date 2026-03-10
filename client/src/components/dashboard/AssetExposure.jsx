import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip, 
  Legend 
} from 'recharts';
import { Shield, AlertTriangle, CheckCircle2, TrendingUp } from 'lucide-react';

const AssetExposure = ({ assets = [] }) => {
  // Mock data if none provided
  const data = assets.length > 0 ? assets : [
    { name: 'ETH', value: 45, usd: 12400, risk: 'Low', color: '#3b82f6' },
    { name: 'USDT', value: 30, usd: 8200, risk: 'Low', color: '#10b981' },
    { name: 'LINK', value: 15, usd: 4100, risk: 'Medium', color: '#6366f1' },
    { name: 'PEPE', value: 10, usd: 2700, risk: 'High', color: '#ef4444' },
  ];

  const COLORS = data.map(d => d.color);

  const getRiskColor = (risk) => {
    switch (risk.toLowerCase()) {
      case 'high': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'medium': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      default: return 'text-green-500 bg-green-500/10 border-green-500/20';
    }
  };

  // Calculate Exposure Score (Simple weighted average mock)
  const exposureScore = 78;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart Card */}
        <div className="glass-morphism p-8 rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden relative group">
           <div className="absolute top-0 right-0 p-6 opacity-5">
             <TrendingUp className="w-24 h-24" />
           </div>
           <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-tight flex items-center gap-3">
             <div className="w-2 h-6 bg-blue-600 rounded-full" />
             Asset Distribution
           </h3>
           <div className="h-[300px] w-full mt-4">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={data}
                   cx="50%"
                   cy="50%"
                   innerRadius={80}
                   outerRadius={100}
                   paddingAngle={8}
                   dataKey="value"
                   stroke="none"
                 >
                   {data.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.color} />
                   ))}
                 </Pie>
                 <Tooltip 
                   contentStyle={{ 
                     backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                     borderRadius: '1rem', 
                     border: '1px solid rgba(255, 255, 255, 0.1)',
                     color: '#fff'
                   }}
                   itemStyle={{ color: '#fff' }}
                 />
                 <Legend verticalAlign="bottom" height={36}/>
               </PieChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Score & Insights */}
        <div className="glass-morphism p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden">
          <h3 className="text-2xl font-black text-white mb-8 uppercase tracking-tight flex items-center gap-3">
             <div className="w-2 h-6 bg-indigo-600 rounded-full" />
             Exposure Score
          </h3>
          <div className="flex flex-col items-center justify-center p-6">
             <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    className="text-slate-800"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray={552.92}
                    strokeDashoffset={552.92 * (1 - exposureScore / 100)}
                    strokeLinecap="round"
                    className="text-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-6xl font-black text-white">{exposureScore}</span>
                  <span className="text-slate-500 font-bold uppercase text-xs tracking-widest">Safe Area</span>
                </div>
             </div>
             
             <div className="mt-10 grid grid-cols-2 gap-4 w-full">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                   <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Total Valuation</div>
                   <div className="text-2xl font-black text-white">$27,400</div>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                   <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Liquid Ratio</div>
                   <div className="text-2xl font-black text-blue-400">92.4%</div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Asset Table */}
      <div className="glass-morphism overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 border-b border-white/10">
              <th className="px-8 py-6 text-slate-400 text-xs font-black uppercase tracking-[0.2em]">Asset</th>
              <th className="px-8 py-6 text-slate-400 text-xs font-black uppercase tracking-[0.2em]">Distribution</th>
              <th className="px-8 py-6 text-slate-400 text-xs font-black uppercase tracking-[0.2em]">USD Value</th>
              <th className="px-8 py-6 text-slate-400 text-xs font-black uppercase tracking-[0.2em]">Risk Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {data.map((item, i) => (
              <tr key={i} className="hover:bg-white/5 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-white border border-white/10" style={{ backgroundColor: `${item.color}20`, borderColor: `${item.color}40` }}>
                      {item.name[0]}
                    </div>
                    <span className="text-xl font-black text-white">{item.name}</span>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                       <div 
                        className="h-full rounded-full transition-all duration-1000" 
                        style={{ width: `${item.value}%`, backgroundColor: item.color }} 
                       />
                    </div>
                    <span className="text-slate-400 font-bold">{item.value}%</span>
                  </div>
                </td>
                <td className="px-8 py-6 font-mono text-lg font-bold text-white">
                  ${item.usd.toLocaleString()}
                </td>
                <td className="px-8 py-6">
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${getRiskColor(item.risk)}`}>
                    {item.risk}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssetExposure;
