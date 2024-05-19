// apiConfig.js
const API_CONFIG = {
    DOMAIN: 'http://localhost',
    PORT: '8081',
    getBaseUrl() {
        return `${this.DOMAIN}:${this.PORT}`;
    }
};

export default API_CONFIG;



import axios from 'axios';

const API_URL = 'https://api.chatgpt.com';
