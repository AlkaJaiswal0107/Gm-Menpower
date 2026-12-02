import { createModuleApi } from '../moduleClient';

const api = createModuleApi('employeeLeave');

export const getEmployeeLeaves = () => api.get('/employee/leaves');
export const getEmployeeLeaveBalance = () => api.get('/employee/leaves/balance');
export const createEmployeeLeave = (data) => api.post('/employee/leaves', data);
export const cancelEmployeeLeave = (id) => api.delete(`/employee/leaves/${id}`);
