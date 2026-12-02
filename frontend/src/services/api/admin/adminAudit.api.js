import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminAudit');

export const getAdminAudit = () => api.get('/admin/audit-logs');
