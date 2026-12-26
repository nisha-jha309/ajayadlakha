export const siteConfig = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919210299959',
  contactEmail:
    import.meta.env.VITE_CONTACT_EMAIL || 'ajay.adlakha@infinityadvt.com',
};

export function getWhatsAppUrl(message = '') {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
