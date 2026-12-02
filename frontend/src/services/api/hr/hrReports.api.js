import { createModuleApi } from '../moduleClient';

const api = createModuleApi('hrReports');

export const getHrReports = () => api.get('/admin/reports/data');
