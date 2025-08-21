import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      // Handle different HTTP error statuses
      const { status, data } = error.response;
      const errorMessage = data.message || 'An error occurred';
      
      if (status === 401) {
        // Handle unauthorized
        console.error('Unauthorized access');
      } else if (status === 404) {
        // Handle not found
        console.error('Resource not found');
      } else if (status >= 500) {
        // Handle server errors
        console.error('Server error occurred');
      }
      
      return Promise.reject(new Error(errorMessage));
    }
    return Promise.reject(error);
  }
);

export default api;
