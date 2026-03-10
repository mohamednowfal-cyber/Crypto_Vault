const { Alchemy, Network } = require('alchemy-sdk');

const config = {
    apiKey: process.env.ALCHEMY_API_KEY,
    network: Network.ETH_MAINNET,
};

const alchemy = new Alchemy(config);

/**
 * Get all asset balances for a wallet
 * @param {string} address 
 */
const getBalances = async (address) => {
    try {
        const balances = await alchemy.core.getTokenBalances(address);
        return balances;
    } catch (error) {
        console.error('Alchemy Balances Error:', error);
        throw error;
    }
};

/**
 * Get transaction history
 * @param {string} address 
 */
const getTransactions = async (address) => {
    try {
        const transactions = await alchemy.core.getAssetTransfers({
            fromAddress: address,
            category: ['external', 'internal', 'erc20', 'erc721', 'erc1155'],
        });
        return transactions;
    } catch (error) {
        console.error('Alchemy Transactions Error:', error);
        throw error;
    }
};

module.exports = {
    getBalances,
    getTransactions,
    alchemy
};
