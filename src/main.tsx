import { ViteReactSSG } from 'vite-react-ssg';
import { makeCreateRouter } from './lib/staticRouter';
import { routes } from './routes';
import './styles/index.css';

export const createRoot = ViteReactSSG({
  routes,
  future: { v7_startTransition: false },
  // Route ids are assigned to `routes` before the router is created, so own loaders are found by id.
  customCreateRouter: makeCreateRouter(routes),
});
