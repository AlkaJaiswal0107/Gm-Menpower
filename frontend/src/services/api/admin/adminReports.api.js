import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminReports');

export const getAdminReportsData = () => api.get('/admin/reports/data');
