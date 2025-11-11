import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// KYC API endpoints
export const kycApi = {
  // Submit new KYC form
  submit: (data) => apiClient.post('/kyc/submit', data),
};

export default apiClient;
