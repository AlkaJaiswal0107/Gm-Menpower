import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminResignations');

export const getAdminResignations = () => api.get('/hr/exits');
export const overrideAdminResignation = (id, data) => api.patch(`/hr/exits/${id}`, data);
