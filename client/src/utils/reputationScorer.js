/**
 * reputationScorer.js
 * Utility to calculate a wallet's reputation score (0 - 1000) based on historical behavior,
 * transaction patterns, and risk indicators.
 */

export const calculateWalletReputation = (walletData) => {
  if (!walletData) return { reputationScore: 500, trustLevel: "Moderate Trust", factors: [] };

  let score = 500; // Base score
  const factors = [];

  // Safely extract properties
  const ageDays = typeof walletData.walletAgeDays === 'number' ? walletData.walletAgeDays : 0;
  const metrics = walletData.metrics || {};
  const risk = walletData.riskAnalysis || {};

  // 1. Wallet Age (Bonus)
  // Older wallets get up to +200 points (Cap roughly at 2 years/730 days)
  if (ageDays > 0) {
    const ageBonus = Math.min(200, Math.floor((ageDays / 730) * 200));
    score += ageBonus;
    if (ageBonus > 100) factors.push({ label: 'Wallet Age', value: 'Strong', sentiment: 'positive' });
    else factors.push({ label: 'Wallet Age', value: 'New/Moderate', sentiment: 'neutral' });
  } else {
    factors.push({ label: 'Wallet Age', value: 'Unknown', sentiment: 'neutral' });
  }

  // 2. Transaction History (Bonus)
  // High volume of legitimate transactions adds up to +300 points
  const txCount = metrics.totalTransactions || 0;
  if (txCount > 0) {
    const txBonus = Math.min(300, Math.floor((txCount / 500) * 300));
    score += txBonus;
    if (txBonus > 150) factors.push({ label: 'Transaction History', value: 'Established', sentiment: 'positive' });
    else factors.push({ label: 'Transaction History', value: 'Light', sentiment: 'neutral' });
  }

  // 3. Suspicious Wallet Interactions (Penalty)
  // High risk patterns cause heavy penalties
  const suspiciousLevel = risk.suspiciousInteractions || "low";
  if (suspiciousLevel.toLowerCase() === 'high') {
    score -= 300;
    factors.push({ label: 'Suspicious Interactions', value: 'High', sentiment: 'negative' });
  } else if (suspiciousLevel.toLowerCase() === 'medium') {
    score -= 150;
    factors.push({ label: 'Suspicious Interactions', value: 'Medium', sentiment: 'neutral' });
  } else {
    factors.push({ label: 'Suspicious Interactions', value: 'Low', sentiment: 'positive' });
  }

  // 4. Transaction Abnormality (Penalty)
  const abnormality = risk.transactionAbnormality || "low";
  if (abnormality.toLowerCase() === 'high') {
    score -= 200;
    factors.push({ label: 'Network Abnormality', value: 'Critical', sentiment: 'negative' });
  } else if (abnormality.toLowerCase() === 'medium') {
    score -= 100;
    factors.push({ label: 'Network Abnormality', value: 'Elevated', sentiment: 'neutral' });
  } else {
    factors.push({ label: 'Network Abnormality', value: 'Stable', sentiment: 'positive' });
  }

  // 5. Fraud Pattern Detection (Penalty)
  const isFlagged = risk.isFlaggedForFraud === true;
  if (isFlagged) {
    score -= 400; // Immediate massive penalty
    factors.push({ label: 'Fraud Detection', value: 'Flagged Activity', sentiment: 'negative' });
  } else {
    factors.push({ label: 'Fraud Detection', value: 'Clean', sentiment: 'positive' });
  }

  // Clamp score between 0 and 1000
  score = Math.max(0, Math.min(1000, score));

  // Determine trust level label based on score thresholds
  let trustLevel = "Moderate Trust";
  if (score >= 0 && score <= 300) {
    trustLevel = "Dangerous Wallet";
  } else if (score >= 301 && score <= 600) {
    trustLevel = "Risky Wallet";
  } else if (score >= 601 && score <= 800) {
    trustLevel = "Moderate Trust";
  } else if (score >= 801 && score <= 1000) {
    trustLevel = "Highly Trusted";
  }

  // Filter out neutral ones to keep factors concise if too many, but here we cap visually in UI
  const keyFactors = factors.slice(0, 3);

  return {
    reputationScore: score,
    trustLevel,
    factors: keyFactors
  };
};
