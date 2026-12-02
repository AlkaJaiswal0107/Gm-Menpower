import { createModuleApi } from '../moduleClient';

const api = createModuleApi('hrOnboarding');

export const getHrOnboarding = () => api.get('/hr/onboarding');
export const createHrOnboarding = (data) => api.post('/hr/onboarding', data);
export const updateHrOnboarding = (id, data) => api.patch(`/hr/onboarding/${id}`, data);
export const deleteHrOnboarding = (id) => api.delete(`/hr/onboarding/${id}`);
