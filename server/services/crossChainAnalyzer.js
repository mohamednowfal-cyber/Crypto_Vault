const analyzeCrossChain = (transactions) => {
    try {
        // Build a map tracking interactions: { peerWallet: Set(Chains) }
        const peerChains = {};
        let crossChainInteractions = 0;
        const suspiciousChains = new Set();

        transactions.forEach(tx => {
            // Assume the dataset parser provided a `chain` field. E.g., 'ETH', 'Polygon', 'BSC'
            // If missing, default to ETH
            const chain = tx.chain || 'ETH';
            const peer = tx.to ? tx.to.toLowerCase() : (tx.from ? tx.from.toLowerCase() : null);

            if (peer) {
                if (!peerChains[peer]) {
                    peerChains[peer] = new Set();
                }
                peerChains[peer].add(chain);
            }
        });

        // Evaluate if identical wallets are interacted across multiple chains
        Object.keys(peerChains).forEach(peer => {
            const chains = peerChains[peer];
            if (chains.size > 1) {
                crossChainInteractions++;
                chains.forEach(c => suspiciousChains.add(c));
            }
        });

        let riskScore = 0;
        if (crossChainInteractions > 0) riskScore += 40;
        if (crossChainInteractions > 5) riskScore += 40; // Escalating modifier if huge bridging

        return {
            crossChainInteractions,
            suspiciousChains: Array.from(suspiciousChains),
            riskScore: Math.min(riskScore, 100)
        };
    } catch (error) {
        console.error('crossChainAnalyzer error:', error.message);
        return { crossChainInteractions: 0, suspiciousChains: [], riskScore: 0 };
    }
};

module.exports = {
    analyzeCrossChain
};
