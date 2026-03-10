/**
 * CryptoGuard AI Rule-Based Logic Engine
 * This service replaces external AI APIs with local expert knowledge
 */

const KNOWLEDGE_BASE = [
    {
        keywords: ["is this wallet safe", "wallet safe", "check wallet"],
        answer: "### 🛡️ Wallet Safety Verification\n\nTo determine if a wallet is safe, you should look for:\n1.  **Transaction History**: Clean history with no links to known scams or mixers.\n2.  **Safety Score**: A score above 80 on our analyzer indicates a low-risk profile.\n3.  **Entity Association**: Ensure the wallet isn't linked to blacklisted entities or high-risk jurisdictions.\n\nUse our **Wallet Analyzer** tool above to get a real-time risk assessment."
    },
    {
        keywords: ["how do i check wallet risk", "check risk"],
        answer: "### 🔍 Checking Wallet Risk\n\nChecking risk is easy with CryptoGuard:\n1.  **Enter Address**: Paste any public wallet address into our search bar.\n2.  **Analyze Graphs**: Look at the flow of funds in our transaction graph.\n3.  **Review Flags**: Check the 'Risk Indicators' section for any red flags like high-velocity transfers or circular movements."
    },
    {
        keywords: ["what is a mixer wallet", "mixer wallet", "what is a mixer"],
        answer: "### 🌪️ Crypto Mixers\n\nA mixer is a service that blends yours and others' cryptocurrency to obscure the trail back to the fund's original source.\n\n*   **Risk**: While used for privacy, they are the primary tool for money laundering. receiving funds from a mixer is a major red flag that will likely label your wallet as **'High Risk'**."
    },
    {
        keywords: ["what is crypto money laundering", "money laundering"],
        answer: "### 🧼 Money Laundering Explained\n\nCrypto money laundering is the act of hiding the illegal origin of tokens. It usually follows three steps:\n1.  **Placement**: Entering the crypto market.\n2.  **Layering**: Passing through multiple wallets (often 100+) to hide the trail.\n3.  **Integration**: Spending the tokens as 'clean' money.\n\nOur AI models are trained specifically to detect 'Layering' patterns."
    },
    {
        keywords: ["what is a rug pull", "rug pull"],
        answer: "### 🚜 Rug Pulls\n\nA rug pull is a scam where developers abandon a project and run away with investors' funds.\n\n**Always check:**\n*   Is the liquidity locked?\n*   Are the developers anonymous?\n*   Does the contract have a 'mint' function that allows them to create infinite tokens?"
    },
    {
        keywords: ["how do hackers steal crypto", "hackers steal"],
        answer: "### 🕵️ How Crypto is Stolen\n\nHackers use several common methods:\n1.  **Phishing**: Fake websites that steal your seed phrase.\n2.  **Approval Exploits**: Malicious smart contracts that you 'approve' which can then drain your wallet.\n3.  **ClipBoard Malware**: Malware that changes a destination address to the hacker's address when you copy-paste."
    },
    {
        keywords: ["how do i avoid crypto scams", "avoid scams"],
        answer: "### 🛡️ Avoiding Scams\n\n*   **Trust No One**: If it sounds too good to be true (like 'double your BTC' offers), it is a scam.\n*   **Verify Links**: Only use bookmarks for your wallet and exchange sites.\n*   **Use Cold Storage**: Keep your main assets in a hardware wallet (Ledger/Trezor) and only use 'hot' wallets for small, daily trades."
    },
    {
        keywords: ["high wallet risk score mean", "high risk score"],
        answer: "### ⚠️ High Risk Score Meaning\n\nA high risk score (usually 70-100) means the wallet has one or more critical issues:\n*   **Direct Interaction** with sanctioned wallets.\n*   **Bot-like behavior** (high frequency, small amounts).\n*   **Association with mixers** or known fraud schemes.\n\nIt is advisable to avoid sending funds to or interacting with such wallets."
    },
    {
        keywords: ["why is my wallet marked risky", "wallet marked risky"],
        answer: "### ❓ Why a Wallet is Marked Risky\n\nWallets are flagged based on their **chain of associations**.\n\nEven if you haven't done anything wrong, if you received funds from someone who received funds from a hack, your wallet becomes 'tainted'. Our analyzer traces these links up to 5 hops deep to ensure full security transparency."
    },
    {
        keywords: ["what should i check before sending crypto", "check before sending"],
        answer: "### 🚦 Pre-Send Checklist\n\nBefore you hit 'Send', verify these points:\n1.  **The Address**: Double check the first and last 5 characters. \n2.  **The Intent**: Are you sending to someone you know, or a 'giveaway' site? \n3.  **Risk Profile**: Run the recipient's address through our **Analyzer** first to see if it has a history of fraud."
    },
    {
        keywords: ["hello", "hi", "who are you"],
        answer: "### 👋 Welcome to CryptoGuard!\n\nI am your specialized logic-based assistant. I can answer all the questions listed as suggestions in your chat window. What would you like to know about blockchain security today?"
    }
];

const generateChatResponse = async (message, history) => {
    // Simulate thinking delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const query = message.toLowerCase().trim();

    // Check for exact phrases or keyword matches
    const match = KNOWLEDGE_BASE.find(kb =>
        kb.keywords.some(keyword => query.includes(keyword))
    );

    if (match) {
        return match.answer;
    }

    return "### 🔍 Need Help?\n\nI'm specialized in the security questions listed in your suggestions (e.g., *Is this wallet safe?*, *What is a rug pull?*).\n\nPlease try one of those for a detailed, pre-verified security answer!";
};

module.exports = {
    generateChatResponse
};
