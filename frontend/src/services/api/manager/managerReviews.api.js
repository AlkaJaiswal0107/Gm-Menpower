export const getManagerReviews = async () => ({ data: { success: true, data: [] } });
export const createManagerReview = async (data) => ({ data: { success: true, data } });
export const updateManagerReview = async (id, data) => ({ data: { success: true, data: { id, ...data } } });
export const deleteManagerReview = async () => ({ data: { success: true, data: { deleted: true } } });
