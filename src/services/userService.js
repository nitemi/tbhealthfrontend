import api from '../api/axios';

const userService = {
    // Create staff user
    createStaff: async (staffData) => {
        const response = await api.post('/users', staffData);
        return response.data;
    },

    // Get all staff
    getStaffList: async () => {
        const response = await api.get('/users');
        return response.data;
    },

    // Get all roles
    getRoles: async () => {
        const response = await api.get('/roles');
        return response.data;
    },

    // Create new role
    createRole: async (roleData) => {
        const response = await api.post('/roles', roleData);
        return response.data;
    },

    // Assign role to user
    assignRole: async (assignmentData) => {
        const response = await api.post('/roles/assign', assignmentData);
        return response.data;
    }
};

export default userService;
