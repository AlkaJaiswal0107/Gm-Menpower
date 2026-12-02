import { createModuleApi } from '../moduleClient';

const api = createModuleApi('hrDashboard');

export const getHrEmployees = () => api.get('/admin/users');
export const createHrEmployee = (data) => api.post('/admin/users', { ...data, role: 'EMPLOYEE' });
export const toggleHrEmployeeActive = (id) => api.post(`/admin/users/${id}/toggle-active`);
