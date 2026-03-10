const analyzeBehavior = (transactions, profile) => {
    if (!profile || transactions.length === 0) {
        return { deviationScore: 0, behaviorRiskScore: 0 };
    }

    let totalAmount = 0;
    transactions.forEach(tx => totalAmount += Number(tx.amount));

    const currentAvgTransfer = totalAmount / transactions.length;
    const historicalAvg = Number(profile.avg_transfer);

    const deviation = Math.abs(currentAvgTransfer - historicalAvg);

    let behaviorRiskScore = 0;
    // Set baseline threshold to 50% of historical average
    const threshold = historicalAvg * 0.5;

    if (deviation > threshold) {
        behaviorRiskScore = Math.min(100, (deviation / historicalAvg) * 50);
    }

    return {
        currentAvgTransfer,
        historicalAvg,
        deviation,
        behaviorRiskScore,
        anomalyDetected: deviation > threshold
    };
};

module.exports = { analyzeBehavior };
