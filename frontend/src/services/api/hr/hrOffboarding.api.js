import { createModuleApi } from '../moduleClient';

const api = createModuleApi('hrOffboarding');

export const getHrOffboarding = () => api.get('/hr/exits');
export const updateHrOffboarding = (id, data) => api.patch(`/hr/exits/${id}`, data);
export const finalizeHrOffboarding = (id) => api.patch(`/hr/exits/${id}`, { status: 'Completed' });
