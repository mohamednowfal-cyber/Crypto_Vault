const OpenAI = require("openai");
const dotenv = require("dotenv");
dotenv.config({ path: '../.env' });

async function testOpenAI() {
    const openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
    });

    try {
        console.log("Testing OpenAI with key starting with:", process.env.OPENAI_API_KEY.substring(0, 10));
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: "hi" }],
        });
        console.log("Response:", completion.choices[0].message.content);
    } catch (error) {
        console.error("OpenAI Error:", error.status, error.message);
        if (error.response) {
            console.error("Data:", error.response.data);
        }
    }
}

testOpenAI();
