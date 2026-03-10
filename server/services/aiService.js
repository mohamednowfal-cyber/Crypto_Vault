const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '../.env' });

const getModel = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;

    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        return genAI.getGenerativeModel({
            model: "gemini-2.0-flash",
            // Use systemInstruction for a cleaner identity setup
            systemInstruction: "You are CryptoGuard AI, an expert blockchain security assistant for the 'CryptoRisk AI (Crypto Vault)' platform. You specialize in explaining concepts about crypto money laundering, smart contract vulnerabilities, rug pulls, dusting attacks, structuring, phishing algorithms, mixer wallets, and how ML or rule-based models detect them. You assess wallet security patterns and explain why a wallet is risky to the user. Keep answers structured, concise, formatting with markdown points. If asked about something unrelated to crypto or security, politely guide the conversation back to crypto security."
        });
    } catch (error) {
        console.error("Gemini Model Initialization Error:", error);
        return null;
    }
};

const generateChatResponse = async (message, history) => {
    try {
        const model = getModel();
        if (!model) {
            return "Please add your GEMINI_API_KEY to the .env file and restart the server to enable AI chat capabilities.";
        }

        const chat = model.startChat({
            history: (history || []).length > 0 ? history : [],
            generationConfig: {
                maxOutputTokens: 1000,
            },
        });

        const result = await chat.sendMessage(message);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini API Error Detail:", error);

        // Handle common API quota/permission errors gracefully
        if (error.message && error.message.includes('429')) {
            return "I'm receiving too many requests right now. Please give me a second to catch my breath and ask again.";
        }

        return `I'm having trouble connecting to my neural network right now (${error.message || 'API error'}). Please try again later or check my API keys!`;
    }
};

module.exports = {
    generateChatResponse
};
