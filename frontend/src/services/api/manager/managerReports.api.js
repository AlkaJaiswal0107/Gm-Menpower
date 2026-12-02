import { createModuleApi } from '../moduleClient';

const api = createModuleApi('managerReports');

export const getManagerReports = () => api.get('/admin/reports/data');
