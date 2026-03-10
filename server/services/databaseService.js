const db = require('../config/db');

const getWalletTransactions = async (walletAddress) => {
    try {
        const result = await db.query(
            'SELECT * FROM wallet_transactions WHERE LOWER(wallet_address) = LOWER($1) OR LOWER(to_address) = LOWER($1) ORDER BY timestamp ASC',
            [walletAddress]
        );
        return result.rows;
    } catch (error) {
        console.error('getWalletTransactions DB Error:', error.message);
        return [];
    }
};

const getFlaggedWallets = async () => {
    try {
        const result = await db.query('SELECT * FROM flagged_wallets');
        return result.rows;
    } catch (error) {
        console.error('getFlaggedWallets DB Error:', error.message);
        return [];
    }
};

const getBehaviorProfile = async (walletAddress) => {
    try {
        const result = await db.query(
            'SELECT * FROM wallet_behavior_profiles WHERE LOWER(wallet_address) = LOWER($1)',
            [walletAddress]
        );
        return result.rows.length > 0 ? result.rows[0] : null;
    } catch (error) {
        console.error('getBehaviorProfile DB Error:', error.message);
        return null;
    }
};

const getSpamPatterns = async () => {
    try {
        const result = await db.query('SELECT * FROM spam_patterns');
        return result.rows;
    } catch (error) {
        console.error('getSpamPatterns DB Error:', error.message);
        return [];
    }
};

module.exports = {
    getWalletTransactions,
    getFlaggedWallets,
    getBehaviorProfile,
    getSpamPatterns
};
