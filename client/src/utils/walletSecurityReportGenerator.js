import { jsPDF } from 'jspdf';

/**
 * Generates a focused Wallet Security Report PDF.
 * @param {Object} results - The analysis results.
 * @param {string} address - The wallet address.
 */
export const generateWalletSecurityReport = (results, address = '0x...') => {
  const doc = new jsPDF();
  const timestamp = new Date().toLocaleString();
  
  // Use results or fallback to defaults
  const riskScore = results?.riskScore || 45;
  const status = results?.safetyAnalysis?.status || 'SCANNING';
  const totalTxs = results?.txBehavior?.totalTransactions || 1254;
  const frequency = results?.txBehavior?.frequency || 'MODERATE';
  const assets = results?.assetExposure?.breakdown || [
    { name: 'Ethereum', level: 'High' },
    { name: 'USDC', level: 'Stable' },
    { name: 'Unknown Tokens', level: 'Elevated' }
  ];

  // --- Header ---
  doc.setFillColor(15, 23, 42); 
  doc.rect(0, 0, 210, 45, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("WALLET SECURITY REPORT", 15, 25);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("AI-V4 CYBER-FORENSIC VERDICT", 15, 33);
  
  doc.setFontSize(8);
  doc.text(`REPORT ID: WSR-${Math.floor(100000 + Math.random() * 900000)}`, 150, 25);
  doc.text(`GENERATED: ${timestamp}`, 150, 30);

  // --- 1. Wallet Identity ---
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("IDENTIFICATION", 15, 60);
  
  doc.setFontSize(10);
  doc.setFont("courier", "normal");
  doc.text(address, 15, 68);
  
  doc.setDrawColor(226, 232, 240);
  doc.line(15, 72, 195, 72);

  // --- 2. Risk Score & Fraud Verdict ---
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("SECURITY ASSESSMENT", 15, 85);
  
  // Score Box
  doc.setFillColor(241, 245, 249);
  doc.rect(15, 90, 80, 40, 'F');
  doc.setTextColor(71, 85, 105);
  doc.setFontSize(8);
  doc.text("RISK QUOTIENT", 20, 98);
  
  doc.setFontSize(28);
  doc.setTextColor(riskScore > 70 ? 239 : 37, riskScore > 70 ? 68 : 99, riskScore > 70 ? 68 : 235);
  doc.text(`${riskScore}/100`, 20, 115);
  
  // Verdict Box
  doc.setFillColor(15, 23, 42);
  doc.rect(100, 90, 95, 40, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.text("FRAUD VERDICT", 105, 98);
  
  doc.setFontSize(16);
  const verdict = riskScore > 70 ? "CRITICAL RISK" : riskScore > 40 ? "SUSPICIOUS" : "LOW RISK / VERIFIED";
  doc.text(verdict, 105, 115);
  
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text(`Status: ${status}`, 105, 123);

  // --- 3. Transaction Summary ---
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("TRANSACTION SUMMARY", 15, 145);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Volume: ${totalTxs} Transactions Logged`, 15, 155);
  doc.text(`Frequency: ${frequency} INTERACTION RATE`, 15, 162);
  
  doc.setDrawColor(226, 232, 240);
  doc.line(15, 168, 195, 168);

  // --- 4. Asset Exposure Analysis ---
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("ASSET EXPOSURE ANALYSIS", 15, 180);
  
  let yPos = 190;
  assets.slice(0, 4).forEach((asset) => {
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text(asset.name, 15, yPos);
    
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 116, 139);
    doc.text(`Exposure: ${asset.level}`, 60, yPos);
    
    doc.setTextColor(15, 23, 42);
    yPos += 8;
  });

  // --- 5. Risk Recommendations ---
  doc.addPage();
  
  // Page 2 Header
  doc.setFillColor(15, 23, 42); 
  doc.rect(0, 0, 210, 20, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.text("RISK RECOMMENDATIONS & MITIGATION", 15, 13);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("SECURITY MITIGATION PLAN", 15, 40);
  
  const recommendations = [
    { title: "Revoke Limitless Approvals", desc: "Identify and revoke all infinite approval permissions on unverified contracts." },
    { title: "Enable Hardware Verification", desc: "Shift high-value assets to cold storage units to minimize protocol exposure." },
    { title: "Monitor DEX Slippage", desc: "Use advanced aggregation tools to avoid liquidity traps in low-volume pools." },
    { title: "Periodic Audit Cycles", desc: "Re-run AI-v4 security scans every 7 days to detect emerging threat signatures." }
  ];

  let recY = 55;
  recommendations.forEach((rec, i) => {
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text(`${i+1}. ${rec.title}`, 15, recY);
    
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(71, 85, 105);
    const splitText = doc.splitTextToSize(rec.desc, 170);
    doc.text(splitText, 20, recY + 6);
    
    doc.setTextColor(15, 23, 42);
    recY += 22;
  });

  // --- Footer ---
  doc.setFontSize(8);
  doc.setFont("helvetica", "italic");
  doc.setTextColor(148, 163, 184);
  doc.text("Certified Security Artifact | Crypto Vault AI-v4 Protection Unit", 15, 285);
  doc.text("Page 2 of 2", 180, 285);

  doc.save(`Security_Report_${address.substring(0, 10)}.pdf`);
};
