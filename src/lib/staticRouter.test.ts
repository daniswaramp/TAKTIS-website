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
