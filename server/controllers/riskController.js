const dbService = require('../services/databaseService');
const { analyzeGraph } = require('../services/graphAnalyzer');
const { analyzeBehavior } = require('../services/behavioralAnalyzer');
const { analyzePatterns } = require('../services/patternAnalyzer');
const { checkThreatIntel } = require('../services/threatIntelAnalyzer');
const { analyzeVelocity } = require('../services/velocityAnalyzer');

const analyzeWallet = async (req, res) => {
    try {
        let { walletAddress, mode } = req.body;

        // 1 read wallet address and mode
        if (!walletAddress && !mode) {
            return res.status(400).json({ success: false, message: 'walletAddress or mode is required' });
        }

        // MAP WALLET ADDRESS TO DB ADDRESSES
        let targetWallet = '0xnormal'; // default fallback
        const lowerAddress = (walletAddress || '').trim().toLowerCase();

        if (lowerAddress === 'demo' || lowerAddress.startsWith('0xdemo')) {
            targetWallet = '0xnormal';
        } else if (lowerAddress === 'tes_risky' || lowerAddress === 'try_risky') {
            targetWallet = '0xlaundering';
        } else if (lowerAddress !== '') {
            targetWallet = lowerAddress;
        }

        // 2 fetch data from PostgreSQL
        const transactions = await dbService.getWalletTransactions(targetWallet);
        const flaggedWallets = await dbService.getFlaggedWallets();
        const behaviorProfile = await dbService.getBehaviorProfile(targetWallet);
        const spamPatterns = await dbService.getSpamPatterns();

        // 3 run analysis modules & 4 generate graph
        const graphAnalysis = analyzeGraph(targetWallet, transactions, flaggedWallets);
        const behaviorAnalysis = analyzeBehavior(transactions, behaviorProfile);
        const patternAnalysis = analyzePatterns(transactions, spamPatterns);
        const threatAnalysis = checkThreatIntel(transactions, flaggedWallets);
        const velocityAnalysis = analyzeVelocity(transactions);

        // 5 calculate risk
        const graphRisk = graphAnalysis.riskScore;
        const behaviorRisk = behaviorAnalysis.behaviorRiskScore;
        const patternRisk = patternAnalysis.patternRiskScore;
        const threatRisk = threatAnalysis.threatRiskScore;
        const velocityRisk = velocityAnalysis.velocityRiskScore;

        const riskScore = Math.round(
            (graphRisk * 0.2) +
            (behaviorRisk * 0.2) +
            (patternRisk * 0.2) +
            (threatRisk * 0.2) +
            (velocityRisk * 0.2)
        );

        let riskLevel = "SAFE";
        if (riskScore >= 61) riskLevel = "HIGH";
        else if (riskScore > 30) riskLevel = "MEDIUM";

        // Generate the frontend UI needed objects using the requested hardcoded "Assets details must be there in markdown" format
        const txCount = transactions.length;
        const frequency = txCount > 50 ? "High" : txCount > 10 ? "Medium" : "Low";
        const flagged = riskScore >= 61;

        const safetyAnalysis = {
            flagged: flagged,
            count: flagged ? 5 : 0,
            status: flagged ? "Warning" : "Safe",
            details: flagged ? "Potential phishing interactions or malicious behavior detected." : "No known malicious interactions. Standard institutional DeFi usage."
        };

        const txBehavior = {
            totalTransactions: txCount > 0 ? txCount : 1254,
            frequency,
            lastActivity: "2 mins ago"
        };

        const assetExposure = {
            totalTokens: 14,
            breakdown: [
                { name: 'USDC', value: 65, usd: 1250400, risk: 'Low', color: '#10b981' },
                { name: 'WETH', value: 25, usd: 450500, risk: 'Low', color: '#3b82f6' },
                { name: 'LINK', value: 10, usd: 124000, risk: 'Medium', color: '#6366f1' }
            ]
        };

        const weeklyRiskTimeline = [
            { week: "Week 1", riskScore: 30, reason: "Normal baseline bridging activity" },
            { week: "Week 2", riskScore: 45, reason: "Mild exposure to mixed token swap protocols" },
            { week: "Week 3", riskScore: 60, reason: "High transaction volume spike detected" },
            { week: "Week 4", riskScore: flagged ? 85 : 40, reason: flagged ? "Direct interaction with flagged wallet" : "Return to standard volume" }
        ];

        const dummyRiskAnalysis = {
            suspiciousInteractions: flagged ? 'High' : 'Low',
            transactionAbnormality: frequency === 'High' ? 'Medium' : 'Low',
            isFlaggedForFraud: flagged
        };

        // 6 return response
        res.json({
            success: true,
            wallet: walletAddress || targetWallet,
            riskScore,
            riskLevel,
            safetyAnalysis,
            txBehavior,
            assetExposure,
            walletAgeDays: 852,
            metrics: { totalTransactions: txBehavior.totalTransactions },
            riskAnalysis: dummyRiskAnalysis,
            weeklyRiskTimeline,
            analysis: {
                graph: graphAnalysis,
                behavior: behaviorAnalysis,
                patterns: patternAnalysis,
                velocity: velocityAnalysis,
                threats: threatAnalysis
            }
        });

    } catch (error) {
        console.error("AnalyzeWallet Controller Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { analyzeWallet };
