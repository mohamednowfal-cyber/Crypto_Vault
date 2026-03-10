const { pool } = require('./server/config/db');
async function run() {
    try {
        const res = await pool.query('SELECT DISTINCT wallet_address FROM wallet_transactions');
        console.log("DB Addresses: ", res.rows);
    } catch (e) {
        console.error(e);
    } finally {
        pool.end();
    }
}
run();
