const { pool } = require('../config/db');

async function initializeDatabase() {
    try {
        console.log('Connecting to PostgreSQL to initialize tables...');

        // STEP 1 — DATABASE SETUP
        await pool.query(`DROP TABLE IF EXISTS wallet_transactions CASCADE;`);
        await pool.query(`DROP TABLE IF EXISTS wallet_behavior_profiles CASCADE;`);
        await pool.query(`DROP TABLE IF EXISTS flagged_wallets CASCADE;`);
        await pool.query(`DROP TABLE IF EXISTS spam_patterns CASCADE;`);

        await pool.query(`
            CREATE TABLE wallet_transactions (
                id SERIAL PRIMARY KEY,
                wallet_address VARCHAR(255),
                to_address VARCHAR(255),
                amount DECIMAL,
                timestamp BIGINT,
                chain VARCHAR(50),
                transaction_type VARCHAR(50)
            );

            CREATE TABLE wallet_behavior_profiles (
                wallet_address VARCHAR(255) PRIMARY KEY,
                avg_transfer DECIMAL,
                avg_tx_per_day DECIMAL,
                typical_hour INT
            );

            CREATE TABLE flagged_wallets (
                address VARCHAR(255) PRIMARY KEY,
                tag VARCHAR(255),
                risk_level VARCHAR(50)
            );

            CREATE TABLE spam_patterns (
                pattern_name VARCHAR(100) PRIMARY KEY,
                description TEXT,
                threshold DECIMAL
            );
        `);

        // STEP 2 — CREATE DUMMY DATA

        await pool.query(`
            INSERT INTO spam_patterns (pattern_name, description, threshold) VALUES
            ('dusting_attack', 'many transfers under value 1', 10),
            ('structuring', 'many small transfers replacing large', 10);
        `);

        await pool.query(`
            INSERT INTO flagged_wallets (address, tag, risk_level) VALUES
            ('0xhacker123', 'phishing wallet', 'HIGH'),
            ('0xmixer456', 'mixer service', 'HIGH'),
            ('0xscam1', 'phishing distributor', 'HIGH'),
            ('0xscam2', 'mixer', 'HIGH');
        `);

        let baseTime = Math.floor(Date.now() / 1000) - 86400 * 5;

        await pool.query(`
            INSERT INTO wallet_behavior_profiles (wallet_address, avg_transfer, avg_tx_per_day, typical_hour) VALUES
            ('0xnormal', 100, 2, 14),
            ('0xspam', 10, 50, 3),
            ('0xlaundering', 50000, 5, 2);
        `);

        // NORMAL wallet transactions
        for (let i = 0; i < 5; i++) {
            await pool.query(`INSERT INTO wallet_transactions (wallet_address, to_address, amount, timestamp, chain, transaction_type) VALUES ('0xnormal', '0xexchangexyz', 100, ${baseTime + i * 86400}, 'ETH', 'transfer');`);
        }

        // SPAM wallet transactions (dusting attack simulation)
        for (let i = 0; i < 15; i++) {
            await pool.query(`INSERT INTO wallet_transactions (wallet_address, to_address, amount, timestamp, chain, transaction_type) VALUES ('0xspam', '0xvictim${i}', 0.1, ${baseTime + i * 60}, 'ETH', 'transfer');`);
        }

        // LAUNDERING wallet transactions (structuring & mixer & high velocity simulation)
        for (let i = 0; i < 25; i++) {
            await pool.query(`INSERT INTO wallet_transactions (wallet_address, to_address, amount, timestamp, chain, transaction_type) VALUES ('0xlaundering', '0xtemp${i}', 500, ${baseTime + i * 2}, 'ETH', 'transfer');`);
        }
        await pool.query(`INSERT INTO wallet_transactions (wallet_address, to_address, amount, timestamp, chain, transaction_type) VALUES ('0xlaundering', '0xmixer456', 50000, ${baseTime + 1000}, 'ETH', 'transfer');`);

        console.log('Database initialized successfully with mock ML patterns.');
        process.exit(0);

    } catch (err) {
        console.error('Error initializing database. Ensure Postgres is running and config/db.js credentials match:', err.message);
        process.exit(1);
    }
}

initializeDatabase();
