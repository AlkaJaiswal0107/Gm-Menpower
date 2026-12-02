import { createModuleApi } from '../moduleClient';

const api = createModuleApi('employeeDashboard');

export const getEmployeeDashboard = () => api.get('/employee/dashboard');
export const getEmployeeTasks = () => api.get('/employee/tasks').catch(() => ({ data: { success: true, data: [] } }));
export const getEmployeeBenefits = () => api.get('/employee/benefits');
export const enrollEmployeeBenefitPlan = (data) => api.post(`/employee/benefits/${data?.planId || data?.id}/enroll`, data);
export const submitEmployeeReimbursement = (data) => api.post('/employee/reimbursements', data);
export const requestEmployeeIncrement = (data) => api.post('/employee/increments', data);
export const getEmployeeHolidays = () => api.get('/admin/holidays').catch(() => ({ data: { success: true, data: [] } }));
export const getEmployeeAnnouncements = () => api.get('/admin/announcements').catch(() => ({ data: { success: true, data: [] } }));
