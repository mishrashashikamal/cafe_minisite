const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

class ApiClient {
    constructor() {
        this.baseURL = API_BASE_URL;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            credentials: 'include',
            ...options,
        };

        if (config.body && typeof config.body === 'object') {
            config.body = JSON.stringify(config.body);
        }

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || `HTTP error! status: ${response.status}`);
            }

            return data;
        } catch (error) {
            throw new Error(error.message || 'Network error occurred');
        }
    }

    get(endpoint, params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const url = queryString ? `${endpoint}?${queryString}` : endpoint;
        return this.request(url, { method: 'GET' });
    }

    post(endpoint, data = {}) {
        return this.request(endpoint, {
            method: 'POST',
            body: data,
        });
    }

    put(endpoint, data = {}) {
        return this.request(endpoint, {
            method: 'PUT',
            body: data,
        });
    }

    delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }
}

const apiClient = new ApiClient();

export const cafeApi = {
    getCafeDetails: (cafeId) =>
        apiClient.get(`/api/v1/universal-user/cafe-details/${cafeId}`),

    getCafeMenu: (cafeId) =>
        apiClient.get(`/api/v1/universal-user/cafe-menu/${cafeId}`),
};

export const authApi = {
    sendOtp: (data) =>
        apiClient.post('/api/v1/universal-user/send-otp', data),

    verifyOtp: (data, cafeId, table) =>
        apiClient.post(`/api/v1/universal-user/verify-otp?cafeId=${cafeId}&table=${table}`, data),
};

export const orderApi = {
    createOrder: (cafeId, data) =>
        apiClient.post(`/api/v1/universal-user/create-order/${cafeId}`, data),

    getOrders: (cafeId, params = {}) =>
        apiClient.get(`/api/v1/universal-user/orders/${cafeId}`, params),
};

export default apiClient;
