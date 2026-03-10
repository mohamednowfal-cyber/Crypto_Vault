const { Pool } = require('pg');
require('dotenv').config({ path: '../.env' });

const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'postgres',
    password: process.env.DB_PASSWORD || 'harsha@719007',
    port: process.env.DB_PORT || 5432,
});

pool.on('error', (err) => {
    console.warn('PostgreSQL Database Error:', err.message);
});

module.exports = {
    query: (text, params) => pool.query(text, params),
    pool
};
