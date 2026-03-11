const express = require('express');
const router = express.Router();

/**
 * Institutional Login Route
 * This is a mocked implementation for the Institutional Access Portal.
 * In a production environment, this would verify against a hashed password in a database.
 */
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Mock verification for the Institutional Demo
        // Email: official@cryptorisk.ai
        // Password: SecureGuardian2026!
        const isValidOfficial =
            (email === 'official@cryptorisk.ai' || email === 'admin@institution.com') &&
            password === 'SecureGuardian2026!';

        if (isValidOfficial) {
            return res.json({
                success: true,
                message: 'Institutional access granted.',
                user: {
                    name: 'Official Monitor',
                    role: 'Institutional Analyzer',
                    institution: 'Global Security Firm',
                    lastLogin: new Date().toISOString()
                }
            });
        } else {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials or unauthorized institutional access.'
            });
        }
    } catch (error) {
        console.error('Auth Route Error:', error);
        res.status(500).json({ success: false, message: 'Internal security portal error.' });
    }
});

module.exports = router;
