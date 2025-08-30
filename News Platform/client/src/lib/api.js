const API_BASE = import.meta.env.VITE_API_BASE || '/api';

const baseFetch = async (path, opts={}) => {
  const res = await fetch(`${API_BASE}${path}`, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(opts.headers || {})
    },
    credentials: 'include',
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const fetchNews = ({ category='general', search='' }={}) => baseFetch(`/news?category=${encodeURIComponent(category)}&search=${encodeURIComponent(search)}`);

export const register = (body) => baseFetch('/auth/register', { method: 'POST', body: JSON.stringify(body) });
export const login = (body) => baseFetch('/auth/login', { method: 'POST', body: JSON.stringify(body) });
export const logout = () => baseFetch('/auth/logout', { method: 'POST' });
export const getMe = async () => {
  try {
    const data = await baseFetch('/auth/me');
    return data.user;
  } catch {
    return null;
  }
};
