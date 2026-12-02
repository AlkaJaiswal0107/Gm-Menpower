import { createModuleApi } from '../moduleClient';

const api = createModuleApi('managerDashboard');

export const getManagerDashboard = () => api.get('/manager/dashboard');
