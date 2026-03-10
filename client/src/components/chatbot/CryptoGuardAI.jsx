import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MessageSquare, Shield, X, Send, Trash2, Zap, AlertTriangle, ShieldCheck } from 'lucide-react';

// Sub-components
import ChatbotLauncher from './ChatbotLauncher';
import ChatWindow from './ChatWindow';
import { chatWithAI } from '../../services/apiService';

let messageCounter = 1000;

const CryptoGuardAI = ({ onOpenChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (onOpenChange) {
      onOpenChange(isOpen);
    }
  }, [isOpen, onOpenChange]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Hello 👋\nI am **CryptoGuard AI**, your crypto security assistant.\n\nI can help you understand:\n\n• Wallet safety\n• Transaction risks\n• Scam detection\n• Blockchain fraud patterns\n\nAsk a question or choose a suggestion below.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    // Add user message
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: `user-${messageCounter++}`,
      type: 'user',
      text,
      timestamp: currentTime
    };

    // Store current state for history formatting
    const currentHistory = [...messages, userMsg];
    setMessages(currentHistory);
    setIsTyping(true);

    try {
      // Create history payload skipping the formatting to let the backend do it
      const response = await chatWithAI(text, messages);

      const botMsg = {
        id: `bot-${messageCounter++}`,
        type: 'bot',
        text: response.response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: `bot-err-${messageCounter++}`,
        type: 'bot',
        text: "*Error configuring the neural network! Ensure API keys are setup properly.*",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: `bot-reset-${messageCounter++}`,
        type: 'bot',
        text: "Conversation reset. How can I assist you with security today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[9999]">
      <AnimatePresence>
        {isOpen && (
          <ChatWindow
            onClose={() => setIsOpen(false)}
            messages={messages}
            isTyping={isTyping}
            onSend={handleSendMessage}
            onClear={clearChat}
          />
        )}
      </AnimatePresence>

      <ChatbotLauncher
        isOpen={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      />
    </div>
  );
};

export default CryptoGuardAI;
