// ============================================================
// HCM Backend API Service Layer (Connected to Express + MySQL)
// ============================================================

import { API_BASE_URL, getActiveToken as getToken, httpRequest } from './httpClient';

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
  getDashboard: () => API.get('/employee/dashboard'),
  getProfile: () => API.get('/employee/profile'),
  updateProfile: (data) => API.patch('/employee/profile', data),

  clockIn: (data = {}) => API.post('/employee/attendance/clock-in', data),
  clockOut: () => API.post('/employee/attendance/clock-out'),
  checkIn: (data) => employeeAPI.clockIn(data),
  checkOut: () => employeeAPI.clockOut(),
  getCurrentAttendance: async () => {
    const res = await API.get('/employee/attendance/history');
    const latest = Array.isArray(res.data?.data) ? res.data.data[0] : null;
    return { data: { success: true, data: latest || { isClockedIn: false, status: 'Not Clocked In' } } };
  },
  getAttendanceHistory: () => API.get('/employee/attendance/history'),
  getAttendance: () => API.get('/employee/attendance/history'),

  getLeaveSummary: () => API.get('/employee/leaves/balance'),
  getLeaveBalance: () => API.get('/employee/leaves/balance'),
  getLeaves: () => API.get('/employee/leaves'),
  requestLeave: (data) => API.post('/employee/leaves', data),
  applyLeave: (data) => employeeAPI.requestLeave(data),
  cancelLeave: (id) => API.delete(`/employee/leaves/${id}`),

  getPayslips: async () => ({ data: { success: true, data: [] } }),
  getPerformance: () => API.get('/employee/performance'),
  createGoal: (data) => API.post('/employee/performance/goals', data),
  updateGoal: (id, data) => API.patch(`/employee/performance/goals/${id}`, data),
  updateGoalProgress: (id, progress) => API.patch(`/employee/performance/goals/${id}`, { progress }),
  deleteGoal: (id) => API.delete(`/employee/performance/goals/${id}`),
  upsertSkill: (data) => API.post('/employee/performance/skills', data),
  deleteSkill: (id) => API.delete(`/employee/performance/skills/${id}`),

  getBenefits: () => API.get('/employee/benefits'),
  submitBenefitClaim: (data) => API.post('/employee/reimbursements', data),
  enrollBenefitPlan: (data) => API.post(`/employee/benefits/${data?.planId || data?.id}/enroll`, data),
  unenrollBenefitPlan: async (data) => ({ data: { success: true, data } }),
  getTasks: () => API.get('/employee/tasks').catch(() => ({ data: { success: true, data: [] } })),

  getTickets: () => API.get('/employee/tickets'),
  createTicket: (data) => API.post('/employee/tickets', data),
  replyTicket: (id, text, attachment) => API.post(`/employee/tickets/${id}/reply`, { text, attachment }),
  deleteTicketMessage: (id, msgId) => API.delete(`/employee/tickets/${id}/messages/${msgId}`),
  getHolidays: () => API.get('/admin/holidays').catch(() => ({ data: { success: true, data: [] } })),
  getAnnouncements: () => API.get('/admin/announcements').catch(() => ({ data: { success: true, data: [] } })),

  getDocuments: () => API.get('/employee/documents'),
  uploadDocument: (data) => API.post('/employee/documents', data),
  uploadDocumentFile: async (formData) => {
    const res = await UploadAPI.post('/employee/documents', formData);
    return res.data;
  },
  deleteDocument: (id) => API.delete(`/employee/documents/${id}`),

  submitResignation: (data) => API.post('/employee/resignation', data),
  getResignation: () => API.get('/employee/resignation'),
  resign: (data) => employeeAPI.submitResignation(data),

  getPolicies: () => API.get('/admin/policies').catch(() => ({ data: { success: true, data: [] } })),
  acknowledgePolicy: (id) => API.post(`/employee/policies/${id}/acknowledge`),
  acceptPolicy: (id) => employeeAPI.acknowledgePolicy(id),

  getSettings: () => API.get('/settings'),
  updateSettings: (data) => API.put('/settings', data),
  updatePassword: (data) => authAPI.changePassword(data),
  requestIncrement: (data) => API.post('/employee/increments', data),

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
  getDashboard: () => API.get('/manager/dashboard'),
  getTeam: () => API.get('/manager/team'),
  addTeamMember: (data) => adminAPI.createUser(data),
  getOrgEmployees: () => API.get('/manager/team'),
  getTeamAttendance: () => API.get('/manager/attendance'),
  addManualAttendance: (data) => API.post('/employee/attendance/clock-in', data),
  getAiAttendanceSummary: () => employeeAPI.aiAttendanceInsights(),

  getTeamLeaves: () => API.get('/manager/leaves'),
  addTeamLeaveRequest: (data) => API.post('/employee/leaves', data),
  reviewLeave: (id, data) => API.patch(`/manager/leaves/${id}/review`, data),

  getTeamTasks: () => API.get('/manager/tasks'),
  assignTask: (data) => API.post('/manager/tasks', data),
  updateTask: (id, data) => API.patch(`/manager/tasks/${id}`, data),
  deleteTask: (id) => API.delete(`/manager/tasks/${id}`),

  getTeamPerformance: async () => {
    const res = await API.get('/employee/performance');
    const goals = Array.isArray(res.data?.data) ? res.data.data : (res.data?.data?.goals || []);
    return { data: { success: true, data: goals } };
  },
  addPerformanceGoal: (data) => API.post('/employee/performance/goals', data),
  updatePerformanceGoal: (id, data) => API.patch(`/employee/performance/goals/${id}`, data),
  deletePerformanceGoal: (id) => API.delete(`/employee/performance/goals/${id}`),

  getTeamReviews: async () => ({ data: { success: true, data: [] } }),
  createTeamReview: async (data) => ({ data: { success: true, data } }),
  updateTeamReview: async (id, data) => ({ data: { success: true, data: { id, ...data } } }),
  deleteTeamReview: async () => ({ data: { success: true, data: { deleted: true } } }),

  getIncrementRequests: () => API.get('/hr/increments'),
  requestSalaryIncrement: (data) => employeeAPI.requestIncrement(data),
  approveIncrementRequest: (id) => API.patch(`/hr/increments/${id}/review`, { status: 'Approved' }),
  rejectIncrementRequest: (id) => API.patch(`/hr/increments/${id}/review`, { status: 'Rejected' }),

  getResignations: () => API.get('/hr/exits'),
  reviewResignation: (id, data) => API.patch(`/hr/exits/${id}`, data),
  getManagerReimbursements: () => API.get('/manager/reimbursements'),
  reviewManagerReimbursement: (id, data) => API.patch(`/manager/reimbursements/${id}/review`, data),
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

  getAllEmployees: () => adminAPI.getAllUsers(),
  onboardEmployee: (data) => adminAPI.createUser({ ...data, role: 'EMPLOYEE' }),
  deactivateEmployee: (id) => adminAPI.toggleUserActive(id),

  getAllLeaves: () => API.get('/hr/leaves'),
  createLeave: (data) => employeeAPI.requestLeave(data),
  reviewLeave: (id, data) => API.patch(`/hr/leaves/${id}/review`, data),

  getAllTickets: () => API.get('/hr/tickets'),
  createTicket: (data) => employeeAPI.createTicket(data),
  replyTicket: (id, data) => API.post(`/hr/tickets/${id}/reply`, data),
  updateTicketStatus: (id, data) => API.patch(`/hr/tickets/${id}/status`, data),

  getOffers: async () => ({ data: { success: true, data: [] } }),
  createOffer: (data) => API.post('/hr/offers', data),
  updateOffer: (id, data) => API.patch(`/hr/offers/${id}`, data),
  deleteOffer: (id) => API.delete(`/hr/offers/${id}`),

  getOnboarding: () => API.get('/hr/onboarding'),
  createOnboarding: (data) => API.post('/hr/onboarding', data),
  updateOnboarding: (id, data) => API.patch(`/hr/onboarding/${id}`, data),
  deleteOnboarding: (id) => API.delete(`/hr/onboarding/${id}`),
  remindManager: async () => ({ data: { success: true, data: { reminded: true } } }),
  sendWelcomeEmail: async () => ({ data: { success: true, data: { sent: true } } }),
  getReports: () => API.get('/admin/reports/data'),

  getIncrementRequests: () => API.get('/hr/increments'),
  approveIncrement: (id) => API.patch(`/hr/increments/${id}/review`, { status: 'Approved' }),
  rejectIncrement: (id) => API.patch(`/hr/increments/${id}/review`, { status: 'Rejected' }),
  getPayrollSnapshots: async () => ({ data: { success: true, data: [] } }),
  runPayroll: (data) => API.post('/hr/payroll/run', data),
  runPayrollBatch: (data) => API.post('/hr/payroll/run', data),
  finalizePayroll: (id) => API.post(`/hr/payroll/${id}/finalize`),

  getCandidateAiSummary: async () => ({ data: { success: true, data: { summary: 'Strong alignment.' } } }),
  promoteCandidate: async (id, data) => ({ data: { success: true, data: { promoted: true, id, ...data } } }),
  initiateTermination: (data) => employeeAPI.submitResignation(data),
  getExits: () => API.get('/hr/exits'),
  updateClearanceStatus: (id, data) => API.patch(`/hr/exits/${id}`, data),
  finalizeExit: (id) => API.patch(`/hr/exits/${id}`, { status: 'Completed' }),
  reviewResignationHr: (id, data) => API.patch(`/hr/exits/${id}`, data),
  confirmProbation: async () => ({ data: { success: true, data: { confirmed: true } } }),
  extendProbation: async () => ({ data: { success: true, data: { extended: true } } }),
};

// ============================================================
// ADMIN APIs
// ============================================================
export const adminAPI = {
  completeOrgSetup: () => API.patch('/admin/organization', { setupComplete: true }),
  getDashboardStats: () => API.get('/admin/stats'),
  getStats: () => API.get('/admin/stats'),

  getOrganization: () => API.get('/admin/organization'),
  createOrganization: (data) => API.patch('/admin/organization', data),
  updateOrganization: (_id, data) => API.patch('/admin/organization', data),
  uploadOrganizationLogo: (formData) => API.post('/admin/organization/logo', formData),
  deleteOrganizationLogo: () => API.patch('/admin/organization', { logoUrl: null }),
  getSettings: () => API.get('/settings'),
  updateSettings: (data) => API.put('/settings', data),
  resetSettings: () => API.put('/settings', {}),

  getDepartments: () => API.get('/admin/departments'),
  createDepartment: (data) => API.post('/admin/departments', data),
  updateDepartment: (id, data) => API.patch(`/admin/departments/${id}`, data),
  deleteDepartment: (id) => API.delete(`/admin/departments/${id}`),

  getLocations: () => API.get('/admin/locations'),
  createLocation: (data) => API.post('/admin/locations', data),
  updateLocation: (id, data) => API.patch(`/admin/locations/${id}`, data),
  deleteLocation: (id) => API.delete(`/admin/locations/${id}`),

  getOrgChart: async (params = {}) => {
    const [usersRes, deptsRes] = await Promise.all([adminAPI.getAllUsers(), adminAPI.getDepartments()]);
    const users = usersRes.data?.data || [];
    const departments = deptsRes.data?.data || [];
    const mapEmp = (u, deptName) => ({
      id: u.id,
      type: 'employee',
      name: u.employeeProfile?.fullName || u.name || u.email,
      email: u.email,
      phone: u.employeeProfile?.phone || '',
      role: u.role,
      designation: u.employeeProfile?.designation || u.role,
      department: deptName || u.employeeProfile?.department?.name || 'Unassigned',
      departmentId: u.employeeProfile?.departmentId || u.employeeProfile?.department?.id || null,
      location: u.location || u.employeeProfile?.location?.name || '',
      empId: u.employeeProfile?.employeeId || '',
      status: u.status || (u.isActive ? 'Active' : 'Inactive'),
      img: u.avatar || u.employeeProfile?.avatarUrl || '',
      joinDate: u.employeeProfile?.joiningDate || u.createdAt,
      children: [],
    });

    const deptNodes = departments.map((dept) => {
      const deptEmps = users
        .filter((u) => {
          const empDeptId = u.employeeProfile?.departmentId || u.employeeProfile?.department?.id;
          const empDeptName = u.employeeProfile?.department?.name;
          return empDeptId === dept.id || (empDeptName && empDeptName === dept.name);
        })
        .map((u) => mapEmp(u, dept.name));

      return {
        id: dept.id,
        type: 'department',
        name: dept.name,
        code: dept.code || '',
        color: dept.color || '#4f46e5',
        head: dept.head || '',
        description: dept.description || '',
        children: [],
        employees: deptEmps,
      };
    });

    const unassignedEmps = users
      .filter((u) => {
        const empDeptId = u.employeeProfile?.departmentId || u.employeeProfile?.department?.id;
        return !empDeptId || !departments.some((d) => d.id === empDeptId);
      })
      .map((u) => mapEmp(u, 'Unassigned'));

    const fullTree = unassignedEmps.length > 0
      ? [
          ...deptNodes,
          {
            id: 'unassigned',
            type: 'department',
            name: 'Unassigned',
            code: 'GEN',
            color: '#64708a',
            head: '',
            description: 'Employees without a department',
            children: [],
            employees: unassignedEmps,
          },
        ]
      : deptNodes;

    const tree = params?.departmentId
      ? fullTree.filter((d) => d.id === params.departmentId)
      : fullTree;

    return {
      data: {
        success: true,
        data: {
          tree,
          stats: {
            totalDepartments: departments.length,
            totalEmployees: users.length,
          },
        },
      },
    };
  },

  getAllUsers: () => API.get('/admin/users'),
  createUser: (data) => API.post('/admin/users', data),
  updateUser: (id, data) => API.patch(`/admin/users/${id}`, data),
  changeUserRole: (id, data) => API.patch(`/admin/users/${id}`, data),
  revokeUserRole: (id) => API.patch(`/admin/users/${id}`, { role: 'EMPLOYEE' }),
  toggleUserActive: (id) => API.post(`/admin/users/${id}/toggle-active`),
  deleteUser: (id) => API.delete(`/admin/users/${id}`),

  getAllPayslips: async () => ({ data: { success: true, data: [] } }),
  generatePayslip: hrAPI.runPayroll,
  markPayslipPaid: hrAPI.finalizePayroll,

  getAuditLogs: () => API.get('/admin/audit-logs'),

  getPolicies: () => API.get('/admin/policies'),
  createPolicy: (data) => API.post('/admin/policies', data),
  updatePolicy: (id, data) => API.patch(`/admin/policies/${id}`, data),
  deletePolicy: (id) => API.delete(`/admin/policies/${id}`),
  toggleArchivePolicy: (id) => API.patch(`/admin/policies/${id}`, { status: 'Archived' }),
  renewPolicy: (id, data) => API.patch(`/admin/policies/${id}`, data),
  sendPolicyReminder: async () => ({ data: { success: true, data: { sent: true } } }),
  resolvePolicy: (id) => API.patch(`/admin/policies/${id}`, { status: 'Resolved' }),

  getRoles: () => API.get('/admin/roles'),
  getRoleHistory: async () => ({ data: { success: true, data: [] } }),
  createRole: (data) => API.post('/admin/roles', data),
  updateRole: (id, data) => API.patch(`/admin/roles/${id}`, data),
  deleteRole: (id) => API.delete(`/admin/roles/${id}`),
  duplicateRole: async (id) => ({ data: { success: true, data: { id } } }),
  archiveRole: (id) => API.patch(`/admin/roles/${id}`, { archived: true }),
  restoreRole: (id) => API.patch(`/admin/roles/${id}`, { archived: false }),
  exportRole: async () => ({ data: { success: true, data: {} } }),
  importRole: (data) => API.post('/admin/roles', data),

  getHolidays: () => API.get('/admin/holidays'),
  createHoliday: (data) => API.post('/admin/holidays', data),
  updateHoliday: (id, data) => API.patch(`/admin/holidays/${id}`, data),
  deleteHoliday: (id) => API.delete(`/admin/holidays/${id}`),

  getCalendars: () => API.get('/admin/calendars'),
  createCalendar: (data) => API.post('/admin/calendars', data),
  updateCalendar: (id, data) => API.patch(`/admin/calendars/${id}`, data),
  deleteCalendar: (id) => API.delete(`/admin/calendars/${id}`),
  assignCalendar: async (data) => ({ data: { success: true, data } }),
  removeAssignment: async () => ({ data: { success: true, data: { removed: true } } }),

  getShifts: async () => {
    const res = await API.get('/admin/shifts');
    return { data: res.data?.data || [] };
  },
  createShift: (data) => API.post('/admin/shifts', data),
  updateShift: (id, data) => API.patch(`/admin/shifts/${id}`, data),
  deleteShift: (id) => API.delete(`/admin/shifts/${id}`),

  getOvertimePolicies: async () => {
    const res = await API.get('/admin/overtime-policies');
    return { data: res.data?.data || [] };
  },
  createOvertimePolicy: (data) => API.post('/admin/overtime-policies', data),
  updateOvertimePolicy: (id, data) => API.patch(`/admin/overtime-policies/${id}`, data),
  deleteOvertimePolicy: (id) => API.delete(`/admin/overtime-policies/${id}`),

  getBenefits: () => API.get('/admin/benefits'),
  createBenefit: (data) => API.post('/admin/benefits', data),
  updateBenefit: (id, data) => API.patch(`/admin/benefits/${id}`, data),
  deleteBenefit: (id) => API.delete(`/admin/benefits/${id}`),

  getAiModules: async () => ({ data: { success: true, data: [] } }),
  updateAiModule: async (id, data) => ({ data: { success: true, data: { id, ...data } } }),
  getAiLogs: async () => ({ data: { success: true, data: [] } }),
  createAiLog: async (data) => ({ data: { success: true, data } }),

  getIntegrations: () => API.get('/admin/integrations'),
  createIntegration: (data) => API.post('/admin/integrations', data),
  updateIntegration: (id, data) => API.patch(`/admin/integrations/${id}`, data),
  deleteIntegration: (id) => API.delete(`/admin/integrations/${id}`),

  getBillingPlan: async () => ({ data: { success: true, data: null } }),
  updateBillingPlan: async (_id, data) => ({ data: { success: true, data } }),
  getInvoices: async () => ({ data: { success: true, data: [] } }),
  createInvoice: async (data) => ({ data: { success: true, data } }),
  updateInvoice: async (id, data) => ({ data: { success: true, data: { id, ...data } } }),
  deleteInvoice: async () => ({ data: { success: true, data: { deleted: true } } }),
  exportInvoices: async () => ({ data: new Blob(['[]'], { type: 'application/json' }) }),
  getPaymentMethod: async () => ({ data: { success: true, data: null } }),
  savePaymentMethod: async (data) => ({ data: { success: true, data } }),

  getAllAttendance: () => API.get('/admin/attendance'),
  addManualAttendance: (data) => API.post('/employee/attendance/clock-in', data),
  updateAttendance: (id, data) => API.patch(`/admin/attendance/${id}`, data),
  deleteAttendance: (id) => API.delete(`/admin/attendance/${id}`),
  getAllLeaves: () => API.get('/hr/leaves'),
  reviewLeave: (id, data) => API.patch(`/hr/leaves/${id}/review`, data),
  getSalaryComponents: () => payrollConfigAPI.getComponents(),
  getDeductions: () => payrollConfigAPI.getDeductions(),

  getResignations: () => API.get('/hr/exits'),
  overrideResignation: (id, data) => API.patch(`/hr/exits/${id}`, data),

  getReports: async () => ({ data: { success: true, data: [] } }),
  createReport: async (data) => ({ data: { success: true, data } }),
  deleteReport: async () => ({ data: { success: true, data: { deleted: true } } }),
  getReportData: () => API.get('/admin/reports/data'),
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
  getSettings: () => API.get('/settings'),
  updateSettings: (data) => API.put('/settings', data),
};

export const notificationAPI = {
  getNotifications: () => API.get('/notifications'),
  markAsRead: (id) => API.patch(`/notifications/${id}/read`),
  markAllAsRead: () => API.post('/notifications/read-all'),
  deleteNotification: (id) => API.delete(`/notifications/${id}`),
  clearAllNotifications: () => API.post('/notifications/read-all'),
};

export const reimbursementAPI = {
  getFinalApprovals: () => API.get('/reimbursements/final-approvals'),
  reviewFinalApproval: (id, data) => API.patch(`/reimbursements/${id}/review`, data),
  processPayment: (id) => API.post(`/reimbursements/${id}/pay`),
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
  getBackups: () => API.get('/backups'),
  createBackup: (data) => API.post('/backups', data),
  getStatus: async () => ({ data: { success: true, data: { status: 'COMPLETED' } } }),
  deleteBackup: (id) => API.delete(`/backups/${id}`),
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
  getWorkflows: () => API.get('/workflows'),
  getWorkflowByModule: async (module) => {
    const res = await API.get('/workflows');
    const match = (res.data?.data || []).find((w) => w.module === module) || null;
    return { data: { success: true, data: match } };
  },
  createWorkflow: (data) => API.post('/workflows', data),
  updateWorkflow: (id, data) => API.patch(`/workflows/${id}`, data),
  toggleStatus: (id, isActive, status) => API.patch(`/workflows/${id}`, { isActive, status }),
  archiveWorkflow: (id) => API.patch(`/workflows/${id}`, { isActive: false, status: 'ARCHIVED' }),
  unarchiveWorkflow: (id) => API.patch(`/workflows/${id}`, { isActive: true, status: 'ACTIVE' }),
  hardDeleteWorkflow: (id) => API.delete(`/workflows/${id}`),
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
