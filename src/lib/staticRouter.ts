import { createBrowserRouter } from 'react-router-dom';

type CreateBrowserRouter = typeof createBrowserRouter;
type DataRoute = Parameters<CreateBrowserRouter>[0][number];

/**
 * vite-react-ssg wraps every route of the pre-rendered site in an async "static loader" that
 * fetches a data manifest. This site has no loaders (the manifest is always `{}`), but the
 * wrapper still makes every click wait on a fetch and an async router tick before the next page
 * renders, which shows as a stutter and breaks the shared-element morph. Drop the wrapper from
 * routes that never had a loader of their own, so a page change renders on the click itself.
 */
export function routesWithOwnLoaders(routes: readonly { id?: string; loader?: unknown; children?: unknown }[]) {
  const ids = new Set<string>();
  const walk = (list: readonly { id?: string; loader?: unknown; children?: unknown }[]) => {
    for (const r of list) {
      if (r.loader && r.id) ids.add(r.id);
      if (Array.isArray(r.children)) walk(r.children);
    }
  };
  walk(routes);
  return ids;
}

export function stripStaticLoaders(routes: DataRoute[], keep: Set<string>): DataRoute[] {
  return routes.map((route) => {
    const next = { ...route } as DataRoute & { loader?: unknown; children?: DataRoute[] };
    if (next.id && !keep.has(next.id)) delete next.loader;
    if (Array.isArray(next.children)) next.children = stripStaticLoaders(next.children, keep);
    return next as DataRoute;
  });
}

/** createBrowserRouter for ViteReactSSG's customCreateRouter, without the empty static loaders. */
export function makeCreateRouter(
  appRoutes: readonly { id?: string; loader?: unknown; children?: unknown }[],
): CreateBrowserRouter {
  return (routes, opts) => createBrowserRouter(stripStaticLoaders(routes, routesWithOwnLoaders(appRoutes)), opts);
}
