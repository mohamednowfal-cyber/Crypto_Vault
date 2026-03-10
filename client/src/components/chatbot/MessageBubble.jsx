import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Shield, User } from 'lucide-react';

const MessageBubble = ({ msg }) => {
  const isBot = msg.type === 'bot';

  // Helper to render text with bold markers
  const formatText = (text) => {
    return text.split('\n').map((line, i) => (
      <span key={i} className="block mb-1">
        {line.split('**').map((part, j) => (
          j % 2 === 1 ? <strong key={j} className="text-blue-400 font-black">{part}</strong> : part
        ))}
      </span>
    ));
  };

  return (
    <Motion.div
      initial={{ opacity: 0, x: isBot ? -10 : 10, y: 5 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      className={`flex gap-3 ${isBot ? 'flex-row' : 'flex-row-reverse'}`}
    >
      <div className={`w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center border transition-all ${
        isBot 
          ? 'bg-blue-600/10 border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]' 
          : 'bg-white/5 border-white/10'
      }`}>
        {isBot ? <Shield size={16} className="text-blue-500" /> : <User size={16} className="text-slate-400" />}
      </div>

      <div className={`flex flex-col max-w-[80%] ${isBot ? 'items-start' : 'items-end'}`}>
        <div className={`px-4 py-3 rounded-2xl text-[13px] font-medium leading-relaxed border backdrop-blur-md ${
          isBot 
            ? 'bg-[#0f172a]/70 border-white/10 text-slate-300 rounded-tl-none shadow-md' 
            : 'bg-gradient-to-br from-blue-600 to-indigo-600 border-blue-400/30 text-white rounded-tr-none shadow-[0_10px_20px_rgba(37,99,235,0.2)]'
        }`}>
          {formatText(msg.text)}
        </div>
        <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 mt-2 px-1">
          {msg.timestamp} {isBot ? '• CryptoGuard' : '• User Identity'}
        </span>
      </div>
    </Motion.div>
  );
};

export default MessageBubble;
