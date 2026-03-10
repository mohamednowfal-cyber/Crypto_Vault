// Mock data to categorize wallets
const knownMixers = ['0xmixer123...', 'tornadoCashAddress'];
const knownExchanges = ['0xbinance123...', '0xkraken456...'];

const evaluateContext = (transactions) => {
    try {
        let riskScore = 0;

        transactions.forEach(tx => {
            const val = parseFloat(tx.value) || 0;
            const to = tx.to ? tx.to.toLowerCase() : '';

            const isMixer = knownMixers.includes(to);
            const isExchange = knownExchanges.includes(to);
            const isUnknown = !isMixer && !isExchange;

            const isLargeTransfer = val > 50000; // Arbitrary threshold

            // Night between 1 AM and 5 AM
            let isLateNight = false;
            if (tx.timeStamp) {
                const hour = new Date(tx.timeStamp * 1000).getHours();
                if (hour >= 1 && hour <= 5) isLateNight = true;
            }

            // Rules evaluation
            if (isLargeTransfer) {
                if (isMixer || (isMixer && isLateNight)) {
                    riskScore += 90; // HIGH
                } else if (isUnknown) {
                    riskScore += 30; // MEDIUM
                } else if (isExchange) {
                    riskScore += 5; // LOW
                }
            }
        });

        // Normalize
        return {
            contextualRiskScore: Math.min(riskScore, 100)
        };
    } catch (error) {
        console.error('contextualAnalyzer error:', error.message);
        return { contextualRiskScore: 0 };
    }
};

module.exports = {
    evaluateContext
};
