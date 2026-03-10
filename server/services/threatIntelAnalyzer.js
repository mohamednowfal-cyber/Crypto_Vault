const checkThreatIntel = (transactions, flaggedWallets) => {
    const flaggedSet = new Set(flaggedWallets.map(fw => fw.address.toLowerCase()));

    let threatRiskScore = 0;
    let threatMatches = [];

    transactions.forEach(tx => {
        let matchFound = false;
        if (flaggedSet.has(tx.to_address.toLowerCase())) {
            matchFound = true;
            if (!threatMatches.includes(tx.to_address.toLowerCase())) {
                threatMatches.push(tx.to_address.toLowerCase());
            }
        }
        if (flaggedSet.has(tx.wallet_address.toLowerCase())) {
            matchFound = true;
            if (!threatMatches.includes(tx.wallet_address.toLowerCase())) {
                threatMatches.push(tx.wallet_address.toLowerCase());
            }
        }

        if (matchFound) {
            threatRiskScore += 100; // Directly flag HIGH RISK
        }
    });

    return {
        threatMatches,
        threatRiskScore: Math.min(100, threatRiskScore)
    };
};

module.exports = { checkThreatIntel };
