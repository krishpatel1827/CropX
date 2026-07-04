import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';

// Load initial token from localStorage
const token = localStorage.getItem('token') ? localStorage.getItem('token') : null;
const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

// Async Thunks
export const loginUser = createAsyncThunk(
    'auth/login',
    async (credentials, thunkAPI) => {
        try {
            const response = await api.post('/accounts/login/', credentials);
            localStorage.setItem('token', response.data.access);
            localStorage.setItem('user', JSON.stringify(response.data.user));
            return response.data;
        } catch (error) {
            const message = error.response?.data?.detail || error.response?.data || 'Failed to login';
            return thunkAPI.rejectWithValue(message);
        }
    }
);

export const registerUser = createAsyncThunk(
    'auth/register',
    async (userData, thunkAPI) => {
        try {
            const response = await api.post('/accounts/register/', userData);
            return response.data;
        } catch (error) {
            const message = error.response?.data || 'Failed to register';
            return thunkAPI.rejectWithValue(message);
        }
    }
);

export const fetchProfile = createAsyncThunk(
    'auth/fetchProfile',
    async (_, thunkAPI) => {
        try {
            const response = await api.get('/accounts/profile/');
            localStorage.setItem('user', JSON.stringify(response.data));
            return response.data;
        } catch (error) {
            const message = error.response?.data?.detail || 'Failed to fetch profile';
            return thunkAPI.rejectWithValue(message);
        }
    }
);

export const updateProfile = createAsyncThunk(
    'auth/updateProfile',
    async (profileData, thunkAPI) => {
        try {
            const response = await api.put('/accounts/profile/', profileData);
            localStorage.setItem('user', JSON.stringify(response.data));
            return response.data;
        } catch (error) {
            const message = error.response?.data || 'Failed to update profile';
            return thunkAPI.rejectWithValue(message);
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: user,
        token: token,
        isAuthenticated: !!token,
        loading: false,
        error: null,
        registrationSuccess: false,
    },
    reducers: {
        logout: (state) => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.loading = false;
            state.error = null;
        },
        clearError: (state) => {
            state.error = null;
        },
        resetRegistrationSuccess: (state) => {
            state.registrationSuccess = false;
        }
    },
    extraReducers: (builder) => {
        builder
            // Login
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.token = action.payload.access;
                state.user = action.payload.user;
                state.isAuthenticated = true;
                state.error = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Register
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.registrationSuccess = false;
            })
            .addCase(registerUser.fulfilled, (state) => {
                state.loading = false;
                state.registrationSuccess = true;
                state.error = null;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.registrationSuccess = false;
            })

            // Fetch Profile
            .addCase(fetchProfile.fulfilled, (state, action) => {
                state.user = action.payload;
            })

            // Update Profile
            .addCase(updateProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.error = null;
            })
            .addCase(updateProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { logout, clearError, resetRegistrationSuccess } = authSlice.actions;
export default authSlice.reducer;
