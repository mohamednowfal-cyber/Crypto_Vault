const { Alchemy } = require('alchemy-sdk');
const config = require('../config/alchemyConfig');

const alchemy = new Alchemy(config);

const getBalances = async (address) => {
    try {
        const balances = await alchemy.core.getTokenBalances(address);
        return balances;
    } catch (error) {
        throw new Error('Alchemy getBalances error: ' + error.message);
    }
};

const getTransactions = async (address) => {
    try {
        const transactions = await alchemy.core.getAssetTransfers({
            fromBlock: "0x0",
            fromAddress: address,
            category: ["external", "internal", "erc20", "erc721", "erc1155"],
        });
        return transactions;
    } catch (error) {
        throw new Error('Alchemy getTransactions error: ' + error.message);
    }
};

module.exports = {
    getBalances,
    getTransactions
};
