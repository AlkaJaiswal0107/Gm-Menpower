import { createModuleApi } from '../moduleClient';

const api = createModuleApi('employeeAttendance');

export const clockInEmployeeAttendance = (data = {}) => api.post('/employee/attendance/clock-in', data);
export const clockOutEmployeeAttendance = () => api.post('/employee/attendance/clock-out');
export const getEmployeeAttendance = () => api.get('/employee/attendance/history');
export const getCurrentEmployeeAttendance = async () => {
  const res = await api.get('/employee/attendance/history');
  const latest = Array.isArray(res.data?.data) ? res.data.data[0] : null;
  return { data: { success: true, data: latest || { isClockedIn: false, status: 'Not Clocked In' } } };
};
