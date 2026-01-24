import api from '../api/axios';

const merchantService = {
    createMerchant: async (merchantData) => {
        const response = await api.post('/merchant/create', merchantData);
        return response.data;
    },

    getMerchantStatus: async () => {
        const response = await api.get('/merchant/status');
        return response.data;
    },

    // Get merchant billing rules
    getRules: async () => {
        const response = await api.get('/merchant/rules');
        return response.data;
    },

    // Update merchant billing rules
    updateRules: async (rulesData) => {
        const response = await api.put('/merchant/rules', rulesData);
        return response.data;
    }
};

export default merchantService;
