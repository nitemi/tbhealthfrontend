import api from '../api/axios';

const paymentService = {
    createSingleInvoice: async (data) => {
        const response = await api.post('/payments/invoice/single', data);
        return response.data;
    },

    createInstalmentInvoice: async (data) => {
        const response = await api.post('/payments/invoice/instalment', data);
        return response.data;
    },

    createSubscriptionInvoice: async (data) => {
        const response = await api.post('/payments/invoice/subscription', data);
        return response.data;
    },

    collectDirectDebit: async (data) => {
        const response = await api.post('/payments/collect', data);
        return response.data;
    },

    getPayments: async () => {
        const response = await api.get('/payments');
        return response.data;
    },

    getPaymentById: async (paymentId) => {
        const response = await api.get(`/payments/${paymentId}`);
        return response.data;
    }
};

export default paymentService;
