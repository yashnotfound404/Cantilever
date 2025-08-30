import axios from 'axios'

export const api = {
  get: (url, token) => axios.get(url, token? { headers: { Authorization: `Bearer ${token}` } } : undefined),
  post: (url, data, token) => axios.post(url, data, token? { headers: { Authorization: `Bearer ${token}` } } : undefined),
  put: (url, data, token) => axios.put(url, data, token? { headers: { Authorization: `Bearer ${token}` } } : undefined),
  delete: (url, token) => axios.delete(url, token? { headers: { Authorization: `Bearer ${token}` } } : undefined),
}
