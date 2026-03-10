const express = require('express');
const router = express.Router();
const { analyzeWallet } = require('../controllers/riskController');

// STEP 9 — API ENDPOINT
router.post('/wallet/analyze', analyzeWallet);

// Legacy/fallback paths to prevent breakage
router.post('/risk/analyze', analyzeWallet);

module.exports = router;
