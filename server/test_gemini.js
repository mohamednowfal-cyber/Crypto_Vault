const { generateChatResponse } = require('./services/aiService');
const dotenv = require('dotenv');
dotenv.config({ path: '../.env' });

async function test() {
    console.log("Testing Gemini with API Key:", process.env.GEMINI_API_KEY ? "Present" : "Missing");
    try {
        const history = [
            { role: "model", parts: [{ text: "Hello, I am CryptoGuard AI." }] }
        ];
        const response = await generateChatResponse("What is your name?", history);
        console.log("Response:", response);
    } catch (e) {
        console.error("Test failed:", e);
    }
}

test();
