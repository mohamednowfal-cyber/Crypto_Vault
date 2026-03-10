/**
 * Combines all 6 layer risk scores into final weighted value.
 *
 * Weights:
 * Safety/Graph: 20%
 * Behavior: 20%
 * Contextual: 15%
 * CrossChain: 15%
 * ThreatIntel: 15%
 * Velocity: 15%
 */
const calculateTotalRiskScore = (graphRisk, behaviorRisk, contextualRisk, crossChainRisk, threatRisk, velocityRisk) => {

    const riskScore = Math.round(
        (graphRisk * 0.20) +
        (behaviorRisk * 0.20) +
        (contextualRisk * 0.15) +
        (crossChainRisk * 0.15) +
        (threatRisk * 0.15) +
        (velocityRisk * 0.15)
    );

    let riskLevel = "SAFE"; // 0-30
    if (riskScore >= 61) riskLevel = "HIGH"; // 61-100
    else if (riskScore > 30) riskLevel = "MEDIUM"; // 31-60

    return {
        riskScore,
        riskLevel
    };
};

module.exports = {
    calculateTotalRiskScore
};
