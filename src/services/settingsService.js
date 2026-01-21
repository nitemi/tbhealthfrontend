import api from '../api/axios';

const settingsService = {
    changePassword: async (passwordData) => {
        const response = await api.post('/settings/change-password', passwordData);
        return response.data;
    }
};

export default settingsService;
