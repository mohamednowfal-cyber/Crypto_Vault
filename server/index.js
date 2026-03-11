require('dotenv').config({ path: '../.env' });
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dns = require('dns');

// Fix for Node fetch failures (IPv6 drops) to Google Gemini API
dns.setDefaultResultOrder('ipv4first');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS
app.use(cors());

// Enable JSON body parsing
app.use(express.json());

// Add request logging using morgan
app.use(morgan('dev'));

// Register routes
const riskRoutes = require('./routes/riskRoutes');
const aiRoutes = require('./routes/aiRoutes');
const authRoutes = require('./routes/authRoutes');

app.use('/api', riskRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'CryptoRisk AI Backend is running' });
});
console.log("Environment variables hot-reloaded successfully.");

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
