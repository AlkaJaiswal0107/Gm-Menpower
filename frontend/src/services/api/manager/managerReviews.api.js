import { createModuleApi } from '../moduleClient';

const api = createModuleApi('managerReviews');

export const getManagerReviews = () => api.get('/manager/reviews');
export const createManagerReview = (data) => api.post('/manager/reviews', data);
export const updateManagerReview = (id, data) => api.patch(`/manager/reviews/${id}`, data);
export const deleteManagerReview = (id) => api.delete(`/manager/reviews/${id}`);
