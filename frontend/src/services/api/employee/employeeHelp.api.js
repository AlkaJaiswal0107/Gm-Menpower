import { createModuleApi } from '../moduleClient';

const api = createModuleApi('employeeHelp');

export const getEmployeeTickets = () => api.get('/employee/tickets');
export const createEmployeeTicket = (data) => api.post('/employee/tickets', data);
export const replyEmployeeTicket = (id, text, attachment) => api.post(`/employee/tickets/${id}/reply`, { text, attachment });
export const deleteEmployeeTicketMessage = (id, msgId) => api.delete(`/employee/tickets/${id}/messages/${msgId}`);
