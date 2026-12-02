import { createModuleApi } from '../moduleClient';

const api = createModuleApi('managerReimbursements');

export const getManagerReimbursements = () => api.get('/manager/reimbursements');
export const reviewManagerReimbursement = (id, data) => api.patch(`/manager/reimbursements/${id}/review`, data);
