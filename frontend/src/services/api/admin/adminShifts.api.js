import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminShifts');

export const getAdminShifts = async () => {
  const res = await api.get('/admin/shifts');
  return { data: res.data?.data || [] };
};
export const createAdminShift = (data) => api.post('/admin/shifts', data);
export const updateAdminShift = (id, data) => api.patch(`/admin/shifts/${id}`, data);
export const deleteAdminShift = (id) => api.delete(`/admin/shifts/${id}`);

export const getAdminCalendars = () => api.get('/admin/calendars');
export const createAdminCalendar = (data) => api.post('/admin/calendars', data);
export const updateAdminCalendar = (id, data) => api.patch(`/admin/calendars/${id}`, data);
export const deleteAdminCalendar = (id) => api.delete(`/admin/calendars/${id}`);

export const getAdminHolidays = () => api.get('/admin/holidays');
export const createAdminHoliday = (data) => api.post('/admin/holidays', data);
export const updateAdminHoliday = (id, data) => api.patch(`/admin/holidays/${id}`, data);
export const deleteAdminHoliday = (id) => api.delete(`/admin/holidays/${id}`);
