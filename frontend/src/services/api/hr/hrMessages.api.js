import { createModuleApi } from '../moduleClient';

const api = createModuleApi('hrMessages');

export const getHrMessages = () => api.get('/hr/tickets');
export const replyHrMessage = (id, data) => api.post(`/hr/tickets/${id}/reply`, data);
export const updateHrMessageStatus = (id, data) => api.patch(`/hr/tickets/${id}/status`, data);
