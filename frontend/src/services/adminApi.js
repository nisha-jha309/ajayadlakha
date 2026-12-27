import { siteConfig } from './config';

async function request(path, options = {}) {
  const base = siteConfig.apiBaseUrl ? siteConfig.apiBaseUrl.replace(/\/$/, '') : '';
  const response = await fetch(`${base}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const isJson = response.headers
    .get('content-type')
    ?.includes('application/json');
  const payload = isJson ? await response.json() : null;

  if (!response.ok) {
    const error = new Error(
      payload?.error || `Request failed with status ${response.status}`
    );
    error.status = response.status;
    throw error;
  }

  return payload;
}

export const authApi = {
  me: () => request('/api/auth/me'),
  login: (credentials) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
};

export const worksApi = {
  list: (sort = 'asc') => request(`/api/admin/works?sort=${sort}`),
  get: (id) => request(`/api/admin/works/${id}`),
  create: (data) =>
    request('/api/admin/works', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    request(`/api/admin/works/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  remove: (id) =>
    request(`/api/admin/works/${id}`, {
      method: 'DELETE',
    }),
  reorder: (orderedIds) =>
    request('/api/admin/works/reorder', {
      method: 'PATCH',
      body: JSON.stringify({ orderedIds }),
    }),
  move: (id, position, sort = 'asc') =>
    request(`/api/admin/works/${id}/move?sort=${sort}`, {
      method: 'PATCH',
      body: JSON.stringify({ position }),
    }),
};

export const blogsApi = {
  list: (sort = 'asc') => request(`/api/admin/blogs?sort=${sort}`),
  get: (id) => request(`/api/admin/blogs/${id}`),
  create: (data) =>
    request('/api/admin/blogs', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    request(`/api/admin/blogs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  remove: (id) =>
    request(`/api/admin/blogs/${id}`, {
      method: 'DELETE',
    }),
  reorder: (orderedIds) =>
    request('/api/admin/blogs/reorder', {
      method: 'PATCH',
      body: JSON.stringify({ orderedIds }),
    }),
  move: (id, position, sort = 'asc') =>
    request(`/api/admin/blogs/${id}/move?sort=${sort}`, {
      method: 'PATCH',
      body: JSON.stringify({ position }),
    }),
};

export const homepageApi = {
  list: () => request('/api/admin/homepage'),
  update: (key, data) =>
    request(`/api/admin/homepage/${encodeURIComponent(key)}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  reorder: (orderedKeys) =>
    request('/api/admin/homepage/reorder', {
      method: 'PATCH',
      body: JSON.stringify({ orderedKeys }),
    }),
};

export const settingsApi = {
  get: () => request('/api/admin/settings'),
  update: (data) =>
    request('/api/admin/settings', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

export const leadsApi = {
  list: () => request('/api/admin/leads'),
  remove: (id) =>
    request(`/api/admin/leads/${id}`, {
      method: 'DELETE',
    }),
};
