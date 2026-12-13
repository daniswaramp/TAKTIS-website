import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './routes';
import './styles/index.css';

export const createRoot = ViteReactSSG({
  routes,
  future: { v7_startTransition: false },
});
