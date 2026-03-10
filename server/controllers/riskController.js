const alchemyService = require('../services/alchemyService');
const etherscanService = require('../services/etherscanService');

/**
 * Main function to analyze a wallet
 */
const analyzeWallet = async (req, res) => {
    const { address } = req.body;

    if (!address) {
        return res.status(400).json({ error: 'Wallet address is required' });
    }

    // --- DEMO WALLET BYPASS ---
    // If the user inputs 'demo' or any address starting with '0xdemo', return a rich, pre-calculated response
    const normalizedAddress = address.trim().toLowerCase();
    if (normalizedAddress === 'demo' || normalizedAddress.startsWith('0xdemo')) {
        return res.json({
            address: '0xDEMO1234567890abcdef1234567890abcdef123',
            riskScore: 28, // Low Risk
            safetyAnalysis: {
                status: "Safe",
                details: "No known malicious interactions. Standard institutional DeFi usage.",
                flagged: false,
                count: 0
            },
            assetExposure: {
                totalTokens: 14,
                breakdown: [
                    { name: 'USDC', value: 65, usd: 1250400, risk: 'Low', color: '#10b981' },
                    { name: 'WETH', value: 25, usd: 450500, risk: 'Low', color: '#3b82f6' },
                    { name: 'LINK', value: 10, usd: 124000, risk: 'Medium', color: '#6366f1' }
                ]
            },
            txBehavior: {
                totalTransactions: 1254,
                frequency: "Established",
                lastActivity: "2 mins ago"
            },
            walletAgeDays: 852,
            metrics: {
                totalTransactions: 1254
            },
            riskAnalysis: {
                suspiciousInteractions: 'Low',
                transactionAbnormality: 'Low',
                isFlaggedForFraud: false
            },
            weeklyRiskTimeline: [
                { week: "Week 1", riskScore: 20, reason: "Standard staking operations" },
                { week: "Week 2", riskScore: 25, reason: "DEX interacting volume increase" },
                { week: "Week 3", riskScore: 45, reason: "Bridged funds to Layer 2" },
                { week: "Week 4", riskScore: 28, reason: "Stable asset accumulation" }
            ],
            summary: "Wallet analysis completed successfully. Profile aligns with established institutional behavior."
        });
    }

    try {
        // Parallel data fetching
        const [balances, transactions, etherscanStats] = await Promise.all([
            alchemyService.getBalances(address),
            alchemyService.getTransactions(address),
            etherscanService.getAccountStats(address)
        ]);

        // 1. Safety Check (e.g., interaction with known malicious contracts - simulated)
        const safetyAnalysis = performSafetyCheck(transactions);

        // 2. Asset Exposure
        const assetExposure = calculateAssetExposure(balances);

        // 3. Transaction Behavior
        const txBehavior = analyzeTransactionBehavior(transactions);

        // 4. Risk Score Calculation
        const riskScore = calculateTotalRiskScore(safetyAnalysis, assetExposure, txBehavior);

        // Synthesize dummy data for Wallet Reputation Score
        const dummyWalletAgeDays = Math.floor(Math.random() * 1000) + 10;
        const dummyMetrics = {
            totalTransactions: txBehavior.totalTransactions || Math.floor(Math.random() * 1000),
        };
        const dummyRiskAnalysis = {
            suspiciousInteractions: safetyAnalysis.flagged ? 'High' : 'Low',
            transactionAbnormality: txBehavior.frequency === 'High' ? 'Medium' : 'Low',
            isFlaggedForFraud: safetyAnalysis.flagged
        };

        // Synthesize dummy Weekly Risk Timeline
        const weeklyRiskTimeline = [
            { week: "Week 1", riskScore: 30, reason: "Normal baseline bridging activity" },
            { week: "Week 2", riskScore: 45, reason: "Mild exposure to mixed token swap protocols" },
            { week: "Week 3", riskScore: 60, reason: "High transaction volume spike detected" },
            { week: "Week 4", riskScore: safetyAnalysis.flagged ? 85 : 40, reason: safetyAnalysis.flagged ? "Direct interaction with flagged wallet" : "Return to standard volume" }
        ];

        res.json({
            address,
            riskScore,
            safetyAnalysis,
            assetExposure,
            txBehavior,
            walletAgeDays: dummyWalletAgeDays,
            metrics: dummyMetrics,
            riskAnalysis: dummyRiskAnalysis,
            weeklyRiskTimeline,
            summary: "Wallet analysis completed successfully."
        });

    } catch (error) {
        console.error('Analysis Error:', error);
        res.status(500).json({ error: 'Failed to analyze wallet', details: error.message });
    }
};

// --- Helper Functions (Simulated Logic) ---

const performSafetyCheck = (transactions) => {
    // Logic to check against blacklisted addresses or suspicious contract interactions
    const suspiciousTxs = transactions.transfers.filter(tx => tx.value === 0 && tx.category === 'erc20'); // Dummy flag
    return {
        flagged: suspiciousTxs.length > 0,
        count: suspiciousTxs.length,
        status: suspiciousTxs.length > 0 ? "Warning" : "Safe",
        details: suspiciousTxs.length > 0 ? "Potential phishing interactions detected." : "No known malicious interactions."
    };
};

const calculateAssetExposure = (balances) => {
    // Map balances to readable format
    const tokens = balances.tokenBalances.map(token => ({
        contract: token.contractAddress,
        balance: token.tokenBalance
    }));
    return {
        totalTokens: tokens.length,
        breakdown: tokens.slice(0, 5) // Return top 5
    };
};

const analyzeTransactionBehavior = (transactions) => {
    const txCount = transactions.transfers.length;
    const frequency = txCount > 50 ? "High" : txCount > 10 ? "Medium" : "Low";
    return {
        totalTransactions: txCount,
        frequency,
        lastActivity: transactions.transfers[0]?.blockNum || "Unknown"
    };
};

const calculateTotalRiskScore = (safety, asset, behavior) => {
    let score = 0;
    if (safety.flagged) score += 40;
    if (behavior.frequency === "High") score += 20;
    if (asset.totalTokens > 20) score += 10;
    
    // Normalize to 0-100
    return Math.min(score + 10, 100); // Base score of 10
};

module.exports = {
    analyzeWallet
};
