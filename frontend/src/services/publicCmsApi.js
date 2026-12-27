import { siteConfig } from './config';

function getBase() {
  return siteConfig.apiBaseUrl ? siteConfig.apiBaseUrl.replace(/\/$/, '') : '';
}

async function publicGet(path) {
  try {
    const res = await fetch(`${getBase()}${path}`);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function publicSend(path, method, body) {
  try {
    const res = await fetch(`${getBase()}${path}`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export const publicCmsApi = {
  getSettings: () => publicGet('/api/public/settings'),
  getHomepage: () => publicGet('/api/public/homepage'),
  getWorks: () => publicGet('/api/public/works'),
  getWorkBySlug: (slug) =>
    publicGet(`/api/public/works/${encodeURIComponent(slug)}`),
  getBlogs: () => publicGet('/api/public/blogs'),
  getBlogBySlug: (slug) =>
    publicGet(`/api/public/blogs/${encodeURIComponent(slug)}`),
  submitLead: (data) => publicSend('/api/public/leads', 'POST', data),
  getComments: (slug) =>
    publicGet(`/api/public/blogs/${encodeURIComponent(slug)}/comments`),
  postComment: (slug, data) =>
    publicSend(
      `/api/public/blogs/${encodeURIComponent(slug)}/comments`,
      'POST',
      data
    ),
  voteComment: (id, data) =>
    publicSend(`/api/public/comments/${id}/vote`, 'PATCH', data),
};
