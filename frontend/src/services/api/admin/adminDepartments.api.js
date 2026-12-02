import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminDepartments');

export const getAdminDepartments = () => api.get('/admin/departments');
export const createAdminDepartment = (data) => api.post('/admin/departments', data);
export const updateAdminDepartment = (id, data) => api.patch(`/admin/departments/${id}`, data);
export const deleteAdminDepartment = (id) => api.delete(`/admin/departments/${id}`);
