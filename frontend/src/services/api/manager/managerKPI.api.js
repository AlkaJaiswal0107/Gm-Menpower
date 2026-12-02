import { createModuleApi } from '../moduleClient';

const api = createModuleApi('managerKPI');

export const getManagerKPI = async () => {
  const res = await api.get('/employee/performance');
  const goals = Array.isArray(res.data?.data) ? res.data.data : (res.data?.data?.goals || []);
  return { data: { success: true, data: goals } };
};
export const createManagerKPIGoal = (data) => api.post('/employee/performance/goals', data);
export const updateManagerKPIGoal = (id, data) => api.patch(`/employee/performance/goals/${id}`, data);
export const deleteManagerKPIGoal = (id) => api.delete(`/employee/performance/goals/${id}`);
