// All backend calls live here. Set VITE_API_URL and adjust paths/DTOs to match your Spring Boot controllers.
const BASE = import.meta.env.VITE_API_URL || ''
export const hasApi = Boolean(BASE)
// Login/register stay local until the backend auth module exists. Set VITE_AUTH_API=true then.
export const authApi = import.meta.env.VITE_AUTH_API === 'true'

export async function http(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token')
  const res = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  })
  if (res.status === 401 && token) { localStorage.removeItem('token'); localStorage.removeItem('user'); window.location.reload() }
  if (!res.ok) {
    const text = await res.text()
    let msg = text
    try { const j = JSON.parse(text); msg = j.message || (j.errors && j.errors[0]?.defaultMessage) || j.error } catch {}
    throw new Error(msg || res.statusText)
  }
  return res.status === 204 ? null : res.json()
}

const crud = (p) => ({
  list: () => http(p),
  create: (d) => http(p, { method: 'POST', body: d }),
  update: (id, d) => http(`${p}/${id}`, { method: 'PUT', body: d }),
  remove: (id) => http(`${p}/${id}`, { method: 'DELETE' }),
})

export const api = {
  login: (d) => http('/api/auth/login', { method: 'POST', body: d }),       // -> { token, user }
  register: (d) => http('/api/auth/register', { method: 'POST', body: d }), // -> { token, user }
  seedDemo: (reset = false) => http(`/api/demo/seed?reset=${reset}`, { method: 'POST' }),
  updateProfile: (d) => http('/api/users/me', { method: 'PUT', body: d }),
  leads: crud('/api/leads'),
  campaigns: crud('/api/campaigns'),
}
