import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { SiteSettingsProvider } from '@/context/SiteSettingsContext';
import ScrollToTop from '@/components/common/ScrollToTop';
import AppRoutes from '@/routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SiteSettingsProvider>
          <ScrollToTop />
          <AppRoutes />
        </SiteSettingsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
