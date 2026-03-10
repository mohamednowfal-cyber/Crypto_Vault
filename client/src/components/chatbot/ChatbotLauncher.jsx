import React from 'react';
import { motion as Motion } from 'framer-motion';
import { MessageSquare, Shield, X } from 'lucide-react';

const ChatbotLauncher = ({ isOpen, onClick }) => {
  return (
    <Motion.button
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={`relative w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-500 overflow-hidden ${
        isOpen ? 'bg-slate-900 border border-white/10' : 'bg-blue-600 border border-blue-400/50'
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
      
      <Motion.div
        animate={{ 
          rotate: isOpen ? 90 : 0,
          opacity: isOpen ? 0 : 1,
          scale: isOpen ? 0.5 : 1
        }}
        className="absolute"
      >
        <MessageSquare className="w-8 h-8 text-white" />
      </Motion.div>

      <Motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
        animate={{ 
          rotate: isOpen ? 0 : -90,
          opacity: isOpen ? 1 : 0,
          scale: isOpen ? 1 : 0.5
        }}
        className="absolute"
      >
        <X className="w-8 h-8 text-white" />
      </Motion.div>

      {/* Pulse effect when closed */}
      {!isOpen && (
        <span className="absolute inset-0 rounded-2xl animate-ping bg-blue-500/20" />
      )}
    </Motion.button>
  );
};

export default ChatbotLauncher;
