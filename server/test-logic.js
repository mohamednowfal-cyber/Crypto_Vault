const axios = require('axios');

const API_URL = 'http://localhost:5000/api/risk/analyze';

async function runTests() {
    console.log('--- STARTING 6-LAYER LOGIC ENGINE TESTS ---\n');

    // -------------------------------------------------------------
    // TEST 1: SAFE BEHAVIOR
    // -------------------------------------------------------------
    const safeTx = [];
    let baseTime = 1672491600; // Normal hour (1 PM)
    for (let i = 0; i < 5; i++) {
        safeTx.push({
            from: "0xSafeUser",
            to: "0xLegitService",
            value: 100, // small value
            timeStamp: baseTime + (i * 86400), // 1 day apart
            chain: "ETH"
        });
    }

    try {
        console.log('Test 1: Normal Safe Wallet');
        const res1 = await axios.post(API_URL, {
            walletAddress: '0xSafeUser',
            transactions: safeTx
        });
        console.log('Risk Level:', res1.data.riskLevel, '| Score:', res1.data.riskScore);
        console.log('Warnings:', res1.data.warnings.length === 0 ? 'None' : res1.data.warnings);
        console.log('\n');
    } catch (e) {
        console.error('Test 1 Failed:', e.message);
    }

    // -------------------------------------------------------------
    // TEST 2: HIGH RISK MULTI-LAYER ATTACK
    // -------------------------------------------------------------
    const riskyTx = [];
    baseTime = 1672542000; // 3:00 AM UTC (NIGHT ACTIVITY)

    // 1. Velocity + Structuring: 25 transactions (burst) within a single minute, small amounts summing > 10000
    for (let i = 0; i < 25; i++) {
        riskyTx.push({
            from: "0xMaliciousUser",
            to: "0xArbitraryReceiver123",
            value: 500, // Structuring < 1000
            timeStamp: baseTime + (i * 2), // Burst
            chain: "ETH"
        });
    }

    // 2. Dusting Attack: 6 tiny transfers
    for (let i = 0; i < 6; i++) {
        riskyTx.push({
            from: "0xMaliciousUser",
            to: "0xVictim" + i,
            value: 0.1, // Dusting < 1
            timeStamp: baseTime + 100,
            chain: "ETH"
        });
    }

    // 3. Contextual Intelligence: Transfer > 50000 to known Mixer at night
    riskyTx.push({
        from: "0xMaliciousUser",
        to: "0xmixer123...", // Known mixer inside contextualAnalyzer.js
        value: 100000, // Large transfer > 50000
        timeStamp: baseTime + 200, // Still night (3 AM)
        chain: "ETH"
    });

    // 4. Graph Analysis & Threat Intel: Direct connection to blacklisted address
    riskyTx.push({
        from: "0xMaliciousUser",
        to: "0x0000000000000000000000000000000000000000", // Blacklisted in flaggedWallets.json
        value: 0,
        timeStamp: baseTime + 250,
        chain: "ETH"
    });

    riskyTx.push({
        from: "0xMaliciousUser",
        to: "0xdeadc0dedeadc0dedeadc0dedeadc0dedeadc0ad", // Flagged in threatIntel.json
        value: 1,
        timeStamp: baseTime + 260,
        chain: "ETH"
    });

    // 5. Cross-chain Risk: Same interacting wallet but on differently tagged chains
    riskyTx.push({
        from: "0xMaliciousUser",
        to: "0xcrosschainPeer",
        value: 5,
        timeStamp: baseTime + 300,
        chain: "ETH"
    });
    riskyTx.push({
        from: "0xMaliciousUser",
        to: "0xcrosschainPeer", // Same peer
        value: 5,
        timeStamp: baseTime + 86400, // Next day
        chain: "Polygon"
    });

    try {
        console.log('Test 2: High Risk Multi-Vector Attack');
        const res2 = await axios.post(API_URL, {
            walletAddress: '0xMaliciousUser',
            transactions: riskyTx
        });

        const data = res2.data;
        console.log('Final Risk Level:', data.riskLevel, '| Score:', data.riskScore);
        console.log('\n--- Layer Breakdown ---');
        console.log('Layer 1 (Graph Risk):', data.graphAnalysis.riskScore, data.graphAnalysis.suspiciousNodes.length ? '=> Caught Blacklisted' : '');
        console.log('Layer 2 (Behavior Anomaly Score):', data.behavioralAnomalies.anomalyScore);
        console.log('Layer 3 (Contextual Score):', data.contextualAnalysis.contextualRiskScore);
        console.log('Layer 4 (Cross-chain Risk):', data.crossChainAnalysis.riskScore);
        console.log('Layer 5 (Threat Intel Risk):', data.threatIntelAnalysis.riskScore);
        console.log('Layer 6 (Velocity Risk):', data.velocityAnalysis.velocityScore);
        console.log('\nWarnings Generated:');
        data.warnings.forEach(w => console.log(' - ' + w));
        console.log('\n');

    } catch (e) {
        console.error('Test 2 Failed:', e.message);
    }

    console.log('--- TESTS COMPLETED ---');
}

runTests();
