const analyzeTransactionBehavior = (transactions) => {
    try {
        const transfers = transactions?.transfers || [];
        const totalTransactions = transfers.length;

        let totalValue = 0;
        let largestTransfer = 0;

        transfers.forEach(tx => {
            const val = tx.value || 0;
            totalValue += val;
            if (val > largestTransfer) {
                largestTransfer = val;
            }
        });

        const averageTransactionValue = totalTransactions > 0 ? totalValue / totalTransactions : 0;
        const transactionFrequency = totalTransactions > 50 ? 'High' : (totalTransactions > 10 ? 'Medium' : 'Low');

        // Detect abnormal patterns
        const unusuallyLargeTransfers = transfers.filter(tx => (tx.value || 0) > averageTransactionValue * 5).length;

        return {
            totalTransactions,
            averageTransactionValue,
            largestTransfer,
            transactionFrequency,
            unusuallyLargeTransfers,
            frequency: transactionFrequency // Exposing for frontend compatibility
        };
    } catch (error) {
        throw new Error('transactionAnalyzer error: ' + error.message);
    }
};

module.exports = {
    analyzeTransactionBehavior
};
