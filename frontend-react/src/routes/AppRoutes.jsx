import { Route, Routes } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import Home from '@/pages/Home/Home';
import Work from '@/pages/Work/Work';
import WorkDetails from '@/pages/Work/WorkDetails';
import Insights from '@/pages/Insights/Insights';
import BlogDetail from '@/pages/InsightDetail/BlogDetail';
import PrivacyPolicy from '@/pages/PrivacyPolicy/PrivacyPolicy';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<WorkDetails />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/insights/:slug" element={<BlogDetail />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

