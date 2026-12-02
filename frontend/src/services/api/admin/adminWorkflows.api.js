import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminWorkflows');

export const getAdminWorkflows = () => api.get('/workflows');
export const getAdminWorkflowByModule = async (module) => {
  const res = await api.get('/workflows');
  const match = (res.data?.data || []).find((w) => w.module === module) || null;
  return { data: { success: true, data: match } };
};
export const createAdminWorkflow = (data) => api.post('/workflows', data);
export const updateAdminWorkflow = (id, data) => api.patch(`/workflows/${id}`, data);
export const toggleAdminWorkflowStatus = (id, isActive, status) => api.patch(`/workflows/${id}`, { isActive, status });
export const deleteAdminWorkflow = (id) => api.delete(`/workflows/${id}`);
