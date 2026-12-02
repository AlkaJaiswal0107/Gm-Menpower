import { createModuleApi } from '../moduleClient';

const api = createModuleApi('managerTeam');

export const getManagerTeam = () => api.get('/manager/team');
export const addManagerTeamMember = (data) => api.post('/admin/users', data);
