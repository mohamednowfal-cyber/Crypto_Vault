import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Search } from 'lucide-react';

const SuggestedQuestions = ({ onSelect }) => {
  const suggestions = [
    "Is this wallet safe?",
    "How do I check wallet risk?",
    "What is a mixer wallet?",
    "What is crypto money laundering?",
    "What is a rug pull?",
    "How do hackers steal crypto?",
    "How do I avoid crypto scams?",
    "What does a high wallet risk score mean?",
    "Why is my wallet marked risky?",
    "What should I check before sending crypto?"
  ];

  return (
    <div className="mt-8 space-y-3">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-4 bg-blue-600 rounded-full" />
        <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest px-1">Suggested Inquiries</span>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {suggestions.map((q, i) => (
          <Motion.button
            key={i}
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(59, 130, 246, 0.1)', borderColor: 'rgba(59, 130, 246, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(q)}
            className="px-4 py-2 bg-white/[0.02] border border-white/5 rounded-xl text-[12px] font-semibold text-slate-400 hover:text-white transition-all text-left flex items-center gap-2 group shadow-sm hover:shadow-[0_0_15px_rgba(59,130,246,0.15)]"
          >
            <Search size={12} className="text-slate-600 group-hover:text-blue-500 transition-colors" />
            {q}
          </Motion.button>
        ))}
      </div>
    </div>
  );
};

export default SuggestedQuestions;
