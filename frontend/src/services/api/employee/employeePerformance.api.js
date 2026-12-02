import { createModuleApi } from '../moduleClient';

const api = createModuleApi('employeePerformance');

export const getEmployeePerformance = () => api.get('/employee/performance');
export const createEmployeeGoal = (data) => api.post('/employee/performance/goals', data);
export const updateEmployeeGoal = (id, data) => api.patch(`/employee/performance/goals/${id}`, data);
export const deleteEmployeeGoal = (id) => api.delete(`/employee/performance/goals/${id}`);
export const upsertEmployeeSkill = (data) => api.post('/employee/performance/skills', data);
export const deleteEmployeeSkill = (id) => api.delete(`/employee/performance/skills/${id}`);
