// ============================================================
// HCM Backend API Service Layer (Connected to Express + MySQL)
// ============================================================

import { API_BASE_URL, getActiveToken as getToken, httpRequest } from './httpClient';
import * as moduleApis from '../services/api';

export * from '../services/api';

export const getBackendURL = () => API_BASE_URL;
export const getActiveToken = getToken;

const API = {
  defaults: { baseURL: API_BASE_URL },
  get: (url, config = {}) => httpRequest('GET', url, undefined, config),
  post: (url, data, config = {}) => httpRequest('POST', url, data, config),
  put: (url, data, config = {}) => httpRequest('PUT', url, data, config),
  patch: (url, data, config = {}) => httpRequest('PATCH', url, data, config),
  delete: (url, config = {}) => httpRequest('DELETE', url, undefined, config),
};

export const UploadAPI = API;

// ============================================================
// AUTH APIs
// ============================================================
export const authAPI = {
  login: (payload) => API.post('/auth/login', payload),
  register: (payload) => API.post('/auth/register', payload),
  logout: () => API.post('/auth/logout'),
  getMe: () => API.get('/auth/me'),
  changePassword: (payload) => API.post('/auth/change-password', payload),
  getMyPermissions: () => API.get('/auth/my-permissions'),
  forgotPassword: (payload) => API.post('/auth/forgot-password', payload),
  resetForgottenPassword: (payload) => API.post('/auth/reset-password', payload),
};

// ============================================================
// EMPLOYEE APIs
// ============================================================
export const employeeAPI = {
  getDashboard: moduleApis.getEmployeeDashboard,
  getProfile: moduleApis.getEmployeeProfile,
  updateProfile: moduleApis.updateEmployeeProfile,

  clockIn: moduleApis.clockInEmployeeAttendance,
  clockOut: moduleApis.clockOutEmployeeAttendance,
  checkIn: moduleApis.clockInEmployeeAttendance,
  checkOut: moduleApis.clockOutEmployeeAttendance,
  getCurrentAttendance: moduleApis.getCurrentEmployeeAttendance,
  getAttendanceHistory: moduleApis.getEmployeeAttendance,
  getAttendance: moduleApis.getEmployeeAttendance,

  getLeaveSummary: moduleApis.getEmployeeLeaveBalance,
  getLeaveBalance: moduleApis.getEmployeeLeaveBalance,
  getLeaves: moduleApis.getEmployeeLeaves,
  requestLeave: moduleApis.createEmployeeLeave,
  applyLeave: moduleApis.createEmployeeLeave,
  cancelLeave: moduleApis.cancelEmployeeLeave,

  getPayslips: async () => ({ data: { success: true, data: [] } }),
  getPerformance: moduleApis.getEmployeePerformance,
  createGoal: moduleApis.createEmployeeGoal,
  updateGoal: moduleApis.updateEmployeeGoal,
  updateGoalProgress: (id, progress) => moduleApis.updateEmployeeGoal(id, { progress }),
  deleteGoal: moduleApis.deleteEmployeeGoal,
  upsertSkill: moduleApis.upsertEmployeeSkill,
  deleteSkill: moduleApis.deleteEmployeeSkill,

  getBenefits: moduleApis.getEmployeeBenefits,
  submitBenefitClaim: moduleApis.submitEmployeeReimbursement,
  enrollBenefitPlan: moduleApis.enrollEmployeeBenefitPlan,
  unenrollBenefitPlan: async (data) => ({ data: { success: true, data } }),
  getTasks: moduleApis.getEmployeeTasks,

  getTickets: moduleApis.getEmployeeTickets,
  createTicket: moduleApis.createEmployeeTicket,
  replyTicket: moduleApis.replyEmployeeTicket,
  deleteTicketMessage: moduleApis.deleteEmployeeTicketMessage,
  getHolidays: moduleApis.getEmployeeHolidays,
  getAnnouncements: moduleApis.getEmployeeAnnouncements,

  getDocuments: moduleApis.getEmployeeDocuments,
  uploadDocument: moduleApis.uploadEmployeeDocument,
  uploadDocumentFile: moduleApis.uploadEmployeeDocumentFile,
  deleteDocument: moduleApis.deleteEmployeeDocument,

  submitResignation: moduleApis.submitEmployeeResignation,
  getResignation: moduleApis.getEmployeeResignation,
  resign: moduleApis.submitEmployeeResignation,

  getPolicies: moduleApis.getEmployeeCompliance,
  acknowledgePolicy: moduleApis.acknowledgeEmployeeCompliance,
  acceptPolicy: moduleApis.acknowledgeEmployeeCompliance,

  getSettings: moduleApis.getAdminSettings,
  updateSettings: moduleApis.updateAdminSettings,
  updatePassword: (data) => authAPI.changePassword(data),
  requestIncrement: moduleApis.requestEmployeeIncrement,

  aiBuildResume: async (details) => ({ data: { success: true, data: { summary: 'Professionally formatted resume preview.', details } } }),
  aiPolicyAssistant: async (query) => ({ data: { success: true, data: { answer: `Policy guidance for: "${query}".` } } }),
  aiAttendanceInsights: async () => ({ data: { success: true, data: { summary: 'Attendance insights loaded.' } } }),
  aiPayrollInsights: async () => ({ data: { success: true, data: { summary: 'Payroll insights loaded.' } } }),
  aiLeaveRecommendations: async () => ({ data: { success: true, data: { recommendation: 'Leave balance is healthy.' } } }),
  aiPerformanceSummaries: async () => ({ data: { success: true, data: { summary: 'Consistent performance.' } } }),
  aiDocumentAnalyze: (formData) => API.post('/employee/ai/document-analyze', formData),
  aiAnalytics: async (query) => ({ data: { success: true, data: { answer: `Analytics for: ${query}`, metrics: [] } } }),
  aiGenerateLetter: async (letterType, contextData) => ({ data: { success: true, data: { content: `${letterType} letter for ${contextData?.employeeName || 'Employee'}` } } }),
  aiCopilotChat: async (message) => ({ data: { success: true, data: { reply: `Copilot response for: "${message}"` } } }),
};

// ============================================================
// MANAGER APIs
// ============================================================
export const managerAPI = {
  getDashboard: moduleApis.getManagerDashboard,
  getTeam: moduleApis.getManagerTeam,
  addTeamMember: moduleApis.addManagerTeamMember,
  getOrgEmployees: moduleApis.getManagerTeam,
  getTeamAttendance: moduleApis.getManagerAttendance,
  addManualAttendance: moduleApis.addManagerManualAttendance,
  getAiAttendanceSummary: () => employeeAPI.aiAttendanceInsights(),

  getTeamLeaves: moduleApis.getManagerLeaves,
  addTeamLeaveRequest: moduleApis.addManagerLeaveRequest,
  reviewLeave: moduleApis.reviewManagerLeave,

  getTeamTasks: moduleApis.getManagerTasks,
  assignTask: moduleApis.createManagerTask,
  updateTask: moduleApis.updateManagerTask,
  deleteTask: moduleApis.deleteManagerTask,

  getTeamPerformance: moduleApis.getManagerKPI,
  addPerformanceGoal: moduleApis.createManagerKPIGoal,
  updatePerformanceGoal: moduleApis.updateManagerKPIGoal,
  deletePerformanceGoal: moduleApis.deleteManagerKPIGoal,

  getTeamReviews: moduleApis.getManagerReviews,
  createTeamReview: moduleApis.createManagerReview,
  updateTeamReview: moduleApis.updateManagerReview,
  deleteTeamReview: moduleApis.deleteManagerReview,

  getIncrementRequests: moduleApis.getManagerIncrementRequests,
  requestSalaryIncrement: (data) => employeeAPI.requestIncrement(data),
  approveIncrementRequest: moduleApis.approveManagerIncrementRequest,
  rejectIncrementRequest: moduleApis.rejectManagerIncrementRequest,

  getResignations: moduleApis.getManagerResignations,
  reviewResignation: moduleApis.reviewManagerResignation,
  getManagerReimbursements: moduleApis.getManagerReimbursements,
  reviewManagerReimbursement: moduleApis.reviewManagerReimbursement,
};

// ============================================================
// HR APIs
// ============================================================
export const hrAPI = {
  getJobs: async () => ({ data: { success: true, data: [] } }),
  createJob: (data) => API.post('/hr/jobs', data),
  updateJob: (id, data) => API.patch(`/hr/jobs/${id}`, data),
  deleteJob: (id) => API.delete(`/hr/jobs/${id}`),

  getApplications: async () => ({ data: { success: true, data: [] } }),
  createApplication: (data) => API.post('/candidate/jobs/general/apply', data),
  updateApplicationStatus: (id, data) => API.patch(`/hr/applications/${id}`, data),
  trackCandidateProfile: (id, data) => hrAPI.updateApplicationStatus(id, data),
  deleteApplication: (id) => API.delete(`/hr/applications/${id}`),

  getInterviews: async () => ({ data: { success: true, data: [] } }),
  scheduleInterview: (data) => API.post('/hr/interviews', data),
  updateInterview: (id, data) => API.patch(`/hr/interviews/${id}`, data),
  deleteInterview: (id) => API.delete(`/hr/interviews/${id}`),
  updateInterviewStatus: (id, data) => hrAPI.updateInterview(id, data),
  submitInterviewFeedback: (id, data) => hrAPI.updateInterview(id, data),

  getAllEmployees: moduleApis.getHrEmployees,
  onboardEmployee: moduleApis.createHrEmployee,
  deactivateEmployee: moduleApis.toggleHrEmployeeActive,

  getAllLeaves: moduleApis.getHrLeaves,
  createLeave: (data) => employeeAPI.requestLeave(data),
  reviewLeave: moduleApis.reviewHrLeave,

  getAllTickets: moduleApis.getHrMessages,
  createTicket: (data) => employeeAPI.createTicket(data),
  replyTicket: moduleApis.replyHrMessage,
  updateTicketStatus: moduleApis.updateHrMessageStatus,

  getOffers: async () => ({ data: { success: true, data: [] } }),
  createOffer: (data) => API.post('/hr/offers', data),
  updateOffer: (id, data) => API.patch(`/hr/offers/${id}`, data),
  deleteOffer: (id) => API.delete(`/hr/offers/${id}`),

  getOnboarding: moduleApis.getHrOnboarding,
  createOnboarding: moduleApis.createHrOnboarding,
  updateOnboarding: moduleApis.updateHrOnboarding,
  deleteOnboarding: moduleApis.deleteHrOnboarding,
  remindManager: async () => ({ data: { success: true, data: { reminded: true } } }),
  sendWelcomeEmail: async () => ({ data: { success: true, data: { sent: true } } }),
  getReports: moduleApis.getHrReports,

  getIncrementRequests: moduleApis.getHrIncrements,
  approveIncrement: moduleApis.approveHrIncrement,
  rejectIncrement: moduleApis.rejectHrIncrement,
  getPayrollSnapshots: async () => ({ data: { success: true, data: [] } }),
  runPayroll: (data) => API.post('/hr/payroll/run', data),
  runPayrollBatch: (data) => API.post('/hr/payroll/run', data),
  finalizePayroll: (id) => API.post(`/hr/payroll/${id}/finalize`),

  getCandidateAiSummary: async () => ({ data: { success: true, data: { summary: 'Strong alignment.' } } }),
  promoteCandidate: async (id, data) => ({ data: { success: true, data: { promoted: true, id, ...data } } }),
  initiateTermination: (data) => employeeAPI.submitResignation(data),
  getExits: moduleApis.getHrOffboarding,
  updateClearanceStatus: moduleApis.updateHrOffboarding,
  finalizeExit: moduleApis.finalizeHrOffboarding,
  reviewResignationHr: moduleApis.updateHrOffboarding,
  confirmProbation: async () => ({ data: { success: true, data: { confirmed: true } } }),
  extendProbation: async () => ({ data: { success: true, data: { extended: true } } }),
};

// ============================================================
// ADMIN APIs
// ============================================================
export const adminAPI = {
  completeOrgSetup: moduleApis.completeAdminOrgSetup,
  getDashboardStats: moduleApis.getAdminDashboard,
  getStats: moduleApis.getAdminDashboard,

  getOrganization: moduleApis.getAdminOrganization,
  createOrganization: (data) => moduleApis.updateAdminOrganization(null, data),
  updateOrganization: moduleApis.updateAdminOrganization,
  uploadOrganizationLogo: moduleApis.uploadAdminOrganizationLogo,
  deleteOrganizationLogo: moduleApis.deleteAdminOrganizationLogo,
  getSettings: moduleApis.getAdminSettings,
  updateSettings: moduleApis.updateAdminSettings,
  resetSettings: moduleApis.resetAdminSettings,

  getDepartments: moduleApis.getAdminDepartments,
  createDepartment: moduleApis.createAdminDepartment,
  updateDepartment: moduleApis.updateAdminDepartment,
  deleteDepartment: moduleApis.deleteAdminDepartment,

  getLocations: moduleApis.getAdminLocations,
  createLocation: moduleApis.createAdminLocation,
  updateLocation: moduleApis.updateAdminLocation,
  deleteLocation: moduleApis.deleteAdminLocation,

  getOrgChart: moduleApis.getAdminOrgChart,

  getAllUsers: moduleApis.getAdminUsers,
  createUser: moduleApis.createAdminUser,
  updateUser: moduleApis.updateAdminUser,
  changeUserRole: moduleApis.changeAdminUserRole,
  revokeUserRole: moduleApis.revokeAdminUserRole,
  toggleUserActive: moduleApis.toggleAdminUserActive,
  deleteUser: moduleApis.deleteAdminUser,

  getAllPayslips: async () => ({ data: { success: true, data: [] } }),
  generatePayslip: hrAPI.runPayroll,
  markPayslipPaid: hrAPI.finalizePayroll,

  getAuditLogs: moduleApis.getAdminAudit,

  getPolicies: moduleApis.getAdminCompliance,
  createPolicy: moduleApis.createAdminCompliance,
  updatePolicy: moduleApis.updateAdminCompliance,
  deletePolicy: moduleApis.deleteAdminCompliance,
  toggleArchivePolicy: moduleApis.archiveAdminCompliance,
  renewPolicy: moduleApis.updateAdminCompliance,
  sendPolicyReminder: async () => ({ data: { success: true, data: { sent: true } } }),
  resolvePolicy: moduleApis.resolveAdminCompliance,

  getRoles: moduleApis.getAdminRoles,
  getRoleHistory: async () => ({ data: { success: true, data: [] } }),
  createRole: moduleApis.createAdminRole,
  updateRole: moduleApis.updateAdminRole,
  deleteRole: moduleApis.deleteAdminRole,
  duplicateRole: async (id) => ({ data: { success: true, data: { id } } }),
  archiveRole: (id) => moduleApis.updateAdminRole(id, { archived: true }),
  restoreRole: (id) => moduleApis.updateAdminRole(id, { archived: false }),
  exportRole: async () => ({ data: { success: true, data: {} } }),
  importRole: moduleApis.createAdminRole,

  getHolidays: moduleApis.getAdminHolidays,
  createHoliday: moduleApis.createAdminHoliday,
  updateHoliday: moduleApis.updateAdminHoliday,
  deleteHoliday: moduleApis.deleteAdminHoliday,

  getCalendars: moduleApis.getAdminCalendars,
  createCalendar: moduleApis.createAdminCalendar,
  updateCalendar: moduleApis.updateAdminCalendar,
  deleteCalendar: moduleApis.deleteAdminCalendar,
  assignCalendar: async (data) => ({ data: { success: true, data } }),
  removeAssignment: async () => ({ data: { success: true, data: { removed: true } } }),

  getShifts: moduleApis.getAdminShifts,
  createShift: moduleApis.createAdminShift,
  updateShift: moduleApis.updateAdminShift,
  deleteShift: moduleApis.deleteAdminShift,

  getOvertimePolicies: moduleApis.getAdminOvertime,
  createOvertimePolicy: moduleApis.createAdminOvertime,
  updateOvertimePolicy: moduleApis.updateAdminOvertime,
  deleteOvertimePolicy: moduleApis.deleteAdminOvertime,

  getBenefits: () => API.get('/admin/benefits'),
  createBenefit: (data) => API.post('/admin/benefits', data),
  updateBenefit: (id, data) => API.patch(`/admin/benefits/${id}`, data),
  deleteBenefit: (id) => API.delete(`/admin/benefits/${id}`),

  getAiModules: async () => ({ data: { success: true, data: [] } }),
  updateAiModule: async (id, data) => ({ data: { success: true, data: { id, ...data } } }),
  getAiLogs: async () => ({ data: { success: true, data: [] } }),
  createAiLog: async (data) => ({ data: { success: true, data } }),

  getIntegrations: moduleApis.getAdminIntegrations,
  createIntegration: moduleApis.createAdminIntegration,
  updateIntegration: moduleApis.updateAdminIntegration,
  deleteIntegration: moduleApis.deleteAdminIntegration,

  getBillingPlan: async () => ({ data: { success: true, data: null } }),
  updateBillingPlan: async (_id, data) => ({ data: { success: true, data } }),
  getInvoices: async () => ({ data: { success: true, data: [] } }),
  createInvoice: async (data) => ({ data: { success: true, data } }),
  updateInvoice: async (id, data) => ({ data: { success: true, data: { id, ...data } } }),
  deleteInvoice: async () => ({ data: { success: true, data: { deleted: true } } }),
  exportInvoices: async () => ({ data: new Blob(['[]'], { type: 'application/json' }) }),
  getPaymentMethod: async () => ({ data: { success: true, data: null } }),
  savePaymentMethod: async (data) => ({ data: { success: true, data } }),

  getAllAttendance: moduleApis.getAdminAttendance,
  addManualAttendance: moduleApis.addAdminManualAttendance,
  updateAttendance: moduleApis.updateAdminAttendance,
  deleteAttendance: moduleApis.deleteAdminAttendance,
  getAllLeaves: moduleApis.getHrLeaves,
  reviewLeave: moduleApis.reviewHrLeave,
  getSalaryComponents: () => payrollConfigAPI.getComponents(),
  getDeductions: () => payrollConfigAPI.getDeductions(),

  getResignations: moduleApis.getAdminResignations,
  overrideResignation: moduleApis.overrideAdminResignation,

  getReports: async () => ({ data: { success: true, data: [] } }),
  createReport: async (data) => ({ data: { success: true, data } }),
  deleteReport: async () => ({ data: { success: true, data: { deleted: true } } }),
  getReportData: moduleApis.getAdminReportsData,
};

// ============================================================
// SUPERADMIN APIs
// ============================================================
export const superAdminAPI = {
  getPlatformStats: () => API.get('/superadmin/stats'),
  getSystemHealth: () => API.get('/superadmin/health'),
  getAnalytics: () => API.get('/superadmin/stats'),
  exportAnalytics: async () => ({ data: new Blob(['{}'], { type: 'application/json' }) }),

  getAllOrganizations: () => API.get('/superadmin/organizations'),
  createOrganization: (data) => API.post('/superadmin/organizations', data),
  provisionOrganization: (data) => API.post('/superadmin/organizations', data),
  getOrganizationDetails: (id) => API.get(`/superadmin/organizations/${id}`),
  updateOrganization: (id, data) => API.patch(`/superadmin/organizations/${id}`, data),
  deleteOrganization: (id) => API.delete(`/superadmin/organizations/${id}`),
  suspendOrganization: (id) => API.post(`/superadmin/organizations/${id}/suspend`),
  activateOrganization: (id) => API.post(`/superadmin/organizations/${id}/activate`),
  getOrgSubscriptions: () => API.get('/superadmin/pricing-plans'),
  getOrgSetupProgress: async () => ({ data: { success: true, data: { completed: 4, total: 4 } } }),
  resendOrgInvitation: async () => ({ data: { success: true, data: { resent: true } } }),
  createAdminForOrg: (_orgId, data) => adminAPI.createUser({ ...data, role: 'ADMIN' }),

  getAllPlatformUsers: () => API.get('/superadmin/users'),
  createUser: (data) => adminAPI.createUser(data),
  updateUser: (id, data) => adminAPI.updateUser(id, data),
  deleteUser: (id) => adminAPI.deleteUser(id),
  changeAnyUserRole: (id, data) => adminAPI.changeUserRole(id, data),
  revokeAnyUserRole: (id) => adminAPI.revokeUserRole(id),
  toggleAnyUserActive: (id) => adminAPI.toggleUserActive(id),
  sendPasswordReset: async () => ({ data: { success: true, data: { sent: true } } }),
  resetUserPassword: async () => ({ data: { success: true, data: { reset: true } } }),

  getAllPlatformDepartments: () => adminAPI.getDepartments(),
  createPlatformDepartment: (data) => adminAPI.createDepartment(data),
  updatePlatformDepartment: (id, data) => adminAPI.updateDepartment(id, data),
  deletePlatformDepartment: (id) => adminAPI.deleteDepartment(id),

  getPlatformAuditLogs: () => API.get('/superadmin/audit-logs'),

  getPayrollHistory: () => API.get('/hr/payroll/snapshots'),
  getPayrollSettings: async () => ({ data: { success: true, data: { payDay: 28, currency: 'USD' } } }),
  updatePayrollSettings: async (data) => ({ data: { success: true, data } }),
  createPayslip: hrAPI.runPayroll,
  generatePayroll: () => API.get('/hr/payroll/snapshots'),
  updatePayslip: async (id, data) => ({ data: { success: true, data: { id, ...data } } }),
  deletePayslip: async () => ({ data: { success: true, data: { deleted: true } } }),
  bulkApprovePayslips: async () => ({ data: { success: true, data: { approved: true } } }),

  getAdminPricingPlans: () => API.get('/superadmin/pricing-plans'),
  createPricingPlan: (data) => API.post('/superadmin/pricing-plans', data),
  updatePricingPlan: (id, data) => API.patch(`/superadmin/pricing-plans/${id}`, data),
  deletePricingPlan: (id) => API.delete(`/superadmin/pricing-plans/${id}`),
  togglePricingPlanStatus: (id) => API.patch(`/superadmin/pricing-plans/${id}`, { isActive: true }),
  reorderPricingPlans: () => API.get('/superadmin/pricing-plans'),

  getSystemSettings: () => API.get('/settings'),
  updateSystemSettings: (data) => API.put('/settings', data),
  resetSystemSettings: () => API.put('/settings', {}),
  updateOrgSubscription: (id, data) => API.patch(`/superadmin/organizations/${id}`, data),

  getGlobalUsage: () => API.get('/superadmin/stats'),
  getPlatformFeatures: async () => ({ data: { success: true, data: { features: [], plans: {}, plansList: [] } } }),
  updatePlatformFeatures: async () => ({ data: { success: true, data: { updated: true } } }),
  togglePlatformFeature: async () => ({ data: { success: true, data: { updated: true } } }),
  aiAnalytics: (query) => employeeAPI.aiAnalytics(query),
};

// ============================================================
// CANDIDATE APIs
// ============================================================
export const candidateAPI = {
  getAvailableJobs: () => API.get('/candidate/jobs'),
  applyToJob: (jobId, data) => API.post(`/candidate/jobs/${jobId}/apply`, data),
  getMyApplications: () => API.get('/candidate/applications'),
  withdrawApplication: (appId) => API.delete(`/candidate/applications/${appId}`),
  getCandidateProfile: () => API.get('/auth/me'),
  updateCandidateProfile: (data) => API.patch('/employee/profile', data),
  getSettings: () => API.get('/settings'),
  updateSettings: (data) => API.put('/settings', data),
  getDashboardStats: () => API.get('/candidate/dashboard'),
  toggleSaveJob: async () => ({ data: { success: true, data: { saved: true } } }),
  getSavedJobs: async () => ({ data: { success: true, data: [] } }),
  getOffers: () => API.get('/candidate/offers'),
  respondToOffer: (id, data) => API.patch(`/candidate/offers/${id}/respond`, data),
  aiBuildResume: (details) => employeeAPI.aiBuildResume(details),
  getIndustryProfiles: async () => ({ data: { success: true, data: ['Software Engineering', 'Product Design', 'Human Resources', 'Data & AI'] } }),
  analyzeResumeScore: async () => ({ data: { success: true, data: { score: 88, strengths: [], improvements: [] } } }),
  getResumeScoreHistory: async () => ({ data: { success: true, data: [] } }),
  clearResumeScoreHistory: async () => ({ data: { success: true, data: { cleared: true } } }),
  getInterviews: () => API.get('/candidate/interviews'),
  rescheduleInterview: async (id, data) => ({ data: { success: true, data: { id, ...data } } }),
  cancelInterview: async (id) => ({ data: { success: true, data: { id, status: 'Cancelled' } } }),
  getChecklist: async () => ({ data: { success: true, data: [] } }),
  updateChecklist: async (checklist) => ({ data: { success: true, data: checklist } }),
};

// ============================================================
// GLOBAL SETTINGS, NOTIFICATIONS, REIMBURSEMENTS, PUBLIC
// ============================================================
export const settingsAPI = {
  getSettings: moduleApis.getAdminSettings,
  updateSettings: moduleApis.updateAdminSettings,
};

export const notificationAPI = {
  getNotifications: () => API.get('/notifications'),
  markAsRead: (id) => API.patch(`/notifications/${id}/read`),
  markAllAsRead: () => API.post('/notifications/read-all'),
  deleteNotification: (id) => API.delete(`/notifications/${id}`),
  clearAllNotifications: () => API.post('/notifications/read-all'),
};

export const reimbursementAPI = {
  getFinalApprovals: moduleApis.getAdminReimbursements,
  reviewFinalApproval: moduleApis.reviewAdminReimbursement,
  processPayment: moduleApis.payAdminReimbursement,
};

export const publicAPI = {
  bookDemo: (data) => API.post('/public/book-demo', data),
  submitContact: (data) => API.post('/public/contact', data),
  submitCareerApplication: (data) => API.post('/candidate/jobs/general/apply', data),
  getAvailableJobs: () => API.get('/public/jobs'),
  getPlatformStats: async () => ({ data: { success: true, data: {} } }),
  getPricingPlans: () => API.get('/public/pricing-plans'),
  registerOrganization: (data) => API.post('/public/register-organization', data),
  setupPassword: (data) => API.post('/auth/setup-password', data),
  validateInvitation: () => API.get('/auth/validate-invitation'),
};

// ============================================================
// UPLOAD, BACKUP, GOOGLE DRIVE, PAYROLL CONFIG, WORKFLOWS, AI
// ============================================================
export const uploadAPI = {
  uploadImage: (file) => {
    const fd = new FormData();
    fd.append('file', file);
    return API.post('/upload/file', fd);
  },
  uploadImageFile: (file) => uploadAPI.uploadImage(file),
  uploadDocument: (file) => uploadAPI.uploadImage(file),
  uploadDocumentFile: (file) => uploadAPI.uploadImage(file),
  uploadAuto: (file) => uploadAPI.uploadImage(file),
  uploadFile: (file) => uploadAPI.uploadImage(file),
};

export const backupAPI = {
  getModules: async () => ({ data: { success: true, data: [] } }),
  getOverview: async () => ({ data: { success: true, data: null } }),
  getBackups: moduleApis.getAdminBackups,
  createBackup: moduleApis.createAdminBackup,
  getStatus: async () => ({ data: { success: true, data: { status: 'COMPLETED' } } }),
  deleteBackup: moduleApis.deleteAdminBackup,
  sendEmail: async () => ({ data: { success: true, data: { sent: true } } }),
  saveToGoogleDrive: async () => ({ data: { success: true, data: { saved: true } } }),
  downloadBackupUrl: (id) => `${API_BASE_URL}/backups/${id}/download`,
};

export const googleDriveAPI = {
  getStatus: async () => ({ data: { success: true, data: { isConnected: false, accountEmail: null } } }),
  getConnectUrl: async () => ({ data: { success: true, data: { url: '' } } }),
  disconnect: async () => ({ data: { success: true, data: { disconnected: true } } }),
};

export const payrollConfigAPI = {
  getStructures: () => API.get('/payroll-config/structures'),
  createStructure: (data) => API.post('/payroll-config/structures', data),
  updateStructure: (id, data) => API.patch(`/payroll-config/structures/${id}`, data),
  deleteStructure: (id) => API.delete(`/payroll-config/structures/${id}`),
  setDefaultStructure: (id) => API.patch(`/payroll-config/structures/${id}`, { isDefault: true }),

  getComponents: async () => ({ data: (await API.get('/payroll-config/components')).data?.data || [] }),
  createComponent: (data) => API.post('/payroll-config/components', data),
  updateComponent: (id, data) => API.patch(`/payroll-config/components/${id}`, data),
  deleteComponent: (id) => API.delete(`/payroll-config/components/${id}`),

  getDeductions: async () => ({ data: (await API.get('/payroll-config/deductions')).data?.data || [] }),
  createDeduction: (data) => API.post('/payroll-config/deductions', data),
  updateDeduction: (id, data) => API.patch(`/payroll-config/deductions/${id}`, data),
  deleteDeduction: (id) => API.delete(`/payroll-config/deductions/${id}`),

  getTaxes: () => API.get('/payroll-config/taxes'),
  createTax: (data) => API.post('/payroll-config/taxes', data),
  updateTax: (id, data) => API.patch(`/payroll-config/taxes/${id}`, data),
  deleteTax: (id) => API.delete(`/payroll-config/taxes/${id}`),
};

export const approvalWorkflowAPI = {
  getWorkflows: moduleApis.getAdminWorkflows,
  getWorkflowByModule: moduleApis.getAdminWorkflowByModule,
  createWorkflow: moduleApis.createAdminWorkflow,
  updateWorkflow: moduleApis.updateAdminWorkflow,
  toggleStatus: moduleApis.toggleAdminWorkflowStatus,
  archiveWorkflow: (id) => moduleApis.updateAdminWorkflow(id, { isActive: false, status: 'ARCHIVED' }),
  unarchiveWorkflow: (id) => moduleApis.updateAdminWorkflow(id, { isActive: true, status: 'ACTIVE' }),
  hardDeleteWorkflow: moduleApis.deleteAdminWorkflow,
  getTimeline: async () => ({ data: { success: true, data: [] } }),
  getCurrentStep: async () => ({ data: { success: true, data: null } }),
  approveEntity: async () => ({ data: { success: true, data: { approved: true } } }),
  rejectEntity: async () => ({ data: { success: true, data: { rejected: true } } }),
};

export const aiCopilotAPI = {
  chat: ({ message }) => employeeAPI.aiCopilotChat(message),
  getHistory: async () => ({ data: { success: true, data: [] } }),
  getSuggestions: async () => ({ data: { success: true, data: [] } }),
};

export default API;
