// apiConfig.js
const API_CONFIG = {
    DOMAIN: 'http://localhost',
    PORT: '8081',
    getBaseUrl() {
        return `${this.DOMAIN}:${this.PORT}`;
    }
};

export default API_CONFIG;



