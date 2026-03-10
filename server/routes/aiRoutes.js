const express = require('express');
const router = express.Router();
const { generateChatResponse } = require('../services/aiService');

router.post('/chat', async (req, res) => {
    try {
        const { message, history } = req.body;

        if (!message) {
            return res.status(400).json({ success: false, message: 'Message is required' });
        }
        // Logic-based chatbot doesn't strictly need history, but we keep the structure
        const formattedHistory = history || [];

        const responseText = await generateChatResponse(message, formattedHistory);

        res.json({
            success: true,
            response: responseText
        });

    } catch (error) {
        console.error("Chatbot Controller Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
