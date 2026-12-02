import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminCompliance');

export const getAdminCompliance = () => api.get('/admin/policies');
export const createAdminCompliance = (data) => api.post('/admin/policies', data);
export const updateAdminCompliance = (id, data) => api.patch(`/admin/policies/${id}`, data);
export const deleteAdminCompliance = (id) => api.delete(`/admin/policies/${id}`);
export const archiveAdminCompliance = (id) => api.patch(`/admin/policies/${id}`, { status: 'Archived' });
export const resolveAdminCompliance = (id) => api.patch(`/admin/policies/${id}`, { status: 'Resolved' });
