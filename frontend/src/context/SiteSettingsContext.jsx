import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { publicCmsApi } from '@/services/publicCmsApi';
import {
  formatPhoneDisplay,
  getWhatsAppUrl as buildWhatsAppUrl,
  normalizeDigits,
  siteConfig,
} from '@/services/config';

const SiteSettingsContext = createContext(null);

export function SiteSettingsProvider({ children }) {
  const [cmsSettings, setCmsSettings] = useState(null);

  const refreshSettings = useCallback(async () => {
    const res = await publicCmsApi.getSettings();
    if (res?.item) {
      setCmsSettings(res.item);
    }
  }, []);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  const value = useMemo(() => {
    // Priority: CMS global setting -> .env fallback
    const whatsappNumber = normalizeDigits(
      cmsSettings?.whatsappNumber || siteConfig.whatsappNumber
    );
    const contactPhone =
      cmsSettings?.contactPhone || formatPhoneDisplay(whatsappNumber);
    const contactEmail =
      cmsSettings?.contactEmail || siteConfig.contactEmail;

    return {
      whatsappNumber,
      contactPhone,
      contactEmail,
      telHref: whatsappNumber ? `tel:+${whatsappNumber}` : '#',
      getWhatsAppUrl: (message = '', overridePhone = '') =>
        buildWhatsAppUrl(message, overridePhone || whatsappNumber),
      refreshSettings,
    };
  }, [cmsSettings, refreshSettings]);

  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  const ctx = useContext(SiteSettingsContext);
  if (!ctx) {
    throw new Error(
      'useSiteSettings must be used inside SiteSettingsProvider.'
    );
  }
  return ctx;
}
