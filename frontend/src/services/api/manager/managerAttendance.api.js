import { createModuleApi } from '../moduleClient';

const api = createModuleApi('managerAttendance');

export const getManagerAttendance = () => api.get('/manager/attendance');
export const addManagerManualAttendance = (data) => api.post('/employee/attendance/clock-in', data);
