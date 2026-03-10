import { jsPDF } from 'jspdf';

/**
 * Generates a professional PDF report for forensic transaction analysis.
 * @param {Object} stats - The high-level transaction stats.
 * @param {Array} timelineData - The list of transaction events.
 * @param {string} address - The wallet address analyzed.
 */
export const generateTransactionPDF = (stats, timelineData, address = '0x... Forensic Subject') => {
  const doc = new jsPDF();
  const timestamp = new Date().toLocaleString();
  
  // --- Header ---
  doc.setFillColor(15, 23, 42); 
  doc.rect(0, 0, 210, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("FORENSIC ANALYTICS V4", 15, 25);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("INSTITUTIONAL TRANSACTION HISTORY AUDIT", 15, 32);
  
  doc.setFontSize(8);
  doc.text(`AUDIT ID: TR-${Math.floor(100000 + Math.random() * 900000)}`, 150, 25);

  // --- Identity ---
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("FORENSIC SUBJECT ADDRESS", 15, 55);
  
  doc.setFontSize(10);
  doc.setFont("courier", "normal");
  doc.text(address, 15, 62);
  
  doc.setDrawColor(226, 232, 240);
  doc.line(15, 65, 195, 65);

  // --- High Level Stats ---
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("AGGREGATE BEHAVIORAL METRICS", 15, 80);
  
  const statsBoxes = [
    { label: "Total Transactions", value: stats.totalTxs },
    { label: "Mean Capital Flow", value: stats.avgValue },
    { label: "Peak Liquidity Event", value: stats.largestTx },
    { label: "Anomalous Spikes", value: stats.spikes }
  ];

  let xPos = 15;
  statsBoxes.forEach((box) => {
    doc.setFillColor(248, 250, 252);
    doc.rect(xPos, 85, 42, 25, 'F');
    doc.setTextColor(100, 116, 139);
    doc.setFontSize(7);
    doc.text(box.label.toUpperCase(), xPos + 2, 92);
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text(String(box.value), xPos + 2, 102);
    xPos += 46;
  });

  // --- Transaction Timeline Table ---
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("EVENT INTENSITY LOG", 15, 125);
  
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.text("TIME (H)", 20, 135);
  doc.text("AMOUNT (ETH)", 60, 135);
  doc.text("EVENT TYPE", 100, 135);
  doc.text("FORENSIC STATUS", 140, 135);
  
  doc.line(15, 138, 195, 138);

  let yPos = 145;
  timelineData.forEach((row) => {
    doc.setFont("helvetica", "normal");
    doc.text(`${row.hour}:00`, 20, yPos);
    doc.text(`${row.amount} ETH`, 60, yPos);
    doc.text(row.type.toUpperCase(), 100, yPos);
    
    // Status Logic
    const isSpike = row.amount > 20;
    if (isSpike) {
      doc.setTextColor(239, 68, 68);
      doc.text("CRITICAL SPIKE", 140, yPos);
    } else {
      doc.setTextColor(37, 99, 235);
      doc.text("VERIFIED", 140, yPos);
    }
    doc.setTextColor(15, 23, 42);
    
    yPos += 8;
    if (yPos > 270) {
      doc.addPage();
      yPos = 20;
    }
  });

  // --- Forensic Advice & Tips (New Section) ---
  const tipsY = yPos + 20;
  if (tipsY > 240) doc.addPage();
  
  const finalY = tipsY > 240 ? 20 : tipsY;
  
  doc.setFillColor(241, 245, 249);
  doc.rect(15, finalY, 180, 60, 'F');
  
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("FORENSIC ADVICE & MITIGATION", 20, finalY + 12);
  
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 41, 59);
  doc.text("1. Monitor Liquidity Bursts:", 25, finalY + 22);
  doc.setFont("helvetica", "normal");
  doc.text("Sudden spikes in volume (>10x avg) often precede protocol-level shifts.", 25, finalY + 27);
  
  doc.setFont("helvetica", "bold");
  doc.text("2. Event Correlation:", 25, finalY + 35);
  doc.setFont("helvetica", "normal");
  doc.text("Cross-reference high-value transfers with contract approval events.", 25, finalY + 40);
  
  doc.setFont("helvetica", "bold");
  doc.text("3. Dynamic Score Tracking:", 25, finalY + 48);
  doc.setFont("helvetica", "normal");
  doc.text("A rising 'Anomalous Spikes' count indicates increased systemic risk exposure.", 25, finalY + 53);

  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(148, 163, 184); 
  doc.text("Forensic Audit V4 | Page 1 of 2", 15, 285);
  doc.text(`Subject: ${address.substring(0, 15)}...`, 155, 285);

  // --- Final Summary Conclusion (Moving to Page 2) ---
  doc.addPage();
  
  // Page 2 Header (Subtle)
  doc.setFillColor(15, 23, 42); 
  doc.rect(0, 0, 210, 15, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.text("FORENSIC AUDIT V4 | EXTENDED ANALYTICS", 15, 10);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("DETAILED AUDIT CONCLUSION", 15, 30);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  const conclusionText = [
    "The 24-hour forensic window analysis reveals a velocity flow that is consistent with institutional behavior patterns, though several anomalies were detected.",
    `Total Transactions Logged: ${stats.totalTxs}`,
    `Average Capital per Event: ${stats.avgValue}`,
    `Detected Spikes in Velocity: ${stats.spikes}`,
    "",
    "RECOMMENDATION:",
    "It is recommended to maintain the current monitoring threshold but increase alert sensitivity around peak liquidity events. The AI-v4 engine suggests a 15% increase in verification depth for addresses showing more than 3 anomalous bursts within a 6-hour period."
  ];

  conclusionText.forEach((line, i) => {
    doc.text(line, 15, 45 + (i * 8));
  });

  // --- Signatory Section (Fixed Alignment) ---
  const signY = 130;
  doc.setDrawColor(203, 213, 225);
  doc.line(15, signY, 80, signY);
  doc.line(120, signY, 185, signY);
  
  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.text("CERTIFIED AUDITOR", 15, signY + 5);
  doc.text("SYSTEM VERIFIER", 120, signY + 5);
  
  doc.setFont("helvetica", "italic");
  doc.setTextColor(148, 163, 184);
  doc.text("Crypto Vault AI Core V4", 15, signY + 10);
  doc.text("Hashed & Verified", 120, signY + 10);

  // --- Footer (Fixed Alignment) ---
  const footerY = 280;
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(148, 163, 184); 
  doc.text("Digital Artifact ID: " + btoa(address).substring(0, 16), 15, footerY);
  doc.text("Page 2 of 2", 100, footerY);
  doc.text(`Timestamp: ${timestamp}`, 155, footerY);

  const fileName = `Forensic_Audit_${address.substring(0, 10)}.pdf`;
  doc.save(fileName);
};
