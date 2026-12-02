import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminBackup');

export const getAdminBackups = () => api.get('/backups');
export const createAdminBackup = (data) => api.post('/backups', data);
export const deleteAdminBackup = (id) => api.delete(`/backups/${id}`);
