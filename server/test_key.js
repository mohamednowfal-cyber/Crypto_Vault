const { generateChatResponse } = require('./services/aiService');
require('dotenv').config({ path: '../.env' });

async function run() {
    console.log("Current API Key:", process.env.GEMINI_API_KEY ? "Present (Starts with " + process.env.GEMINI_API_KEY.substring(0, 10) + ")" : "Missing");
    try {
        const response = await generateChatResponse("Hello Gemini! Are you working?", []);
        console.log("Gemini Response:", response);
    } catch (e) {
        console.error("Critical Test Failure:", e);
    }
}

run();
