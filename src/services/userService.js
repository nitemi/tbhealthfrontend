import api from '../api/axios';

const userService = {
    createStaff: async (staffData) => {
        const response = await api.post('/users', staffData);
        return response.data;
    },

    getStaffList: async () => {
        const response = await api.get('/users');
        return response.data;
    },

    getRoles: async () => {
        const response = await api.get('/roles');
        return response.data;
    },

    createRole: async (roleData) => {
        const response = await api.post('/roles', roleData);
        return response.data;
    },

    assignRole: async (assignmentData) => {
        const response = await api.post('/roles/assign', assignmentData);
        return response.data;
    }
};

export default userService;
