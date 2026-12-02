import { createModuleApi } from '../moduleClient';

const api = createModuleApi('employeeProfile');

export const getEmployeeProfile = () => api.get('/employee/profile');
export const updateEmployeeProfile = (data) => api.patch('/employee/profile', data);
