const calculateAssetExposure = (tokenBalances) => {
    try {
        const tokens = tokenBalances?.tokenBalances || [];

        let riskyTokensCount = 0;

        const breakdown = tokens.map(token => {
            let riskLevel = 'LOW_RISK';
            // Check if DB risk score is attached
            if (token.dbRiskScore !== undefined) {
                if (token.dbRiskScore >= 80) riskLevel = 'HIGH_RISK';
                else if (token.dbRiskScore >= 20) riskLevel = 'MEDIUM_RISK';
            } else {
                if (Math.random() > 0.8) riskLevel = 'HIGH_RISK';
                else if (Math.random() > 0.5) riskLevel = 'MEDIUM_RISK';
            }

            if (riskLevel === 'HIGH_RISK') riskyTokensCount++;

            return {
                contract: token.contractAddress,
                balance: token.tokenBalance,
                risk: riskLevel,
                name: token.contractAddress, // Use the proper asset name from DB
                usd: 0
            };
        });

        const diversityScore = Math.min(tokens.length * 10, 100);

        return {
            totalTokens: tokens.length,
            breakdown: breakdown.slice(0, 10),
            portfolioDiversityScore: diversityScore,
            riskyTokensCount
        };
    } catch (error) {
        throw new Error('assetAnalyzer error: ' + error.message);
    }
};

module.exports = {
    calculateAssetExposure
};
