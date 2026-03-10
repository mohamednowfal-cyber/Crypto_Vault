const express = require('express');
const router = express.Router();
const { generateChatResponse } = require('../services/aiService');

router.post('/chat', async (req, res) => {
    try {
        const { message, history } = req.body;

        if (!message) {
            return res.status(400).json({ success: false, message: 'Message is required' });
        }

        // Map frontend history to Gemini history format
        // Gemini expects: { role: "user" | "model", parts: [{ text: "..." }] }
        const formattedHistory = [];
        if (history && Array.isArray(history)) {
            let foundUser = false;
            history.forEach(msg => {
                if (msg.type === 'user') {
                    foundUser = true;
                }

                if (foundUser && (msg.type === 'user' || msg.type === 'bot')) {
                    formattedHistory.push({
                        role: msg.type === 'user' ? 'user' : 'model',
                        parts: [{ text: msg.text }]
                    });
                }
            });
        }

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
