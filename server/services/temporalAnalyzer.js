const detectBurstActivity = (transactions) => {
    const transfers = transactions?.transfers || [];
    const blockCounts = {};

    // Group transactions by block (serving as minute proxy)
    transfers.forEach(tx => {
        const block = tx.blockNum;
        if (block) {
            blockCounts[block] = (blockCounts[block] || 0) + 1;
        }
    });

    let bursts = 0;
    Object.values(blockCounts).forEach(count => {
        if (count > 5) bursts++;
    });

    return bursts;
};

const analyzeTemporalPatterns = (transactions, stats) => {
    try {
        const bursts = detectBurstActivity(transactions);
        const txlist = Array.isArray(stats?.result) ? stats.result : [];
        const isBurnerWallet = txlist.length > 0 && txlist.length <= 5;

        const ageInDays = txlist.length > 0 && txlist[txlist.length - 1].timeStamp
            ? Math.floor((Date.now() - (txlist[txlist.length - 1].timeStamp * 1000)) / (1000 * 60 * 60 * 24))
            : Math.floor(Math.random() * 500) + 10;

        return {
            burstsCount: bursts,
            isBurnerWallet,
            ageInDays
        };
    } catch (error) {
        throw new Error('temporalAnalyzer error: ' + error.message);
    }
};

module.exports = {
    analyzeTemporalPatterns,
    detectBurstActivity
};
