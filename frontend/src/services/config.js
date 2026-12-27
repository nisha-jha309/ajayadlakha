export const siteConfig = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '',
  contactEmail:
    import.meta.env.VITE_CONTACT_EMAIL || 'ajay.adlakha@infinityadvt.com',
};

export function normalizeDigits(phone = '') {
  return String(phone || '').replace(/\D/g, '');
}

export function formatPhoneDisplay(phone = '') {
  const digits = normalizeDigits(phone);
  if (!digits) return '';
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

export function getWhatsAppUrl(message = '', phone = '') {
  const digits = normalizeDigits(phone || siteConfig.whatsappNumber);
  const base = digits ? `https://wa.me/${digits}` : 'https://wa.me/';
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
