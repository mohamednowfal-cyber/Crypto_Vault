const analyzePatterns = (transactions, patterns) => {
    let patternRiskScore = 0;

    let dustingThreshold = 10;
    let structuringThreshold = 10;

    patterns.forEach(p => {
        if (p.pattern_name === 'dusting_attack') dustingThreshold = Number(p.threshold);
        if (p.pattern_name === 'structuring') structuringThreshold = Number(p.threshold);
    });

    let underOneCount = 0;
    let smallCount = 0;
    let totalValue = 0;

    transactions.forEach(tx => {
        const amt = Number(tx.amount);
        if (amt < 1) underOneCount++;
        if (amt < 1000) smallCount++;
        totalValue += amt;
    });

    const dusting_attack = underOneCount > dustingThreshold;
    const structuring_attack = (smallCount > structuringThreshold && totalValue > 10000);

    if (dusting_attack) patternRiskScore += 50;
    if (structuring_attack) patternRiskScore += 50;
    if (patternRiskScore > 100) patternRiskScore = 100;

    return {
        dustingDetected: dusting_attack,
        structuringDetected: structuring_attack,
        patternRiskScore
    };
};

module.exports = { analyzePatterns };
