const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

async function request(path, { method = 'GET', token, data } = {}) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: data ? JSON.stringify(data) : undefined,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) return json;
    return json;
  } catch (e) {
    console.error('API error', e);
    return null;
  }
}

export default {
  get: (path, token) => request(path, { method: 'GET', token }),
  post: (path, data, token) => request(path, { method: 'POST', token, data }),
  put: (path, data, token) => request(path, { method: 'PUT', token, data }),
  delete: (path, token) => request(path, { method: 'DELETE', token }),
};
