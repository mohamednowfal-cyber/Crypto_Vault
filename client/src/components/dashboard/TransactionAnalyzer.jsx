import React from 'react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { Activity, ArrowUpRight, ArrowDownLeft, Clock, Zap } from 'lucide-react';

const TransactionAnalyzer = ({ transactions = [] }) => {
  // Mock data if none provided
  const activityData = transactions.length > 0 ? transactions : [
    { day: '03-01', volume: 12.5, count: 45, value: 45000 },
    { day: '03-02', volume: 8.2, count: 32, value: 28000 },
    { day: '03-03', volume: 15.7, count: 58, value: 62000 },
    { day: '03-04', volume: 22.4, count: 85, value: 125000 },
    { day: '03-05', volume: 18.9, count: 72, value: 92000 },
    { day: '03-06', volume: 35.4, count: 118, value: 245000 },
    { day: '03-07', volume: 42.2, count: 142, value: 310000 },
    { day: '03-08', volume: 28.5, count: 95, value: 185000 },
    { day: '03-09', volume: 14.2, count: 52, value: 55000 },
    { day: '03-10', volume: 19.8, count: 68, value: 78000 },
  ];

  const stats = {
    totalTxs: 854,
    avgValue: "$12,450.00",
    largestTx: "$240.5K",
    frequency: "Extreme (85.4 / Day)"
  };

  return (
    <div className="space-y-8">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Transactions", value: stats.totalTxs, icon: <Activity className="text-blue-500" />, sub: "+12% vs last month" },
          { label: "Avg Transaction Value", value: stats.avgValue, icon: <Zap className="text-cyan-500" />, sub: "Institutional scale" },
          { label: "Largest Transaction", value: stats.largestTx, icon: <ArrowUpRight className="text-indigo-500" />, sub: "Executed on Uniswap v3" },
          { label: "Transaction Frequency", value: stats.frequency, icon: <Clock className="text-purple-500" />, sub: "Behavior peak at 2PM UTC" }
        ].map((item, i) => (
          <div key={i} className="glass-morphism p-6 rounded-3xl border border-white/10 relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
               <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-blue-600 transition-all duration-500">
                  {React.cloneElement(item.icon, { size: 24, className: "group-hover:text-white transition-colors" })}
               </div>
            </div>
            <div className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">{item.label}</div>
            <div className="text-3xl font-black text-white mb-2">{item.value}</div>
            <div className="text-slate-500 text-[10px] font-bold uppercase tracking-tight">{item.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Transaction Volume Chart */}
        <div className="glass-morphism p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden">
           <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                 <div className="w-2 h-6 bg-blue-600 rounded-full" />
                 Volume Analytics (ETH)
              </h3>
              <div className="px-4 py-1.5 bg-blue-600/10 text-blue-500 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-600/20">
                 7-Day Trend
              </div>
           </div>
           
           <div className="h-[300px] w-full">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={activityData}>
                 <defs>
                   <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                 <XAxis 
                   dataKey="day" 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }}
                 />
                 <YAxis 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }}
                 />
                 <Tooltip 
                   contentStyle={{ 
                     backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                     borderRadius: '1.5rem', 
                     border: '1px solid rgba(255, 255, 255, 0.1)',
                     color: '#fff'
                   }}
                 />
                 <Area 
                    type="monotone" 
                    dataKey="volume" 
                    stroke="#3b82f6" 
                    strokeWidth={4} 
                    fillOpacity={1} 
                    fill="url(#colorVolume)" 
                 />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Activity Frequency Chart */}
        <div className="glass-morphism p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden">
           <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                 <div className="w-2 h-6 bg-indigo-600 rounded-full" />
                 Activity Density
              </h3>
           </div>
           
           <div className="h-[300px] w-full">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={activityData}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                 <XAxis 
                   dataKey="day" 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }}
                 />
                 <YAxis 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }}
                 />
                 <Tooltip 
                   cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                   contentStyle={{ 
                     backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                     borderRadius: '1.5rem', 
                     border: '1px solid rgba(255, 255, 255, 0.1)'
                   }}
                 />
                 <Bar dataKey="count" radius={[10, 10, 0, 0]}>
                   {activityData.map((entry, index) => (
                     <Cell 
                        key={`cell-${index}`} 
                        fill={index === 3 ? '#6366f1' : 'rgba(99, 102, 241, 0.2)'} 
                        className="transition-all duration-500 hover:fill-indigo-500"
                     />
                   ))}
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionAnalyzer;
