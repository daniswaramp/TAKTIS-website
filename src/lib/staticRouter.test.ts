import { describe, expect, it } from 'vitest';
import { routesWithOwnLoaders, stripStaticLoaders } from './staticRouter';

const wrapper = async () => null;
const own = async () => ({ ok: true });

describe('stripStaticLoaders', () => {
  it('drops the generated static loader but keeps a route’s own loader', () => {
    const appRoutes = [
      { id: '0', children: [{ id: '0-0' }, { id: '0-1', loader: own }] },
      { id: '1' },
    ];
    const dataRoutes = [
      { id: '0', loader: wrapper, children: [{ id: '0-0', loader: wrapper }, { id: '0-1', loader: own }] },
      { id: '1', loader: wrapper },
    ];
    const out = stripStaticLoaders(dataRoutes as never, routesWithOwnLoaders(appRoutes)) as unknown as {
      id: string;
      loader?: unknown;
      children?: { id: string; loader?: unknown }[];
    }[];
    expect(out[0].loader).toBeUndefined();
    expect(out[0].children?.[0].loader).toBeUndefined();
    expect(out[0].children?.[1].loader).toBe(own);
    expect(out[1].loader).toBeUndefined();
    // The router's own route objects are left as they were.
    expect(dataRoutes[1].loader).toBe(wrapper);
  });
});

describe('makeCreateRouter', () => {
  it('still drops the wrapper when vite-react-ssg has written ids and loaders onto the app routes', async () => {
    const { makeCreateRouter } = await import('./staticRouter');
    // App routes as written in routes.tsx: no ids, no loaders.
    const appRoutes: { id?: string; loader?: unknown; path?: string; children?: unknown[] }[] = [
      { path: '/', children: [{ path: 'a' }, { path: 'b' }] },
    ];
    const createRouter = makeCreateRouter(appRoutes);
    // vite-react-ssg's convertRoutesToDataRoutes assigns ids and its transform sets `loader`
    // on the same objects before it calls our factory.
    const mutate = (list: typeof appRoutes, parent: string[] = []) =>
      list.forEach((r, i) => {
        r.id = [...parent, String(i)].join('-');
        r.loader = wrapper;
        if (r.children) mutate(r.children as typeof appRoutes, [...parent, String(i)]);
      });
    mutate(appRoutes);
    const dataRoutes = [
      { id: '0', path: '/', loader: wrapper, children: [{ id: '0-0', path: 'a', loader: wrapper }, { id: '0-1', path: 'b', loader: wrapper }] },
    ];
    window.history.replaceState(null, '', '/a');
    const router = createRouter(dataRoutes as never, {});
    const routes = router.routes as unknown as { loader?: unknown; children?: { loader?: unknown }[] }[];
    expect(routes[0].loader).toBeUndefined();
    expect(routes[0].children?.[0].loader).toBeUndefined();
    expect(routes[0].children?.[1].loader).toBeUndefined();
    router.dispose();
  });
});
