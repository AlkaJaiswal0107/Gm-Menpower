import { createModuleApi } from '../moduleClient';

const api = createModuleApi('managerApprovals');

export const getManagerLeaves = () => api.get('/manager/leaves');
export const addManagerLeaveRequest = (data) => api.post('/employee/leaves', data);
export const reviewManagerLeave = (id, data) => api.patch(`/manager/leaves/${id}/review`, data);

export const getManagerIncrementRequests = () => api.get('/hr/increments');
export const approveManagerIncrementRequest = (id) => api.patch(`/hr/increments/${id}/review`, { status: 'Approved' });
export const rejectManagerIncrementRequest = (id) => api.patch(`/hr/increments/${id}/review`, { status: 'Rejected' });
