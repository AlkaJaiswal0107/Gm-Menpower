import { createModuleApi } from '../moduleClient';

const api = createModuleApi('hrApprovals');

export const getHrLeaves = () => api.get('/hr/leaves');
export const reviewHrLeave = (id, data) => api.patch(`/hr/leaves/${id}/review`, data);

export const getHrIncrements = () => api.get('/hr/increments');
export const approveHrIncrement = (id) => api.patch(`/hr/increments/${id}/review`, { status: 'Approved' });
export const rejectHrIncrement = (id) => api.patch(`/hr/increments/${id}/review`, { status: 'Rejected' });
