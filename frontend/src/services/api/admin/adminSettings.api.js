import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminSettings');

export const getAdminSettings = () => api.get('/settings');
export const updateAdminSettings = (data) => api.put('/settings', data);
export const resetAdminSettings = () => api.put('/settings', {});

export const getAdminRoles = () => api.get('/admin/roles');
export const createAdminRole = (data) => api.post('/admin/roles', data);
export const updateAdminRole = (id, data) => api.patch(`/admin/roles/${id}`, data);
export const deleteAdminRole = (id) => api.delete(`/admin/roles/${id}`);

export const getAdminIntegrations = () => api.get('/admin/integrations');
export const createAdminIntegration = (data) => api.post('/admin/integrations', data);
export const updateAdminIntegration = (id, data) => api.patch(`/admin/integrations/${id}`, data);
export const deleteAdminIntegration = (id) => api.delete(`/admin/integrations/${id}`);
