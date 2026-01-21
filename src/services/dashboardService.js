import api from '../api/axios';

const dashboardService = {
    getSummary: async () => {
        const response = await api.get('/dashboard/summary');
        return response.data;
    },

    getRevenueReport: async (from, to) => {
        const response = await api.get(`/reports/revenue`, {
            params: { from, to }
        });
        return response.data;
    }
};

export default dashboardService;
