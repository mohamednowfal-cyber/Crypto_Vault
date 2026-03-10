const express = require('express');
const app = express();
app.use(express.json());
require('dotenv').config({ path: '../.env' });
const { generateChatResponse } = require('./services/aiService');

app.post('/test', async (req, res) => {
    try {
        console.log("Got request:", req.body);
        const resp = await generateChatResponse(req.body.message, req.body.history);
        console.log("Gemini responded:", resp);
        res.json({ success: true, response: resp });
    } catch (e) {
        console.error("Internal crash:", e);
        res.status(500).json({ success: false, error: e.message });
    }
});

app.listen(5002, () => console.log("Test server on 5002"));
