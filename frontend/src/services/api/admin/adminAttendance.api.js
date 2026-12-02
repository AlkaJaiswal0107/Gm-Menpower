import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminAttendance');

export const getAdminAttendance = () => api.get('/admin/attendance');
export const addAdminManualAttendance = (data) => api.post('/employee/attendance/clock-in', data);
export const updateAdminAttendance = (id, data) => api.patch(`/admin/attendance/${id}`, data);
export const deleteAdminAttendance = (id) => api.delete(`/admin/attendance/${id}`);
