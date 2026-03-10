const express = require('express');
const router = express.Router();
const riskController = require('../controllers/riskController');

router.post('/analyze', riskController.analyzeWallet);

module.exports = router;
