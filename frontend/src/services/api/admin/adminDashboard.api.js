import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminDashboard');

export const getAdminDashboard = () => api.get('/admin/stats');
