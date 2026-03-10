import React, { useCallback, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, Activity, Maximize2, Minimize2, Info } from 'lucide-react';

const Motion = motion;

const WalletNetworkGraph = () => {
  const [selectedNode, setSelectedNode] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Mock Graph Data
  const graphData = {
    nodes: [
      { id: 'Target Wallet', group: 'target', risk: 'Low', val: 20, address: '0x71C...493', balance: '124.5 ETH' },
      { id: 'Binance Hot Wallet', group: 'exchange', risk: 'Low', val: 15, address: '0x3f5...f1a', balance: '45,000 ETH' },
      { id: 'Uniswap V3 Pool', group: 'dex', risk: 'Low', val: 12, address: '0x8ad...81c', balance: '12M USDC' },
      { id: 'Suspicious Mixer 1', group: 'high-risk', risk: 'High', val: 10, address: '0xf8c...e21', balance: '1.2 ETH' },
      { id: 'Sanctioned Entity A', group: 'high-risk', risk: 'High', val: 14, address: '0x483...d3c', balance: '0.0 ETH' },
      { id: 'Unknown Whale', group: 'whale', risk: 'Medium', val: 18, address: '0xde0...860', balance: '8,420 ETH' },
      { id: 'DEX Aggregator', group: 'dex', risk: 'Low', val: 8, address: '0x111...111', balance: '5.4 ETH' },
      { id: 'Lending Protocol', group: 'defi', risk: 'Low', val: 10, address: '0x7d2...f3e', balance: '150k LINK' },
    ],
    links: [
      { source: 'Target Wallet', target: 'Binance Hot Wallet', value: 5, label: 'Outbound Transfer' },
      { source: 'Target Wallet', target: 'Uniswap V3 Pool', value: 3, label: 'Swap' },
      { source: 'Suspicious Mixer 1', target: 'Target Wallet', value: 8, label: 'Inbound Mix' },
      { source: 'Unknown Whale', target: 'Sanctioned Entity A', value: 2, label: 'Indirect Connection' },
      { source: 'Target Wallet', target: 'Unknown Whale', value: 4, label: 'OTC Trade' },
      { source: 'Uniswap V3 Pool', target: 'DEX Aggregator', value: 2, label: 'Routing' },
      { source: 'Target Wallet', target: 'Lending Protocol', value: 6, label: 'Deposit' },
    ]
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'High': return '#ef4444'; // Red
      case 'Medium': return '#f59e0b'; // Yellow
      case 'Low': return '#22c55e'; // Green
      default: return '#3b82f6'; // Blue
    }
  };

  const handleNodeClick = useCallback((node) => {
    setSelectedNode(node);
  }, []);

  return (
    <div className={`relative ${isFullscreen ? 'fixed inset-0 z-[100] bg-slate-950 p-10' : 'h-[600px] w-full'}`}>
      <div className="absolute top-6 left-6 z-10 flex gap-4">
        <div className="glass px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
           <span className="text-[10px] font-black text-white uppercase tracking-widest">Live Flow Engine Active</span>
        </div>
      </div>

      <div className="absolute top-6 right-6 z-10 flex gap-3">
        <button 
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="p-3 glass hover:bg-white/10 rounded-xl transition-all border border-white/10 text-white"
        >
          {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
        </button>
      </div>

      <div className="w-full h-full rounded-[2.5rem] overflow-hidden border border-white/5 bg-slate-950/50 backdrop-blur-xl">
        <ForceGraph2D
          graphData={graphData}
          nodeLabel="id"
          nodeColor={node => getRiskColor(node.risk)}
          nodeRelSize={6}
          linkWidth={2}
          linkColor={() => 'rgba(255, 255, 255, 0.08)'}
          linkDirectionalParticles={2}
          linkDirectionalParticleSpeed={d => d.value * 0.001}
          linkDirectionalParticleWidth={2}
          onNodeClick={handleNodeClick}
          backgroundColor="rgba(0,0,0,0)"
          nodeCanvasObject={(node, ctx, globalScale) => {
            const label = node.id;
            const fontSize = 12 / globalScale;
            ctx.font = `${fontSize}px "Plus Jakarta Sans", sans-serif`;
            // Node labels rendered below
            // Render logic

            // Shadow
            ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 4;

            // Draw Node Circle
            ctx.beginPath();
            ctx.arc(node.x, node.y, 5, 0, 2 * Math.PI, false);
            ctx.fillStyle = getRiskColor(node.risk);
            ctx.fill();

            // Label
            if (globalScale > 1.5) {
              ctx.fillStyle = 'white';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(label, node.x, node.y + 12);
            }
          }}
        />
      </div>

      {/* Legend */}
      <div className="absolute bottom-10 left-10 p-6 glass border border-white/10 rounded-2xl z-10">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-4">Risk Classification</p>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
            <span className="text-[10px] font-bold text-white uppercase tracking-widest">Critical Exposure</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
            <span className="text-[10px] font-bold text-white uppercase tracking-widest">Moderate Alert</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
            <span className="text-[10px] font-bold text-white uppercase tracking-widest">Protocol Verified</span>
          </div>
        </div>
      </div>

      {/* Node Details Overlay */}
      <AnimatePresence>
        {selectedNode && (
          <Motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="absolute top-10 right-10 w-80 glass-morphism border border-white/10 rounded-[2rem] p-8 z-20 shadow-3xl bg-slate-950/90 overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4">
              <button 
                onClick={() => setSelectedNode(null)}
                className="p-2 hover:bg-white/5 rounded-xl text-slate-500"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[8px] font-black tracking-widest uppercase text-slate-400 mb-4">
                <Shield className="w-2.5 h-2.5" /> Entity Profile
              </div>
              <h4 className="text-xl font-black text-white uppercase tracking-tight mb-2">{selectedNode.id}</h4>
              <p className="font-mono text-[10px] text-blue-400 break-all">{selectedNode.address}</p>
            </div>

            <div className="space-y-6">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Risk Rating</p>
                <div className={`text-sm font-black uppercase tracking-tighter ${getRiskColor(selectedNode.risk === 'High' ? 'High' : selectedNode.risk === 'Medium' ? 'Medium' : 'Low')}`}>
                   {selectedNode.risk} Severity
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Asset Standing</p>
                <div className="text-sm font-black text-white">{selectedNode.balance}</div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20 text-blue-400">
                <Activity size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">Active Connection Detected</span>
              </div>

              <button className="w-full py-4 bg-white text-slate-950 font-black uppercase tracking-[0.2em] text-[10px] rounded-xl hover:bg-blue-50 transition-all active:scale-95 shadow-xl flex items-center justify-center gap-2">
                 Deep Analysis <Info size={14} />
              </button>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WalletNetworkGraph;
