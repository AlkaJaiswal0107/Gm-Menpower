import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminLocations');

export const getAdminLocations = () => api.get('/admin/locations');
export const createAdminLocation = (data) => api.post('/admin/locations', data);
export const updateAdminLocation = (id, data) => api.patch(`/admin/locations/${id}`, data);
export const deleteAdminLocation = (id) => api.delete(`/admin/locations/${id}`);
