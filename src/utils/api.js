const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const request = async (endpoint, options = {}) => {
  const url = `${BASE_URL}${endpoint}`;

  const token = localStorage.getItem('token');

  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
    credentials: 'include',
  };

  if (
    config.body &&
    typeof config.body !== 'string' &&
    !(config.body instanceof FormData)
  ) {
    config.body = JSON.stringify(config.body);
  }

  let response;
  try {
    response = await fetch(url, config);
  } catch (networkError) {
    if (networkError.name === 'AbortError') {
      throw new Error('Request timed out. Please try again.');
    }
    throw new Error(
      `Cannot connect to server. Make sure the backend is running on port 5000.`
    );
  }

  let data = {};
  try {
    const text = await response.text();
    data = text ? JSON.parse(text) : {};
  } catch (parseError) {
    if (!response.ok) {
      throw new Error(`Server error (${response.status}). Please try again.`);
    }
    throw new Error('Invalid response from server. Please try again.');
  }

  if (!response.ok) {
    const msg =
      data.message ||
      data.error ||
      data.msg ||
      `Request failed with status ${response.status}`;
    throw new Error(msg);
  }

  if (data && typeof data === 'object' && 'data' in data) {
    return data;
  }

  return {
    statusCode: response.status,
    status: 'success',
    message: data.message || 'Success',
    data,
  };
};

export const api = {
  auth: {
    login: async (email, password) => {
      const res = await request('/auth/login', {
        method: 'POST',
        body: { email, password },
      });
      return {
        ...res,
        data: {
          token: res.data?.token || res.token,
          user: res.data?.user || res.user,
        },
      };
    },

    logout: () =>
      request('/auth/logout', {
        method: 'POST',
      }),

    me: async () => {
      const res = await request('/auth/me', { method: 'GET' });
      return {
        ...res,
        data: {
          user: res.data?.user || res.user || res.data,
        },
      };
    },
  },
};

export default api;

