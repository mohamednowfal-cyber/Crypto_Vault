import React from 'react';
import { 
  FileText, 
  Shield, 
  Download, 
  ExternalLink, 
  Search, 
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  History,
  Activity,
  X,
  Plus
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { generateRiskOnlyReport } from '../../utils/riskReportGenerator';

const Motion = motion;

const RiskReports = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [auditAddress, setAuditAddress] = React.useState('');
  const [auditNetwork, setAuditNetwork] = React.useState('Ethereum');
  
  const trendData = [
    { date: 'Jan 24', score: 5 },
    { date: 'Feb 05', score: 12 },
    { date: 'Feb 15', score: 8 },
    { date: 'Feb 20', score: 42 },
    { date: 'Mar 01', score: 15 },
    { date: 'Mar 08', score: 12 },
  ];

  const dummyReports = [
    {
      id: "RPT-2024-001",
      address: "0x742d...444",
      date: "Mar 08, 2024",
      score: 12,
      risk: "Low",
      status: "Verified",
      assets: "125.4 ETH"
    },
    {
      id: "RPT-2024-002",
      address: "0x3f5c...f1a",
      date: "Mar 05, 2024",
      score: 84,
      risk: "Critical",
      status: "Flagged",
      assets: "2.1k ETH"
    },
    {
      id: "RPT-2023-098",
      address: "0xde0b...860",
      date: "Feb 28, 2024",
      score: 42,
      risk: "Moderate",
      status: "Under Watch",
      assets: "15.2 ETH"
    },
    {
      id: "RPT-2023-095",
      address: "0x1111...111",
      date: "Feb 20, 2024",
      score: 5,
      risk: "Secure",
      status: "Institutional",
      assets: "450k USDC"
    },
    {
      id: "RPT-2023-090",
      address: "0xc02...a6b",
      date: "Feb 15, 2024",
      score: 28,
      risk: "Stable",
      status: "Verified",
      assets: "45.2 ETH"
    }
  ];

  const handleStartAudit = (e) => {
    e.preventDefault();
    if (!auditAddress) return;
    
    // Simulate report generation
    generateRiskOnlyReport({
      riskScore: Math.floor(Math.random() * 90),
      riskLevel: 'PENDING',
      details: `Forensic audit initiated for ${auditAddress} on ${auditNetwork}. Deep-scan logic AI-v4 active.`
    }, auditAddress);
    
    setIsModalOpen(false);
    setAuditAddress('');
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 relative">
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <Motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setIsModalOpen(false)}
               className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl" 
            />
            <Motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="relative w-full max-w-lg glass-morphism p-10 rounded-[3rem] border border-white/10 shadow-3xl bg-slate-900/60"
            >
               <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-black text-white tracking-tighter">Initiate Forensic Audit</h2>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/5 rounded-xl transition-all">
                    <X className="w-5 h-5 text-slate-500" />
                  </button>
               </div>
               
               <form onSubmit={handleStartAudit} className="space-y-6">
                 <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Wallet Identity</label>
                    <input 
                      type="text" 
                      value={auditAddress}
                      onChange={(e) => setAuditAddress(e.target.value)}
                      placeholder="0x... or ENS"
                      className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 text-white font-bold focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
                      required
                    />
                 </div>
                 
                  <div className="relative">
                     <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Protocol Network</label>
                     <div className="relative">
                        <select 
                          value={auditNetwork}
                          onChange={(e) => setAuditNetwork(e.target.value)}
                          className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 text-white font-bold focus:ring-2 focus:ring-blue-500/50 outline-none transition-all appearance-none cursor-pointer pr-12"
                        >
                           <option value="Ethereum" className="bg-slate-900 text-white">Ethereum Mainnet</option>
                           <option value="Arbitrum" className="bg-slate-900 text-white">Arbitrum One</option>
                           <option value="Polygon" className="bg-slate-900 text-white">Polygon POS</option>
                           <option value="Optimism" className="bg-slate-900 text-white">OP Mainnet</option>
                        </select>
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                           <ChevronRight size={16} className="rotate-90" />
                        </div>
                     </div>
                  </div>

                 <button 
                   type="submit"
                   className="w-full h-16 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-sm font-black uppercase tracking-widest shadow-2xl shadow-blue-600/20 active:scale-95 transition-all mt-4"
                 >
                    Generate Risk Analysis
                 </button>
               </form>
            </Motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-4">
             <History size={12} /> Vault Intelligence
          </div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter">Audit <span className="text-blue-500">Archives</span></h2>
          <p className="text-slate-500 font-medium max-w-lg mt-4 text-lg">
            Access secure, risk-only forensic reports from historical protocol audits.
          </p>
        </div>
        
        <div className="flex gap-4">
           <div className="glass p-4 rounded-2xl border border-white/5 flex flex-col items-center min-w-[120px]">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Audits</span>
              <span className="text-2xl font-black text-white">1,254</span>
           </div>
           <div className="glass p-4 rounded-2xl border border-white/5 flex flex-col items-center min-w-[120px]">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Critical Hits</span>
              <span className="text-2xl font-black text-red-500">12</span>
           </div>
        </div>
      </div>

      {/* Data Visualization Section */}
      <Motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-morphism p-10 rounded-[3.5rem] border border-white/10 mb-16 bg-slate-900/20"
      >
        <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
              <div className="w-2 h-8 bg-blue-600 rounded-full shadow-[0_0_10px_#3b82f6]" />
              Risk Intensity Trend
            </h3>
            <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest mt-2 ml-5">Historical Security Mapping</p>
          </div>
          <button className="px-4 py-2 glass hover:bg-white/5 rounded-xl border border-white/5 text-[10px] font-black text-slate-400 uppercase tracking-widest transition-all">
             Export Analytics
          </button>
        </div>

        <div className="h-[250px] w-full">
           <ResponsiveContainer width="100%" height="100%">
             <AreaChart data={trendData}>
               <defs>
                 <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                   <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                 </linearGradient>
               </defs>
               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
               <XAxis 
                 dataKey="date" 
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
                 contentStyle={{ 
                   backgroundColor: '#020617', 
                   borderRadius: '1rem', 
                   border: '1px solid rgba(255, 255, 255, 0.1)',
                   fontSize: '12px',
                   fontWeight: 900
                 }}
               />
               <Area 
                 type="monotone" 
                 dataKey="score" 
                 stroke="#ef4444" 
                 strokeWidth={3} 
                 fillOpacity={1} 
                 fill="url(#riskGradient)" 
                 animationDuration={2000}
               />
             </AreaChart>
           </ResponsiveContainer>
        </div>
      </Motion.div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {dummyReports.map((report, i) => (
          <Motion.div
            key={report.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-morphism rounded-[2.5rem] border border-white/10 p-8 group hover:bg-slate-900/40 hover:border-blue-500/30 transition-all duration-500 cursor-pointer relative overflow-hidden"
          >
            {/* Background Accent */}
            <div className={`absolute top-0 right-0 w-32 h-32 blur-[80px] opacity-10 transition-opacity group-hover:opacity-20 ${
              report.risk === 'Critical' ? 'bg-red-500' : 
              report.risk === 'Moderate' ? 'bg-yellow-500' : 'bg-blue-500'
            }`} />

            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className={`p-4 rounded-2xl border ${
                report.risk === 'Critical' ? 'bg-red-500/10 border-red-500/20 text-red-500' : 
                report.risk === 'Moderate' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-500' : 
                'bg-blue-500/10 border-blue-500/20 text-blue-500'
              }`}>
                <FileText size={24} />
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest block">{report.date}</span>
                <span className="text-white font-black text-xs uppercase tracking-tighter block mt-1">{report.id}</span>
              </div>
            </div>

            <div className="mb-8 relative z-10">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Subject Address</p>
              <h4 className="text-xl font-black text-white tracking-tighter flex items-center gap-2">
                {report.address}
                <ExternalLink size={14} className="text-slate-600 group-hover:text-blue-500 transition-colors" />
              </h4>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
               <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                 <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Risk Quotient</p>
                 <p className={`text-xl font-black ${
                   report.score > 70 ? 'text-red-500' : report.score > 30 ? 'text-yellow-500' : 'text-emerald-500'
                 }`}>{report.score}/100</p>
               </div>
               <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                 <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Exposure</p>
                 <p className="text-xl font-black text-white">{report.assets}</p>
               </div>
            </div>

            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2">
                 <Shield size={14} className={report.risk === 'Critical' ? 'text-red-500' : 'text-blue-500'} />
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{report.status}</span>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  generateRiskOnlyReport({ riskScore: report.score }, report.address);
                }}
                className="h-10 px-4 flex items-center gap-2 bg-white text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-50 transition-colors shadow-lg active:scale-95"
              >
                 Download <Download size={12} />
              </button>
            </div>
          </Motion.div>
        ))}

        {/* Create New Report Card */}
        <Motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => setIsModalOpen(true)}
          className="border-2 border-dashed border-white/10 rounded-[2.5rem] flex flex-col items-center justify-center p-8 group hover:border-blue-500/50 hover:bg-blue-500/[0.02] transition-all cursor-pointer min-h-[400px]"
        >
           <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform bg-gradient-to-br from-blue-600/20 to-transparent border border-white/10">
              <Plus className="text-slate-500 group-hover:text-blue-500" />
           </div>
           <h4 className="text-white font-black uppercase tracking-tighter text-xl mb-2">Initiate Audit</h4>
           <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest text-center">Generate fresh risk-only intelligence</p>
        </Motion.div>
      </div>

      {/* Security Disclaimer */}
      <div className="mt-20 glass p-8 rounded-[2.5rem] border border-yellow-500/10 bg-yellow-500/[0.02] flex items-center gap-6">
        <div className="p-4 bg-yellow-500/10 rounded-2xl border border-yellow-500/20">
           <AlertTriangle className="text-yellow-500" size={24} />
        </div>
        <div>
           <h4 className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-1">Cryptographic Integrity Notice</h4>
           <p className="text-slate-500 text-xs font-medium leading-relaxed">
             All reports stored in this vault are cryptographically hashed and verified against the AI-v4 core. Risk reports focus exclusively on security identifiers and exposure vectors.
           </p>
        </div>
      </div>
    </div>
  );
};

export default RiskReports;
