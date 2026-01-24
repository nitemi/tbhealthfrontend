import api from '../api/axios';

const superAdminService = {
    // Get global platform summary
    getSummary: async () => {
        const response = await api.get('/superadmin/summary');
        return response.data;
    },

    // Get all hospitals
    getHospitals: async () => {
        const response = await api.get('/superadmin/hospitals');
        return response.data;
    },

    // Update hospital status (Approve/Reject/Suspend)
    updateHospitalStatus: async (hospitalId, statusData) => {
        const response = await api.put(`/superadmin/hospitals/${hospitalId}/status`, statusData);
        return response.data;
    },

    // Get global transactions
    getTransactions: async () => {
        const response = await api.get('/superadmin/transactions');
        return response.data;
    },

    // Get platform rules
    getRules: async () => {
        const response = await api.get('/superadmin/rules');
        return response.data;
    },

    // Update platform rules
    updateRules: async (rulesData) => {
        const response = await api.put('/superadmin/rules', rulesData);
        return response.data;
    },

    // Get revenue analytics
    getRevenue: async () => {
        const response = await api.get('/superadmin/revenue');
        return response.data;
    },

    // Get system logs
    getLogs: async () => {
        const response = await api.get('/superadmin/logs');
        return response.data;
    }
};

export default superAdminService;
