import api from '../api/axios';

const hospitalService = {
    getProfile: async () => {
        const response = await api.get('/hospitals/profile');
        return response.data;
    },

    updateProfile: async (profileData) => {
        const response = await api.put('/hospitals/profile', profileData);
        return response.data;
    }
};

export default hospitalService;
