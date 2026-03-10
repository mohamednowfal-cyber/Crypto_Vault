const { Network } = require('alchemy-sdk');
require('dotenv').config({ path: '../.env' });

const config = {
    apiKey: process.env.ALCHEMY_API_KEY,
    network: Network.ETH_MAINNET,
};

module.exports = config;
