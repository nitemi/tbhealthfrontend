import api from '../api/axios';

const dashboardService = {
    // Get dashboard statistics
    getStats: async () => {
        const response = await api.get('/dashboard/stats');
        return response.data;
    },

    // Legacy method (kept for backward compatibility)
    getSummary: async () => {
        const response = await api.get('/dashboard/summary');
        return response.data;
    },

    // Get recent activity feed
    getActivity: async () => {
        const response = await api.get('/dashboard/activity');
        return response.data;
    },

    // Get revenue report with date filters
    getRevenueReport: async (from, to) => {
        const response = await api.get(`/reports/revenue`, {
            params: { from, to }
        });
        return response.data;
    }
};

export default dashboardService;
