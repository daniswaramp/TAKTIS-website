import { useEffect, useState } from 'react';
import type { OpnameItem } from '../content';
import { useContent } from '../i18n';
import { SearchIcon } from './Icons';

type FilterId = 'all' | 'sync' | 'miss';

export function OpnameDemo() {
  const c = useContent();
  const op = c.caseStudy.opname;
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterId>('all');
  const [items, setItems] = useState<OpnameItem[]>(() => op.items.map((item) => ({ ...item })));

  useEffect(() => {
    setItems(op.items.map((item) => ({ ...item })));
  }, [op.items]);

  const query = search.trim().toLowerCase();
  const filtered = items.filter((item) => {
    const matchesText = item.code.toLowerCase().includes(query) || item.name.toLowerCase().includes(query);
    const matchesStatus =
      filter === 'all' ||
      (filter === 'sync' && item.status === 'Sinkron') ||
      (filter === 'miss' && item.status !== 'Sinkron');
    return matchesText && matchesStatus;
  });

  const syncCount = items.filter((i) => i.status === 'Sinkron').length;
  const pct = Math.round((syncCount / Math.max(1, items.length)) * 100);

  const toggleStatus = (code: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.code === code
          ? { ...item, status: item.status === 'Sinkron' ? 'Data hilang' : 'Sinkron' }
          : item,
      ),
    );
  };

  return (
    <div className="surface-card outer-squircle p-4 shadow-elevated sm:p-5">
      <div className="mb-4 flex items-center justify-between px-1">
        <div>
          <h3 className="text-sm font-semibold text-foreground">{op.cardTitle}</h3>
          <p className="text-xs text-muted">{op.cardSubtitle}</p>
        </div>
        <div className="text-right tabular-nums">
          <span className="block text-xs text-muted">{op.progressText}</span>
          <span data-testid="opname-pct" className="text-sm font-semibold text-foreground">
            {pct}%
          </span>
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="demo-search" className="mb-1.5 block text-xs font-medium text-muted">
          {op.searchLabel}
        </label>
        <div className="relative flex items-center">
          <SearchIcon className="pointer-events-none absolute start-3 h-4 w-4 text-muted" />
          <input
            id="demo-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={op.searchPlaceholder}
            className="inner-squircle min-h-[44px] w-full bg-surfaceTint py-2 pe-3.5 ps-9 text-sm text-foreground placeholder:text-subtleText focus:outline-none focus:ring-2 focus:ring-accentHover/40"
          />
        </div>
      </div>

      <div className="mb-3 flex items-center gap-1.5" role="group" aria-label={op.filterAria}>
        {op.filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={`btn-tactile rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                active ? 'bg-accent text-accentForeground' : 'bg-surfaceTint text-muted hover-text'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div data-testid="opname-list" className="space-y-2">
        {filtered.length === 0 ? (
          <p className="py-4 text-center text-xs text-muted">{op.emptyLabel}</p>
        ) : (
          filtered.map((item) => {
            const isSync = item.status === 'Sinkron';
            return (
              <div
                key={item.code}
                className="inner-squircle flex items-center justify-between gap-3 bg-surfaceTint px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-xs text-muted">{item.code}</span>
                  <span className="block truncate text-sm font-medium text-foreground">{item.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleStatus(item.code)}
                  className="btn-tactile min-h-[36px] shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor: isSync ? 'var(--status-sync-bg)' : 'var(--status-miss-bg)',
                    color: isSync ? 'var(--status-sync-fg)' : 'var(--status-miss-fg)',
                  }}
                >
                  {isSync ? op.syncText : op.missingText}
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
