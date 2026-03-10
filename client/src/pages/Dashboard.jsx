import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Activity, 
  BarChart3, 
  AlertCircle, 
  Wallet, 
  ArrowUpRight, 
  Clock,
  LayoutDashboard,
  Download
} from 'lucide-react';
import DashboardResults from '../components/dashboard/DashboardResults';

const Motion = motion;

const Dashboard = ({ results, address }) => {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(false);
  const [isSyncing, setIsSyncing] = React.useState(false);

  const handleToggleNotifications = () => {
    if (!notificationsEnabled) {
      setIsSyncing(true);
      // Simulate secure notification handshake
      setTimeout(() => {
        setNotificationsEnabled(true);
        setIsSyncing(false);
      }, 1500);
    } else {
      setNotificationsEnabled(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-12 gap-6">
          <div className="flex items-center gap-4">
             <div className="p-4 bg-blue-600/10 rounded-2xl border border-blue-600/20">
                <LayoutDashboard className="w-8 h-8 text-blue-500" />
             </div>
             <div>
                <h1 className="text-4xl font-black text-white uppercase tracking-tighter">Command <span className="text-blue-500">Center</span></h1>
                <p className="text-slate-500 font-medium uppercase tracking-widest text-[10px] mt-1">Real-time wallet intelligence hub</p>
             </div>
          </div>

          <div className="flex items-center gap-3 glass p-1.5 rounded-full border border-white/10 shadow-2xl bg-white/[0.02] backdrop-blur-3xl">
             <div className="px-6 py-2.5 bg-white/5 rounded-full border border-white/5 text-slate-500 text-[9px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
                <Clock size={12} className="text-slate-600" />
                Last Sync: <span className="text-slate-300">Just Now</span>
             </div>
             <div className="px-6 py-2.5 bg-emerald-500/[0.08] rounded-full border border-emerald-500/20 text-emerald-400 text-[9px] font-black uppercase tracking-[0.2em] flex items-center gap-3 group transition-all hover:bg-emerald-500/10 hover:border-emerald-500/40">
                <div className="relative flex items-center justify-center">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.8)] animate-pulse" />
                  <div className="absolute w-4 h-4 bg-emerald-500/20 rounded-full animate-ping" />
                </div>
                Live Protocol Node
             </div>
          </div>
        </div>

        {/* Wallet Overview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
           {[
             { label: "Network Identity", value: "Ethereum Mainnet", icon: <Shield className="text-blue-500" />, sub: "Protected by AI-v4" },
             { label: "Analysis Status", value: results ? "Complete" : "Pending", icon: <Activity className="text-cyan-500" />, sub: "98% Scan Coverage" },
             { label: "Active Protocols", value: "12 Contracts", icon: <ArrowUpRight className="text-indigo-500" />, sub: "Mainly DEX/Liquidity" },
             { label: "Monitoring Mode", value: "Real-time", icon: <Clock className="text-purple-500" />, sub: "Atomic Block Sync" }
           ].map((item, i) => (
             <Motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="glass-morphism p-6 rounded-3xl border border-white/10 bg-slate-900/40 group hover:bg-slate-900/60 transition-all"
             >
               <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:bg-blue-600 transition-colors">
                     {React.cloneElement(item.icon, { size: 20, className: "group-hover:text-white" })}
                  </div>
               </div>
               <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">{item.label}</div>
               <div className="text-xl font-black text-white mb-1 tracking-tight">{item.value}</div>
               <div className="text-slate-600 text-[10px] font-bold uppercase">{item.sub}</div>
             </Motion.div>
           ))}
        </div>

        {/* Risk Alerts & Monitoring Center */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
           <div className="lg:col-span-2 glass-morphism p-8 rounded-[3rem] border border-red-500/10 bg-red-500/[0.02]">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                    <AlertCircle className="text-red-500" /> Critical Risk Alerts
                 </h3>
                 <span className="px-4 py-1.5 bg-red-500/10 text-red-500 rounded-full text-[10px] font-black uppercase tracking-widest border border-red-500/20">
                    Action Required
                 </span>
              </div>
              <div className="space-y-4">
                 {[
                   { title: "Unauthorized Contract Interaction", desc: "A call to an unverified proxy was detected from this wallet.", time: "2h ago" },
                   { title: "High Slippage Detected", desc: "Recent swaps on DEX protocols show excessive slippage loss.", time: "5h ago" }
                 ].map((alert, i) => (
                   <div key={i} className="p-4 bg-red-500/5 border border-red-500/10 rounded-2xl flex justify-between items-center group hover:bg-red-500/10 transition-all cursor-pointer">
                      <div>
                         <div className="text-white font-black uppercase tracking-tight text-sm mb-1">{alert.title}</div>
                         <div className="text-slate-400 text-xs font-medium">{alert.desc}</div>
                      </div>
                      <div className="text-slate-600 text-[10px] font-black uppercase">{alert.time}</div>
                   </div>
                 ))}
              </div>
           </div>
           
           <div className="glass-morphism p-8 rounded-[3rem] border border-blue-500/10 bg-blue-500/[0.02] flex flex-col justify-center text-center relative overflow-hidden">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 border transition-all duration-500 ${notificationsEnabled ? 'bg-blue-600 border-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.4)]' : 'bg-blue-600/10 border-blue-600/10'}`}>
                 <Shield className={`w-8 h-8 transition-colors duration-500 ${notificationsEnabled ? 'text-white' : 'text-blue-500'}`} />
              </div>
              <h4 className="text-xl font-black text-white uppercase tracking-tight mb-2">Network Guardian</h4>
              <p className="text-slate-400 text-xs font-medium mb-6">Real-time monitoring is active. All suspicious patterns are being intercepted by AI-v4.</p>
              <button 
                onClick={handleToggleNotifications}
                disabled={isSyncing}
                className={`py-3 px-6 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2 mx-auto ${
                  isSyncing ? 'bg-slate-800 text-slate-500 cursor-wait' :
                  notificationsEnabled ? 'bg-green-500 text-white shadow-green-500/20' : 'bg-blue-600 text-white shadow-blue-600/20 hover:bg-blue-500'
                }`}
              >
                 {isSyncing ? (
                   <>
                     <div className="w-3 h-3 border-2 border-slate-500 border-t-transparent rounded-full animate-spin" />
                     Syncing...
                   </>
                 ) : notificationsEnabled ? (
                   'Alerts Active'
                 ) : (
                   'Enable Push Alerts'
                 )}
              </button>
           </div>
        </div>

        {/* Main Content Area */}
        <DashboardResults results={results} address={address} />

        {/* Risk Alerts Overlay / Sidebar if needed, but integration is within DashboardResults */}
      </div>
    </div>
  );
};

export default Dashboard;
