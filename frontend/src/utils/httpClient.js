export const API_BASE_URL = import.meta.env?.VITE_API_URL || 'http://localhost:5000/api';

export const getActiveToken = () => {
  return sessionStorage.getItem('hcm_token') || localStorage.getItem('hcm_token');
};

const inFlightGets = new Map();
const recentGetCache = new Map();
const inFlightMutations = new Map();
const GET_CACHE_TTL_MS = 2000;

export const clearHttpCache = () => {
  recentGetCache.clear();
};

const ROUTE_MODULE_MAP = [
  ['/admin/dashboard', 'adminDashboard'],
  ['/admin/org-chart', 'adminOrgChart'],
  ['/admin/org', 'adminOrganization'],
  ['/admin/departments', 'adminDepartments'],
  ['/admin/locations', 'adminLocations'],
  ['/admin/users', 'adminUsers'],
  ['/admin/attendance', 'adminAttendance'],
  ['/admin/shifts', 'adminShifts'],
  ['/admin/overtime', 'adminOvertime'],
  ['/admin/compliance', 'adminCompliance'],
  ['/admin/resignations', 'adminResignations'],
  ['/admin/reimbursements', 'adminReimbursements'],
  ['/admin/workflows', 'adminWorkflows'],
  ['/admin/audit', 'adminAudit'],
  ['/admin/reports', 'adminReports'],
  ['/admin/backup', 'adminBackup'],
  ['/admin/settings', 'adminSettings'],
  ['/employee/dashboard', 'employeeDashboard'],
  ['/employee/attendance', 'employeeAttendance'],
  ['/employee/profile', 'employeeProfile'],
  ['/employee/leave', 'employeeLeave'],
  ['/employee/documents', 'employeeDocuments'],
  ['/employee/performance', 'employeePerformance'],
  ['/employee/help', 'employeeHelp'],
  ['/employee/compliance', 'employeeCompliance'],
  ['/employee/resignation', 'employeeResignation'],
  ['/manager/dashboard', 'managerDashboard'],
  ['/manager/team', 'managerTeam'],
  ['/manager/attendance', 'managerAttendance'],
  ['/manager/approvals', 'managerApprovals'],
  ['/manager/kpi', 'managerKPI'],
  ['/manager/tasks', 'managerTasks'],
  ['/manager/reviews', 'managerReviews'],
  ['/manager/resignations', 'managerResignations'],
  ['/manager/reimbursements', 'managerReimbursements'],
  ['/manager/reports', 'managerReports'],
  ['/hr/dashboard', 'hrDashboard'],
  ['/hr/onboarding', 'hrOnboarding'],
  ['/hr/offboarding', 'hrOffboarding'],
  ['/hr/approvals', 'hrApprovals'],
  ['/hr/reports', 'hrReports'],
  ['/hr/messages', 'hrMessages'],
];

const resolveModuleName = (options) => {
  if (options?.moduleName) return options.moduleName;
  if (options?.headers?.['X-Module-Name']) return options.headers['X-Module-Name'];
  if (typeof window !== 'undefined' && window.location?.pathname) {
    const p = window.location.pathname;
    const match = ROUTE_MODULE_MAP.find(([prefix]) => p.startsWith(prefix));
    if (match) return match[1];
  }
  return null;
};

export const httpRequest = async (method, path, body = undefined, options = {}) => {
  const upperMethod = String(method || 'GET').toUpperCase();
  const token = getActiveToken();
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const url = path.startsWith('http') ? path : `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const requestKey = `${upperMethod}::${token || 'anon'}::${url}`;
  const moduleName = resolveModuleName(options);

  // Deduplicate simultaneous & immediate-burst GET requests (e.g. StrictMode / parent+child mount)
  if (upperMethod === 'GET' && !options.skipCache && options.responseType !== 'blob') {
    const cached = recentGetCache.get(requestKey);
    if (cached && Date.now() - cached.ts < GET_CACHE_TTL_MS) {
      return cached.result;
    }
    if (inFlightGets.has(requestKey)) {
      return inFlightGets.get(requestKey);
    }
  }

  // Prevent rapid double-click duplicate mutations for the same payload
  const mutationKey =
    upperMethod !== 'GET' && !isFormData
      ? `${requestKey}::${body === undefined ? '' : JSON.stringify(body)}`
      : null;
  if (mutationKey && inFlightMutations.has(mutationKey)) {
    return inFlightMutations.get(mutationKey);
  }

  const execute = async () => {
    const headers = {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(moduleName ? { 'X-Module-Name': moduleName } : {}),
      ...(options.headers || {}),
    };

    if (import.meta.env?.DEV) {
      const endpointPath = path.startsWith('/api') ? path : `/api${path.startsWith('/') ? path : `/${path}`}`;
      console.debug(`[API] Module: ${moduleName || 'general'} | Method: ${upperMethod} | Endpoint: ${endpointPath}`);
    }

    const response = await fetch(url, {
      method: upperMethod,
      headers,
      ...(options.signal ? { signal: options.signal } : {}),
      ...(body !== undefined && upperMethod !== 'GET' && upperMethod !== 'HEAD'
        ? { body: isFormData ? body : JSON.stringify(body) }
        : {}),
    });

    if (options.responseType === 'blob') {
      const blob = await response.blob();
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      return { data: blob };
    }

    const data = await response.json().catch(() => ({ success: response.ok }));
    if (!response.ok) {
      if (response.status === 401 && token && !path.includes('/auth/login')) {
        window.dispatchEvent(new Event('hcm_unauthorized'));
      }
      const err = new Error(data?.message || `Request failed with status ${response.status}`);
      err.response = { status: response.status, data };
      throw err;
    }

    const result = { data };
    if (upperMethod === 'GET' && options.responseType !== 'blob') {
      recentGetCache.set(requestKey, { ts: Date.now(), result });
    } else if (upperMethod !== 'GET') {
      recentGetCache.clear();
    }
    return result;
  };

  if (upperMethod === 'GET' && options.responseType !== 'blob') {
    const promise = execute().finally(() => {
      inFlightGets.delete(requestKey);
    });
    inFlightGets.set(requestKey, promise);
    return promise;
  }

  if (mutationKey) {
    const promise = execute().finally(() => {
      inFlightMutations.delete(mutationKey);
    });
    inFlightMutations.set(mutationKey, promise);
    return promise;
  }

  return execute();
};
