const analyzeVelocity = (transactions) => {
    let velocityRiskScore = 0;

    const txByMinute = {};
    let burstDetected = false;

    transactions.forEach(tx => {
        const minuteKey = Math.floor(Number(tx.timestamp) / 60);
        txByMinute[minuteKey] = (txByMinute[minuteKey] || 0) + 1;
    });

    let maxPerMinute = 0;
    Object.values(txByMinute).forEach(count => {
        if (count > maxPerMinute) maxPerMinute = count;
    });

    if (maxPerMinute > 20) {
        burstDetected = true;
        velocityRiskScore = 100;
    } else if (maxPerMinute > 10) {
        velocityRiskScore = 50;
    }

    return {
        maxTransactionsPerMinute: maxPerMinute,
        burstDetected,
        velocityRiskScore
    };
};

module.exports = { analyzeVelocity };
