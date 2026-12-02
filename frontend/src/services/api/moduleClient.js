import { httpRequest } from '../../utils/httpClient';

/**
 * Creates a module-scoped HTTP client that tags every request with X-Module-Name
 * for Chrome DevTools Network identification and development logging.
 */
export const createModuleApi = (moduleName) => ({
  get: (url, config = {}) => httpRequest('GET', url, undefined, { ...config, moduleName }),
  post: (url, data, config = {}) => httpRequest('POST', url, data, { ...config, moduleName }),
  put: (url, data, config = {}) => httpRequest('PUT', url, data, { ...config, moduleName }),
  patch: (url, data, config = {}) => httpRequest('PATCH', url, data, { ...config, moduleName }),
  delete: (url, config = {}) => httpRequest('DELETE', url, undefined, { ...config, moduleName }),
});
