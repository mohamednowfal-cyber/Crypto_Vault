const axios = require('axios');

const ETHERSCAN_BASE_URL = 'https://api.etherscan.io/api';

/**
 * Get basic account stats or verification status (example)
 * @param {string} address 
 */
const getAccountStats = async (address) => {
    try {
        const response = await axios.get(ETHERSCAN_BASE_URL, {
            params: {
                module: 'account',
                action: 'txlist',
                address: address,
                startblock: 0,
                endblock: 99999999,
                page: 1,
                offset: 10,
                sort: 'desc',
                apikey: process.env.ETHERSCAN_API_KEY
            }
        });
        return response.data;
    } catch (error) {
        console.error('Etherscan API Error:', error);
        throw error;
    }
};

module.exports = {
    getAccountStats
};
