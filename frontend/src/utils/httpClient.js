export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getActiveToken = () => {
  return sessionStorage.getItem('hcm_token') || localStorage.getItem('hcm_token');
};

export const httpRequest = async (method, path, body = undefined, options = {}) => {
  const token = getActiveToken();
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const url = path.startsWith('http') ? path : `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;

  const response = await fetch(url, {
    method,
    headers,
    ...(body !== undefined && method !== 'GET' && method !== 'HEAD'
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
    if (response.status === 401 && !path.includes('/auth/login')) {
      window.dispatchEvent(new Event('hcm_unauthorized'));
    }
    const err = new Error(data?.message || `Request failed with status ${response.status}`);
    err.response = { status: response.status, data };
    throw err;
  }

  return { data };
};
