import axios from 'axios';
import { logout } from '../store/authSlice';

const api = axios.create({
    baseURL: 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor: attach token if it exists in local storage
api.interceptors.request.use(
    (config) => {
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

// Response Interceptor: handle token expiration or general errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Clear storage and redirect/handle logout if session expired
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            // dispatch(logout());
            // console.log(isAuthenticated);

            // We can also trigger page reload to clear auth state or let Redux slice handle it
        }
        return Promise.reject(error);
    }
);

export default api;
