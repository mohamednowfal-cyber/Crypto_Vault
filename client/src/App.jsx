import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { analyzeWallet as apiAnalyzeWallet } from './services/apiService';

// Layout Components
import Layout from './components/layout/Layout';
import LandingPage from './pages/LandingPage';
import DashboardResults from './components/dashboard/DashboardResults';
import WalletInput from './components/analyzer/WalletInput';
import RiskReports from './components/reports/RiskReports';
import WalletAnalyzer from './pages/WalletAnalyzer';
import Dashboard from './pages/Dashboard';
import WalletModal from './components/modals/WalletModal';
import TransactionHistoryAnalyzer from './components/dashboard/TransactionHistoryAnalyzer';
import CryptoGuardAI from './components/chatbot/CryptoGuardAI';
import Login from './pages/Login';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [address, setAddress] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [hideNavbar, setHideNavbar] = useState(false);

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const handleAnalyze = async (manualAddress = null, mode = 'normal') => {
    const targetAddress = typeof manualAddress === 'string' ? manualAddress : address;
    if (!targetAddress) {
      setError('Please provide a valid wallet address first.');
      setActiveTab('analyzer');
      return;
    }

    setAddress(targetAddress);
    setActiveTab('analyzer');
    setAnalyzing(true);
    setError(null);
    try {
      const data = await apiAnalyzeWallet(targetAddress, mode);
      setResults(data);
    } catch {
      setError('Failed to analyze wallet. Ensure your API keys are configured and the address is valid.');
    } finally {
      setAnalyzing(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <LandingPage onStartAnalyze={handleAnalyze} />;

      case 'dashboard':
        return (
          <Dashboard
            results={results}
            address={address}
          />
        );

      case 'analyzer':
        return (
          <WalletAnalyzer
            address={address}
            setAddress={setAddress}
            onAnalyze={handleAnalyze}
            analyzing={analyzing}
            results={results}
            error={error}
          />
        );

      case 'transaction-analyzer':
        return (
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <TransactionHistoryAnalyzer />
          </div>
        );

      case 'reports':
        return <RiskReports />;

      default:
        return <LandingPage onStartAnalyze={handleAnalyze} />;
    }
  };

  if (!isAuthenticated) {
    return (
      <Login
        onSuccess={(userData) => {
          setUser(userData);
          setIsAuthenticated(true);
          setActiveTab('home');
        }}
      />
    );
  }

  return (
    <Layout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      isHidden={hideNavbar || isWalletModalOpen || isChatbotOpen}
      onConnectClick={() => setIsWalletModalOpen(true)}
    >
      <div className={activeTab === 'home' ? '' : 'pt-32'}>
        {activeTab === 'home' ? (
          <LandingPage
            onStartAnalyze={(addr) => {
              setAddress(addr);
              setActiveTab('analyzer');
            }}
            isStatsViewActive={(isActive) => setHideNavbar(isActive)}
          />
        ) : renderContent()}
      </div>
      <WalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        onConnect={(addr) => {
          setAddress(addr);
          handleAnalyze(addr);
        }}
      />
      <CryptoGuardAI onOpenChange={setIsChatbotOpen} />
    </Layout>
  );
};

export default App;
