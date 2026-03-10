const axios = require('axios');

async function runTests() {
    console.log("=========================================");
    console.log("   TESTING POSTGRES ML-LIKE ENGINE       ");
    console.log("=========================================\n");

    const endpoint = 'http://localhost:5000/api/wallet/analyze';

    const testCases = [
        { name: "Normal Wallet", mode: "normal", address: "0xnormal" },
        { name: "Spam Wallet (Dusting)", mode: "spam", address: "0xspam" },
        { name: "Laundering Wallet (Mixer & Structuring)", mode: "laundering", address: "0xlaundering" }
    ];

    for (const test of testCases) {
        try {
            console.log(`\n--- Running Test: ${test.name} ---`);
            const response = await axios.post(endpoint, {
                walletAddress: test.address,
                mode: test.mode
            });

            const data = response.data;
            console.log(`Target Wallet : ${data.wallet}`);
            console.log(`Risk Score    : ${data.riskScore}`);
            console.log(`Risk Level    : ${data.riskLevel}`);
            console.log(`\nAnalysis Breakdown:`);
            console.log(`  -> Graph Risk    : ${data.analysis.graph.riskScore}`);
            console.log(`  -> Behavior Risk : ${data.analysis.behavior.behaviorRiskScore}`);
            console.log(`  -> Pattern Risk  : ${data.analysis.patterns.patternRiskScore}`);
            console.log(`  -> Threat Risk   : ${data.analysis.threats.threatRiskScore}`);
            console.log(`  -> Velocity Risk : ${data.analysis.velocity.velocityRiskScore}`);

            console.log(`\nDetected Anomalies & Threats:`);
            if (data.analysis.patterns.dustingDetected) console.log(`  ⚠️ Dusting Attack Detected`);
            if (data.analysis.patterns.structuringDetected) console.log(`  ⚠️ Structuring/Smurfing Detected`);
            if (data.analysis.velocity.burstDetected) console.log(`  ⚠️ High Transaction Velocity (Burst)`);
            if (data.analysis.threats.threatMatches.length > 0) {
                console.log(`  🚨 Threat Intel Matches: ${data.analysis.threats.threatMatches.join(', ')}`);
            }
            if (data.analysis.graph.suspiciousNodes.length > 0) {
                console.log(`  🚨 Malicious Graph Nodes: ${data.analysis.graph.suspiciousNodes.join(', ')}`);
            }

            console.log("\n.........................................");
        } catch (error) {
            console.error(`Error testing ${test.name}:`, error.message);
        }
    }
}

runTests();
