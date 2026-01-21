import api from '../api/axios';

const merchantService = {
    createMerchant: async (merchantData) => {
        const response = await api.post('/merchant/create', merchantData);
        return response.data;
    },

    getMerchantStatus: async () => {
        const response = await api.get('/merchant/status');
        return response.data;
    }
};

export default merchantService;
