import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const analyzeWallet = async (address, mode = 'normal') => {
    try {
        const response = await api.post('/wallet/analyze', { walletAddress: address, mode });
        return response.data;
    } catch (error) {
        console.error('API Error:', error.response?.data || error.message);
        throw error;
    }
};

export const chatWithAI = async (message, history) => {
    try {
        const response = await api.post('/ai/chat', { message, history });
        return response.data;
    } catch (error) {
        console.error('Chat AI Error:', error.response?.data || error.message);
        throw error;
    }
};

export const getHealth = async () => {
    try {
        const response = await api.get('/health');
        return response.data;
    } catch (error) {
        console.error('Health Check Error:', error);
        throw error;
    }
};
