import { siteConfig } from './config';

/**
 * Lightweight API client prepared for future backend / CMS integration.
 * No endpoints are assumed while backend/ is empty.
 */
export async function apiRequest(endpoint, options = {}) {
  if (!siteConfig.apiBaseUrl) {
    throw new Error(
      'VITE_API_BASE_URL is not configured. Connect a backend service before calling apiRequest.'
    );
  }

  const response = await fetch(`${siteConfig.apiBaseUrl}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return response.json();
}
