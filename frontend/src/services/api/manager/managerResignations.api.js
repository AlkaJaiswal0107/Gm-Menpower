import { createModuleApi } from '../moduleClient';

const api = createModuleApi('managerResignations');

export const getManagerResignations = () => api.get('/hr/exits');
export const reviewManagerResignation = (id, data) => api.patch(`/hr/exits/${id}`, data);
