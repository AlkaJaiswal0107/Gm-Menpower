import { createModuleApi } from '../moduleClient';

const api = createModuleApi('managerTasks');

export const getManagerTasks = () => api.get('/manager/tasks');
export const createManagerTask = (data) => api.post('/manager/tasks', data);
export const updateManagerTask = (id, data) => api.patch(`/manager/tasks/${id}`, data);
export const deleteManagerTask = (id) => api.delete(`/manager/tasks/${id}`);
