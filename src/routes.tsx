import { lazy, Suspense } from 'react';
import type { RouteRecord } from 'vite-react-ssg';
import { Layout } from './components/Layout';
import { CustomPage } from './pages/CustomPage';
import { AboutPage, CaseStudyPage, ContactPage, HomePage, PlansPage, ServicesPage } from './pages/Pages';

const LazyAdminPage = lazy(() => import('./pages/AdminPage'));

function AdminRoute() {
  if (typeof window === 'undefined') {
    return <div className="p-8 font-sans text-sm text-body">Loading TAKTIS Studio...</div>;
  }
  return (
    <Suspense fallback={<div className="p-8 font-sans text-sm text-body">Loading TAKTIS Studio...</div>}>
      <LazyAdminPage />
    </Suspense>
  );
}

// Paths match src/lib/pages.ts; each becomes its own pre-rendered HTML file.
export const routes: RouteRecord[] = [
  {
    path: '/admin',
    Component: AdminRoute,
  },
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'layanan', Component: ServicesPage },
      { path: 'paket', Component: PlansPage },
      { path: 'studi-kasus', Component: CaseStudyPage },
      { path: 'tentang', Component: AboutPage },
      { path: 'kontak', Component: ContactPage },
      { path: '*', Component: CustomPage },
    ],
  },
];
