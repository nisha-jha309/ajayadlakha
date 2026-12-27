import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import AdminLayout from '@/layouts/AdminLayout';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import Home from '@/pages/Home/Home';
import Work from '@/pages/Work/Work';
import WorkDetails from '@/pages/Work/WorkDetails';
import Insights from '@/pages/Insights/Insights';
import BlogDetail from '@/pages/InsightDetail/BlogDetail';
import PrivacyPolicy from '@/pages/PrivacyPolicy/PrivacyPolicy';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';
import AdminLogin from '@/pages/Admin/AdminLogin';
import AdminDashboard from '@/pages/Admin/AdminDashboard';
import WorksManager from '@/pages/Admin/WorksManager';
import BlogsManager from '@/pages/Admin/BlogsManager';
import HomepageManager from '@/pages/Admin/HomepageManager';
import MediaLibrary from '@/pages/Admin/MediaLibrary';
import LeadsManager from '@/pages/Admin/LeadsManager';

function InsightDetailRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/blogs/${slug}`} replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Admin Login (no public Navbar/Footer) */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Admin CMS */}
      <Route path="/admin" element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="works" element={<WorksManager />} />
          <Route path="blogs" element={<BlogsManager />} />
          <Route path="homepage" element={<HomepageManager />} />
          <Route path="media" element={<MediaLibrary />} />
          <Route path="leads" element={<LeadsManager />} />
        </Route>
      </Route>

      {/* Public Website */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<WorkDetails />} />
        <Route path="/blogs" element={<Insights />} />
        <Route path="/blogs/:slug" element={<BlogDetail />} />
        <Route path="/insights" element={<Navigate to="/blogs" replace />} />
        <Route path="/insights/:slug" element={<InsightDetailRedirect />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

