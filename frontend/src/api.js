export const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || 'https://smart-career-guidance-system-thig.onrender.com/api'
).replace(/\/$/, '');

export const apiCall = async (endpoint, options = {}) => {
  const { getToken } = options.auth || {};
  const token = getToken ? await getToken() : null;

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
};
