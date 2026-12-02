import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminUsers');

export const getAdminUsers = () => api.get('/admin/users');
export const createAdminUser = (data) => api.post('/admin/users', data);
export const updateAdminUser = (id, data) => api.patch(`/admin/users/${id}`, data);
export const deleteAdminUser = (id) => api.delete(`/admin/users/${id}`);
export const toggleAdminUserActive = (id) => api.post(`/admin/users/${id}/toggle-active`);
export const changeAdminUserRole = (id, data) => api.patch(`/admin/users/${id}`, data);
export const revokeAdminUserRole = (id) => api.patch(`/admin/users/${id}`, { role: 'EMPLOYEE' });
