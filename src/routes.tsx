import type { RouteRecord } from 'vite-react-ssg';
import { Layout } from './components/Layout';
import { sectorPages } from './lib/pages';
import { AboutPage, CaseStudyPage, ContactPage, HomePage, PlansPage, SectorPage, ServicesPage, SolutionsPage } from './pages/Pages';

// Paths match src/lib/pages.ts; each becomes its own pre-rendered HTML file.
export const routes: RouteRecord[] = [
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'layanan', Component: ServicesPage },
      { path: 'solusi', Component: SolutionsPage },
      ...sectorPages.map(({ id }) => ({ path: `solusi/${id}`, element: <SectorPage id={id} /> })),
      { path: 'paket', Component: PlansPage },
      { path: 'studi-kasus', Component: CaseStudyPage },
      { path: 'tentang', Component: AboutPage },
      { path: 'kontak', Component: ContactPage },
    ],
  },
];
