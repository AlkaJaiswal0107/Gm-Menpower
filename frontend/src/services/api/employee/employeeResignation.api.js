import { createModuleApi } from '../moduleClient';

const api = createModuleApi('employeeResignation');

export const getEmployeeResignation = () => api.get('/employee/resignation');
export const submitEmployeeResignation = (data) => api.post('/employee/resignation', data);
