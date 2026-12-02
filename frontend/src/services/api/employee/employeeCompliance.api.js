import { createModuleApi } from '../moduleClient';

const api = createModuleApi('employeeCompliance');

export const getEmployeeCompliance = () => api.get('/admin/policies').catch(() => ({ data: { success: true, data: [] } }));
export const acknowledgeEmployeeCompliance = (id) => api.post(`/employee/policies/${id}/acknowledge`);
