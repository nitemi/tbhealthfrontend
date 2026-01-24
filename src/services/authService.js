import api from '../api/axios';

const authService = {
    // Hospital registration - consolidated endpoint (public, no auth required)
    hospitalSetup: async (registrationData) => {
        const response = await api.post('/auth/hospital-setup', registrationData);
        return response.data;
    },

    // Login and store JWT token
    login: async (credentials) => {
        const response = await api.post('/auth/login', credentials);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            if (response.data.user) {
                localStorage.setItem('user', JSON.stringify(response.data.user));
            }
        }
        return response.data;
    },

    // Get current user profile
    getMe: async () => {
        const response = await api.get('/auth/me');
        return response.data;
    },

    // Logout and clear session
    logout: async () => {
        await api.post('/auth/logout');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    // Email confirmation
    confirmEmail: async (data) => {
        const response = await api.post('/auth/confirm-email', data);
        return response.data;
    },

    // Forgot password - request reset email
    forgotPassword: async (email) => {
        const response = await api.post('/auth/forgot-password', { email });
        return response.data;
    },

    // Reset password with token
    resetPassword: async (data) => {
        const response = await api.post('/auth/reset-password', data);
        return response.data;
    }
};

export default authService;
