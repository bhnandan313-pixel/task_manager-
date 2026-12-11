const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const config = {
    ...options,
    headers,
  };

  if (config.body && typeof config.body === 'object' && !(config.body instanceof FormData)) {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(url, config);
    const contentType = response.headers.get('content-type');
    let data = null;

    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    if (!response.ok) {
      const errorMsg = (data && data.error) || (data && data.message) || `HTTP error! status: ${response.status}`;
      throw new Error(errorMsg);
    }

    return data;
  } catch (error) {
    console.error(`API Error on [${options.method || 'GET'}] ${endpoint}:`, error.message);
    throw error;
  }
}

export const trackerApi = {
  getSummary: (date) => {
    const query = date ? `?date=${encodeURIComponent(date)}` : '';
    return apiRequest(`/api/summary${query}`);
  },

  getHabits: (date) => {
    const query = date ? `?date=${encodeURIComponent(date)}` : '';
    return apiRequest(`/api/habits${query}`);
  },

  createHabit: (payload) => {
    return apiRequest('/api/habits', {
      method: 'POST',
      body: payload,
    });
  },

  updateHabit: (id, payload) => {
    return apiRequest(`/api/habits/${id}`, {
      method: 'PUT',
      body: payload,
    });
  },

  toggleHabit: (id, date) => {
    return apiRequest(`/api/habits/${id}/toggle`, {
      method: 'PATCH',
      body: date ? { date } : {},
    });
  },

  deleteHabit: (id) => {
    return apiRequest(`/api/habits/${id}`, {
      method: 'DELETE',
    });
  },

  getTasks: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.status && filters.status !== 'all') {
      params.append('status', filters.status);
    }
    if (filters.priority && filters.priority !== 'All') {
      params.append('priority', filters.priority);
    }
    const query = params.toString() ? `?${params.toString()}` : '';
    return apiRequest(`/api/tasks${query}`);
  },

  createTask: (payload) => {
    return apiRequest('/api/tasks', {
      method: 'POST',
      body: payload,
    });
  },

  updateTask: (id, payload) => {
    return apiRequest(`/api/tasks/${id}`, {
      method: 'PUT',
      body: payload,
    });
  },

  toggleTask: (id) => {
    return apiRequest(`/api/tasks/${id}/toggle`, {
      method: 'PATCH',
      body: {},
    });
  },

  deleteTask: (id) => {
    return apiRequest(`/api/tasks/${id}`, {
      method: 'DELETE',
    });
  },
};
