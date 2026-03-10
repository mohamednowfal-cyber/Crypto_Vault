import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MessageSquare, Shield, X, Send, Trash2, Zap, AlertTriangle, ShieldCheck } from 'lucide-react';

// Sub-components
import ChatbotLauncher from './ChatbotLauncher';
import ChatWindow from './ChatWindow';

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

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: `user-${messageCounter++}`,
      type: 'user',
      text,
      timestamp: currentTime
    };
    setMessages(prev => [...prev, userMsg]);

    // Handle bot response logic
    setIsTyping(true);
    setTimeout(() => {
      const botResponse = getBotResponse(text);
      const botMsg = {
        id: `bot-${messageCounter++}`,
        type: 'bot',
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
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

  const getBotResponse = (input) => {
    const responses = {
      "Is this wallet safe?": "To determine wallet safety, the system checks several factors:\n• interaction with suspicious wallets\n• abnormal transaction patterns\n• exposure to risky tokens\n• transaction velocity\n\nIf the risk score is high, avoid sending funds to the wallet.",
      "How do I check wallet risk?": "You can analyze a wallet by entering its address in the wallet analyzer.\nThe platform evaluates:\n\n• wallet interactions\n• transaction history\n• asset exposure\n• fraud pattern detection\n\nThen it generates a wallet risk score.",
      "What is a mixer wallet?": "A mixer wallet is a service that blends funds from multiple wallets to hide the origin of transactions.\n\nFraudsters use mixers to launder stolen funds.\n\nOur system detects wallets that interact with mixer services.",
      "What is crypto money laundering?": "Crypto money laundering involves transferring stolen funds through multiple wallets to hide their origin.\n\nCommon laundering patterns include:\n\n• multi-hop transfers\n• wallet clustering\n• token swaps\n• mixer services",
      "What is a rug pull?": "A rug pull occurs when developers abandon a crypto project after attracting investors.\n\nThey remove liquidity and sell their tokens, leaving investors with worthless assets.",
      "How do hackers steal crypto?": "Common methods include:\n\n• phishing websites\n• malicious smart contracts\n• fake tokens\n• wallet exploits\n• social engineering attacks",
      "How do I avoid crypto scams?": "Follow these security practices:\n\n• verify wallet addresses before sending funds\n• avoid unknown tokens\n• do not connect wallets to suspicious websites\n• analyze wallet risk before transactions",
      "What does a high wallet risk score mean?": "A high wallet risk score indicates that the wallet has suspicious behavior such as:\n\n• interaction with risky wallets\n• abnormal transaction activity\n• suspicious token exposure",
      "Why is my wallet marked risky?": "A wallet may be flagged as risky if it shows patterns such as:\n\n• rapid transactions\n• suspicious wallet interactions\n• involvement in fraud networks",
      "What should I check before sending crypto?": "Before sending crypto, always verify:\n\n• destination wallet safety\n• transaction amount\n• network confirmation details\n• potential scam warnings"
    };

    return responses[input] || "I'm specializing in security and fraud detection. Feel free to ask about wallet safety, rug pulls, or transaction risks!";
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
