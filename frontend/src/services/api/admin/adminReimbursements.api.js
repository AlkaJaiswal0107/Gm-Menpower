import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminReimbursements');

export const getAdminReimbursements = () => api.get('/reimbursements/final-approvals');
export const reviewAdminReimbursement = (id, data) => api.patch(`/reimbursements/${id}/review`, data);
export const payAdminReimbursement = (id) => api.post(`/reimbursements/${id}/pay`);
