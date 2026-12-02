import { createModuleApi } from '../moduleClient';

const api = createModuleApi('adminOrganization');

export const getAdminOrganization = () => api.get('/admin/organization');
export const updateAdminOrganization = (_id, data) => api.patch('/admin/organization', data);
export const completeAdminOrgSetup = () => api.patch('/admin/organization', { setupComplete: true });
export const uploadAdminOrganizationLogo = (formData) => api.post('/admin/organization/logo', formData);
export const deleteAdminOrganizationLogo = () => api.patch('/admin/organization', { logoUrl: null });
