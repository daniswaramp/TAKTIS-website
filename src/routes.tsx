import { lazy, Suspense } from 'react';
import type { RouteRecord } from 'vite-react-ssg';
import { Layout } from './components/Layout';
import { MODULE_CODES } from './data/moduleDemos';
import { CustomPage } from './pages/CustomPage';
import { LegalPage } from './pages/LegalPages';
import { ModuleDetailPage } from './pages/ModuleDetailPage';
import { AboutPage, CaseStudyPage, ContactPage, HomePage, PlansPage, ServicesPage } from './pages/Pages';
import { SectorDetailPage } from './pages/SectorDetailPage';
import { SolusiPage } from './pages/SolusiPage';

const LazyAdminPage = lazy(() => import('./pages/AdminPage'));

function AdminRoute() {
  if (typeof window === 'undefined') {
    return <div className="p-8 font-sans text-sm text-bodyText">Loading TAKTIS Studio...</div>;
  }
  return (
    <Suspense fallback={<div className="p-8 font-sans text-sm text-bodyText">Loading TAKTIS Studio...</div>}>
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
      ...MODULE_CODES.map((code) => ({
        path: `layanan/${code}`,
        element: <ModuleDetailPage code={code} />,
      })),
      { path: 'solusi', Component: SolusiPage },
      { path: 'solusi/fnb-retail', element: <SectorDetailPage sectorId="fnb-retail" /> },
      { path: 'solusi/manufaktur-kecil', element: <SectorDetailPage sectorId="manufaktur-kecil" /> },
      { path: 'solusi/distribusi-logistik', element: <SectorDetailPage sectorId="distribusi-logistik" /> },
      { path: 'solusi/kreator-media', element: <SectorDetailPage sectorId="kreator-media" /> },
      { path: 'solusi/eksportir', element: <SectorDetailPage sectorId="eksportir" /> },
      { path: 'solusi/event-komunitas', element: <SectorDetailPage sectorId="event-komunitas" /> },
      { path: 'solusi/sekolah-pelatihan', element: <SectorDetailPage sectorId="sekolah-pelatihan" /> },
      { path: 'solusi/riset', element: <SectorDetailPage sectorId="riset" /> },
      { path: 'paket', Component: PlansPage },
      { path: 'studi-kasus', Component: CaseStudyPage },
      { path: 'tentang', Component: AboutPage },
      { path: 'kontak', Component: ContactPage },
      { path: 'privasi', element: <LegalPage docId="privasi" /> },
      { path: 'syarat', element: <LegalPage docId="syarat" /> },
      { path: 'cookie', element: <LegalPage docId="cookie" /> },
      { path: 'hapus-data', element: <LegalPage docId="hapus-data" /> },
      { path: '*', Component: CustomPage },
    ],
  },
];
