import React, { useRef, useEffect, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Send, ShieldCheck, Zap } from 'lucide-react';
import MessageBubble from './MessageBubble';
import SuggestedQuestions from './SuggestedQuestions';

const ChatWindow = ({ onClose, messages, isTyping, onSend, onClear }) => {
  const scrollRef = useRef(null);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSend(inputText);
    setInputText('');
  };

  return (
    <Motion.div
      initial={{ opacity: 0, x: "-50%", y: "-40%", scale: 0.95 }}
      animate={{ opacity: 1, x: "-50%", y: "-50%", scale: 1 }}
      exit={{ opacity: 0, x: "-50%", y: "-40%", scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className="fixed top-1/2 left-1/2 w-[750px] max-w-[95vw] h-[680px] bg-[#020617]/95 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-[0_20px_80px_rgba(37,99,235,0.15)] flex flex-col overflow-hidden z-[10000]"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-blue-600/10 blur-[50px] pointer-events-none" />

      {/* Header */}
      <div className="relative p-6 flex justify-between items-center bg-white/[0.02] border-b border-white/5 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600/20 rounded-xl border border-blue-500/20 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <h3 className="text-white font-black uppercase tracking-tighter text-lg leading-tight">CryptoGuard <span className="text-blue-500">AI</span></h3>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-emerald-500 text-[10px] font-black uppercase tracking-widest">Active Protection</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={onClear}
            className="p-2.5 bg-white/5 hover:bg-red-500/20 rounded-xl text-slate-400 hover:text-red-400 border border-white/5 hover:border-red-500/30 transition-all"
            title="Clear Chat"
          >
            <Trash2 size={16} />
          </button>
          <button 
            onClick={onClose}
            className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white border border-white/5 transition-all"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Main Container: Chat + Tips */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-white/10"
          >
            {messages.map((msg) => (
              <MessageBubble key={msg.id} msg={msg} />
            ))}
            
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center overflow-hidden">
                  <Zap size={14} className="text-blue-500 animate-pulse" />
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-2 flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" />
                </div>
              </div>
            )}
            
            <SuggestedQuestions onSelect={onSend} />
          </div>

          {/* Footer / Input */}
          <div className="p-6 bg-white/[0.02] border-t border-white/10">
            <form onSubmit={handleSubmit} className="relative group flex items-center justify-between bg-[#0a0f1e] border border-white/10 rounded-2xl focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all overflow-hidden p-1.5 shadow-inner">
              <input 
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Securely query CryptoGuard..."
                className="w-full bg-transparent px-4 py-3 text-white text-[13px] focus:outline-none font-medium placeholder-slate-500"
              />
              <button 
                type="submit"
                className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white hover:opacity-90 transition-all shadow-lg active:scale-95 border border-white/10"
              >
                <Send size={16} className="ml-1" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </Motion.div>
  );
};

export default ChatWindow;
