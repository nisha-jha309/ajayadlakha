import { siteConfig } from './config';

function getBase() {
  return siteConfig.apiBaseUrl ? siteConfig.apiBaseUrl.replace(/\/$/, '') : '';
}

async function jsonRequest(path, options = {}) {
  const response = await fetch(`${getBase()}${path}`, {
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
    const err = new Error(
      payload?.error || `Request failed with status ${response.status}`
    );
    err.status = response.status;
    err.payload = payload;
    throw err;
  }

  return payload;
}

export function formatFileSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const mediaApi = {
  list: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
    });
    return jsonRequest(`/api/admin/media?${qs.toString()}`);
  },

  get: (id) => jsonRequest(`/api/admin/media/${id}`),

  update: (id, data) =>
    jsonRequest(`/api/admin/media/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  remove: (id, { force = false } = {}) =>
    jsonRequest(`/api/admin/media/${id}${force ? '?force=true' : ''}`, {
      method: 'DELETE',
    }),

  bulkDelete: (ids, { force = false } = {}) =>
    jsonRequest('/api/admin/media/bulk-delete', {
      method: 'POST',
      body: JSON.stringify({ ids, force }),
    }),

  upload: (files, { folderId = null, onProgress } = {}) =>
    new Promise((resolve, reject) => {
      const formData = new FormData();
      Array.from(files).forEach((file) => formData.append('files', file));
      if (folderId && folderId !== 'all' && folderId !== 'unfiled') {
        formData.append('folderId', folderId);
      }

      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${getBase()}/api/admin/media/upload`, true);
      xhr.withCredentials = true;

      if (onProgress && xhr.upload) {
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) {
            onProgress(Math.round((e.loaded / e.total) * 100));
          }
        };
      }

      xhr.onload = () => {
        try {
          const data = JSON.parse(xhr.responseText || '{}');
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(data);
          } else {
            reject(new Error(data.error || `Upload failed (${xhr.status})`));
          }
        } catch {
          reject(new Error(`Upload failed (${xhr.status})`));
        }
      };

      xhr.onerror = () => reject(new Error('Network error during upload.'));
      xhr.send(formData);
    }),

  replace: (id, file, { onProgress } = {}) =>
    new Promise((resolve, reject) => {
      const formData = new FormData();
      formData.append('file', file);

      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${getBase()}/api/admin/media/${id}/replace`, true);
      xhr.withCredentials = true;

      if (onProgress && xhr.upload) {
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) {
            onProgress(Math.round((e.loaded / e.total) * 100));
          }
        };
      }

      xhr.onload = () => {
        try {
          const data = JSON.parse(xhr.responseText || '{}');
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(data);
          } else {
            reject(new Error(data.error || `Replace failed (${xhr.status})`));
          }
        } catch {
          reject(new Error(`Replace failed (${xhr.status})`));
        }
      };

      xhr.onerror = () => reject(new Error('Network error during replace.'));
      xhr.send(formData);
    }),

  listFolders: () => jsonRequest('/api/admin/media/folders'),

  createFolder: (name) =>
    jsonRequest('/api/admin/media/folders', {
      method: 'POST',
      body: JSON.stringify({ name }),
    }),

  renameFolder: (id, name) =>
    jsonRequest(`/api/admin/media/folders/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ name }),
    }),

  deleteFolder: (id) =>
    jsonRequest(`/api/admin/media/folders/${id}`, {
      method: 'DELETE',
    }),
};
