import { createModuleApi } from '../moduleClient';

const api = createModuleApi('employeeDocuments');

export const getEmployeeDocuments = () => api.get('/employee/documents');
export const uploadEmployeeDocument = (data) => api.post('/employee/documents', data);
export const uploadEmployeeDocumentFile = async (formData) => {
  const res = await api.post('/employee/documents', formData);
  return res.data;
};
export const deleteEmployeeDocument = (id) => api.delete(`/employee/documents/${id}`);
