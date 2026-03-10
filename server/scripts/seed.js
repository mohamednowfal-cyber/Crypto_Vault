const { pool } = require('../config/db');

async function seed() {
    try {
        console.log('Database connected. Creating tables and clearing old data...');

        await pool.query(`
            DROP TABLE IF EXISTS transactions;
            DROP TABLE IF EXISTS assets;
            DROP TABLE IF EXISTS wallets;

            CREATE TABLE wallets (
                address VARCHAR(255) PRIMARY KEY,
                label VARCHAR(50) -- 'legitimate', 'spam', 'mixer'
            );

            CREATE TABLE assets (
                symbol VARCHAR(50) PRIMARY KEY,
                risk_score INT,
                color VARCHAR(20)
            );

            CREATE TABLE transactions (
                id SERIAL PRIMARY KEY,
                from_wallet VARCHAR(255) REFERENCES wallets(address),
                to_wallet VARCHAR(255) REFERENCES wallets(address),
                asset_symbol VARCHAR(50) REFERENCES assets(symbol),
                amount DECIMAL,
                timestamp BIGINT,
                chain VARCHAR(50)
            );
        `);

        console.log('Tables created successfully. Seeding assets...');

        await pool.query(`
            INSERT INTO assets (symbol, risk_score, color) VALUES 
            ('USDC', 5, '#10b981'),      -- Safe
            ('WETH', 10, '#3b82f6'),     -- Safe
            ('LINK', 20, '#6366f1'),     -- Medium
            ('SHIB', 50, '#f59e0b'),     -- High
            ('PEPE', 90, '#ef4444'),     -- Very High
            ('SPAMTOKEN', 100, '#ff0000'); -- Spam/Scam Token
        `);

        console.log('Seeding simulated wallets...');

        await pool.query(`
            INSERT INTO wallets (address, label) VALUES
            ('0xSafeBank', 'legitimate'),
            ('0xAlice', 'legitimate'),
            ('0xBob', 'legitimate'),
            
            ('0xScammer', 'spam'),
            ('0xSpamBot1', 'spam'),
            ('0xSpamBot2', 'spam'),
            ('0xmixer123...', 'mixer');
        `);

        console.log('Seeding targeted transactions for Graph and Logic testing...');

        // Base time: near current
        const d = new Date();
        d.setHours(3, 0, 0, 0); // Night time to trigger Contextual Analytics Night Time Warning
        const tNight = Math.floor(d.getTime() / 1000);
        const tNormal = tNight - 43200; // 12 hours earlier

        // LEGITIMATE GRAPH: Alice uses USDC and WETH cleanly
        await pool.query(`
            INSERT INTO transactions (from_wallet, to_wallet, asset_symbol, amount, timestamp, chain) VALUES
            ('0xSafeBank', '0xAlice', 'USDC', 5000, ${tNormal}, 'ETH'),
            ('0xAlice', '0xBob', 'WETH', 1.5, ${tNormal + 3600}, 'ETH'),
            ('0xBob', '0xAlice', 'USDC', 100, ${tNormal + 7200}, 'ETH');
        `);

        // SPAM / RISKY GRAPH: Scammer distributes SPAMTOKEN and PEPE to bots, uses Mixer
        await pool.query(`
            INSERT INTO transactions (from_wallet, to_wallet, asset_symbol, amount, timestamp, chain) VALUES
            ('0xScammer', '0xSpamBot1', 'SPAMTOKEN', 100000, ${tNormal}, 'BSC'),
            ('0xScammer', '0xSpamBot2', 'SPAMTOKEN', 100000, ${tNormal + 10}, 'BSC'),
            
            -- Small frequent transactions to identical wallets (Dusting)
            ('0xSpamBot1', '0xBob', 'SPAMTOKEN', 0.1, ${tNormal + 100}, 'BSC'), 
            ('0xSpamBot1', '0xBob', 'SPAMTOKEN', 0.1, ${tNormal + 101}, 'BSC'), 
            ('0xSpamBot1', '0xBob', 'SPAMTOKEN', 0.1, ${tNormal + 102}, 'BSC'), 
            ('0xSpamBot1', '0xBob', 'SPAMTOKEN', 0.1, ${tNormal + 103}, 'BSC'), 
            ('0xSpamBot1', '0xBob', 'SPAMTOKEN', 0.1, ${tNormal + 104}, 'BSC'), 
            
            -- High Value Night time Mixer Interaction
            ('0xScammer', '0xmixer123...', 'WETH', 55000, ${tNight + 3600}, 'ETH'); 
        `);

        console.log('Database seeded successfully. The Backend can now fetch dynamic DB graphs.');
        process.exit(0);
    } catch (e) {
        console.error('Seed Error. Please ensure PostgreSQL is running and credentials are valid:', e.message);
        process.exit(1);
    }
}

seed();
