import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminOvertime');

export const getAdminOvertime = async () => {
  const res = await api.get('/admin/overtime-policies');
  return { data: res.data?.data || [] };
};
export const createAdminOvertime = (data) => api.post('/admin/overtime-policies', data);
export const updateAdminOvertime = (id, data) => api.patch(`/admin/overtime-policies/${id}`, data);
export const deleteAdminOvertime = (id) => api.delete(`/admin/overtime-policies/${id}`);
