import React, { useMemo } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell
} from 'recharts';
import { 
  Activity, 
  Zap, 
  TrendingUp, 
  Clock, 
  BarChart3,
  AlertTriangle,
  Flame,
  FileText
} from 'lucide-react';
import { generateTransactionPDF } from '../../utils/transactionReportGenerator';

const TransactionHistoryAnalyzer = () => {
  const [isDownloading, setIsDownloading] = React.useState(false);

  // Enhanced Dummy Data
  const data = useMemo(() => [
    { time: '00:00', volume: 4.5, count: 12, value: 12000, spike: false },
    { time: '04:00', volume: 6.2, count: 18, value: 18500, spike: false },
    { time: '08:00', volume: 35.7, count: 95, value: 142000, spike: true }, // Spike detected
    { time: '12:00', volume: 22.1, count: 64, value: 85000, spike: false },
    { time: '16:00', volume: 58.4, count: 142, value: 310000, spike: true }, // Spike detected
    { time: '20:00', volume: 15.2, count: 48, value: 52000, spike: false },
    { time: '23:59', volume: 8.9, count: 22, value: 24000, spike: false },
  ], []);

  const timelineData = useMemo(() => [
    { hour: 0, amount: 2.1, type: 'transfer' },
    { hour: 2, amount: 5.4, type: 'swap' },
    { hour: 4, amount: 1.2, type: 'approve' },
    { hour: 6, amount: 8.9, type: 'transfer' },
    { hour: 8, amount: 24.5, type: 'swap' }, // High value
    { hour: 10, amount: 3.2, type: 'transfer' },
    { hour: 12, amount: 15.6, type: 'swap' },
    { hour: 14, amount: 42.1, type: 'mint' }, // High value spike
    { hour: 16, amount: 5.7, type: 'transfer' },
    { hour: 18, amount: 2.1, type: 'swap' },
    { hour: 20, amount: 1.5, type: 'approve' },
    { hour: 22, amount: 0.8, type: 'transfer' },
  ], []);

  const stats = {
    totalTxs: 1254,
    avgValue: "$8,420.50",
    largestTx: "$142.2K",
    frequency: "8.4 Txs / Hour",
    spikes: 3
  };

  const handleDownload = () => {
    setIsDownloading(true);
    // Trigger Forensic PDF Generation
    generateTransactionPDF(stats, timelineData, "0x742d...444 Forensic Subject");
    setTimeout(() => setIsDownloading(false), 1500);
  };

  return (
    <div className="space-y-10">
      {/* Header UI */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-4">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Forensic <span className="text-blue-500">Analytics</span></h2>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Institutional Transaction History Module</p>
        </div>
        <div className="flex items-center gap-4">
           <button 
             onClick={handleDownload}
             disabled={isDownloading}
             className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-3 shadow-xl shadow-blue-600/20 active:scale-95 disabled:opacity-50"
           >
              {isDownloading ? 'Generating PDF...' : 'Download Audit Report'} <FileText size={14} className={isDownloading ? 'animate-pulse' : ''} />
           </button>
        </div>
      </div>
      {/* High-Level Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Aggregate Volume", value: stats.totalTxs, icon: <BarChart3 className="text-blue-500" />, sub: "Transactions Logged" },
          { label: "Mean Capital Flow", value: stats.avgValue, icon: <Activity className="text-emerald-500" />, sub: "Average per transaction" },
          { label: "Peak Liquidity Event", value: stats.largestTx, icon: <TrendingUp className="text-amber-500" />, sub: "Single largest transfer" },
          { label: "Anomalous Spikes", value: stats.spikes, icon: <Flame className="text-red-500" />, sub: "Rapid transaction bursts" }
        ].map((item, i) => (
          <div key={i} className="glass-morphism p-8 rounded-[2.5rem] border border-white/10 group hover:bg-slate-900/40 transition-all duration-500">
            <div className="flex justify-between items-start mb-6">
               <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group-hover:bg-white/10 transition-colors">
                  {React.cloneElement(item.icon, { size: 28 })}
               </div>
               <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-3 py-1 bg-white/5 rounded-full border border-white/5">Module V4</div>
            </div>
            <div className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">{item.label}</div>
            <div className="text-3xl font-black text-white mb-2 tracking-tighter">{item.value}</div>
            <div className="text-slate-600 text-[10px] font-bold uppercase">{item.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Transaction Volume Trend */}
        <div className="lg:col-span-3 glass-morphism p-10 rounded-[3.5rem] border border-white/10 bg-slate-900/20">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                <div className="w-2 h-8 bg-blue-600 rounded-full" />
                Capital Velocity Flow
              </h3>
              <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest mt-2 ml-5">Institutional Liquidity Mapping</p>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-red-500/10 text-red-500 border border-red-500/20 rounded-lg text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
                <AlertTriangle size={10} /> Spike Detected
              </span>
            </div>
          </div>

          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="velocityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis 
                  dataKey="time" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#475569', fontSize: 10, fontWeight: 800 }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#475569', fontSize: 10, fontWeight: 800 }}
                />
                <Tooltip 
                  cursor={{ stroke: '#3b82f6', strokeWidth: 2 }}
                  contentStyle={{ 
                    backgroundColor: 'rgba(2, 6, 23, 0.95)', 
                    borderRadius: '1.5rem', 
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="volume" 
                  stroke="#3b82f6" 
                  strokeWidth={5} 
                  fillOpacity={1} 
                  fill="url(#velocityGradient)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity Timeline Graph */}
        <div className="lg:col-span-2 glass-morphism p-10 rounded-[3.5rem] border border-white/10 bg-slate-900/20">
          <div className="mb-10 text-center">
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Event Intensity</h3>
            <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest mt-1">Clock-based interaction density</p>
          </div>

          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis 
                  type="number" 
                  dataKey="hour" 
                  name="Hour" 
                  unit="h" 
                  domain={[0, 24]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#475569', fontSize: 10, fontWeight: 800 }}
                />
                <YAxis 
                   type="number" 
                   dataKey="amount" 
                   name="Value" 
                   unit=" ETH" 
                   axisLine={false}
                   tickLine={false}
                   tick={{ fill: '#475569', fontSize: 10, fontWeight: 800 }}
                />
                <ZAxis type="number" range={[100, 1000]} />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={{ 
                    backgroundColor: 'rgba(2, 6, 23, 0.95)', 
                    borderRadius: '1.5rem', 
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                  }}
                />
                <Scatter name="Transactions" data={timelineData}>
                  {timelineData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.amount > 20 ? '#ef4444' : entry.type === 'swap' ? '#6366f1' : '#3b82f6'} 
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth={1}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-8 flex justify-center gap-6">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Normal</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-500" />
                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Complex</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">High Value</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionHistoryAnalyzer;
