const axios = require('axios');
require('dotenv').config({ path: '../.env' });

const getAccountStats = async (address) => {
    try {
        const response = await axios.get('https://api.etherscan.io/api', {
            params: {
                module: 'account',
                action: 'txlist',
                address: address,
                startblock: 0,
                endblock: 99999999,
                page: 1,
                offset: 1000,
                sort: 'desc',
                apikey: process.env.ETHERSCAN_API_KEY
            }
        });
        return response.data;
    } catch (error) {
        throw new Error('Etherscan getAccountStats error: ' + error.message);
    }
};

module.exports = {
    getAccountStats
};
