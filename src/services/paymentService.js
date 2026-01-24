import api from '../api/axios';

const paymentService = {
    // Create single/one-time payment invoice
    createSingleInvoice: async (data) => {
        const response = await api.post('/payments/single', data);
        return response.data;
    },

    // Create installment invoice
    createInstalmentInvoice: async (data) => {
        const response = await api.post('/payments/invoice/instalment', data);
        return response.data;
    },

    // Create subscription invoice
    createSubscriptionInvoice: async (data) => {
        const response = await api.post('/payments/invoice/subscription', data);
        return response.data;
    },

    // Manual direct debit collection
    collectDirectDebit: async (data) => {
        const response = await api.post('/payments/collect', data);
        return response.data;
    },

    // Get all payments
    getPayments: async () => {
        const response = await api.get('/payments');
        return response.data;
    },

    // Get payment by ID
    getPaymentById: async (paymentId) => {
        const response = await api.get(`/payments/${paymentId}`);
        return response.data;
    },

    // Get customer mandates
    getMandates: async (customerRef) => {
        const response = await api.get('/payments/mandates', {
            params: { customer_ref: customerRef }
        });
        return response.data;
    },

    // Send payment reminder
    sendReminder: async (invoiceId) => {
        const response = await api.post(`/payments/reminder/${invoiceId}`);
        return response.data;
    },

    // Account lookup/verification
    lookupAccount: async (accountNumber, bankCode) => {
        const response = await api.post('/payments/lookup', {
            account_number: accountNumber,
            bank_code: bankCode
        });
        return response.data;
    },

    // Get list of supported banks
    getBanks: async () => {
        const response = await api.post('/payments/banks');
        return response.data;
    }
};

export default paymentService;
