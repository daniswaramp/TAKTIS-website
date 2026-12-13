import { useState, type CSSProperties } from 'react';
import {
  CalendarCheckIcon,
  CheckCircleIcon,
  FactoryIcon,
  MinusIcon,
  PackageIcon,
  PlugsConnectedIcon,
  PlusIcon,
  RefreshIcon,
  RobotIcon,
  ArrowRightIcon,
  ShoppingCartIcon,
  UsersThreeIcon,
} from './Icons';
import {
  MODULE_DEMOS_EN,
  MODULE_DEMOS_ID,
  type ApiEndpointItem,
  type ContentChannelItem,
  type ContentDayItem,
  type CrmContactItem,
  type ModuleCode,
  type ProductionBatch,
  type SalesOrderItem,
  type StockSkuItem,
} from '../data/moduleDemos';
import { useLang } from '../i18n';

const syncBadgeStyle: CSSProperties = {
  background: 'var(--status-sync-bg)',
  color: 'var(--status-sync-fg)',
};

const missBadgeStyle: CSSProperties = {
  background: 'var(--status-miss-bg)',
  color: 'var(--status-miss-fg)',
};

export function ModuleIcon({ code, className = 'h-4 w-4' }: { code: ModuleCode; className?: string }) {
  switch (code) {
    case '01':
      return <PackageIcon className={className} />;
    case '02':
      return <FactoryIcon className={className} />;
    case '03':
      return <PlugsConnectedIcon className={className} />;
    case '04':
      return <ShoppingCartIcon className={className} />;
    case '05':
      return <CalendarCheckIcon className={className} />;
    case '06':
      return <UsersThreeIcon className={className} />;
    case '07':
      return <RobotIcon className={className} />;
  }
}

function getStockMetrics(items: { qty: number; min: number }[]) {
  const totalUnits = items.reduce((acc, it) => acc + it.qty, 0);
  const healthyCount = items.filter((it) => it.qty >= it.min).length;
  const pct = items.length ? Math.round((healthyCount / items.length) * 100) : 0;
  const circumference = 2 * Math.PI * 34;
  const dashOffset = circumference * (1 - pct / 100);
  return { totalUnits, healthyCount, pct, circumference, dashOffset };
}

function Mod01Stock() {
  const { lang } = useLang();
  const isEN = lang === 'en';
  const [filterSupplier, setFilterSupplier] = useState('ALL');
  const [items, setItems] = useState<StockSkuItem[]>(() => MODULE_DEMOS_ID['01'].state.items.map((it) => ({ ...it })));

  const { totalUnits, healthyCount, pct, circumference, dashOffset } = getStockMetrics(items);
  const suppliers = ['ALL', ...Array.from(new Set(items.map((i) => i.supplier)))];
  const itemNames: Record<string, string> = MODULE_DEMOS_EN['01'].itemNames;

  const adjustQty = (id: string, delta: number) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, qty: Math.max(0, it.qty + delta) } : it)));
  };

  return (
    <div className="space-y-4" data-mod="01">
      <div className="inner-squircle flex flex-wrap items-center justify-between gap-4 bg-surfaceTint p-4">
        <div className="flex items-center gap-4">
          <div className="relative flex h-20 w-20 items-center justify-center">
            <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
              <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="7" />
              <circle
                data-role="donut-ring"
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="var(--check-fg)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference.toFixed(2)}
                strokeDashoffset={dashOffset.toFixed(2)}
                style={{ transition: 'stroke-dashoffset 260ms ease' }}
              />
            </svg>
            <span data-role="donut-pct" className="absolute font-mono text-sm font-semibold text-foreground">
              {pct}%
            </span>
          </div>
          <div>
            <div className="text-xs text-muted">{isEN ? 'Stock Health' : 'Kesehatan Stok'}</div>
            <div className="font-mono text-lg font-semibold text-foreground">
              <span data-role="healthy-count">{healthyCount}</span>/{items.length} SKU
            </div>
            <div className="font-mono text-xs text-muted">
              Total <span data-role="total-units">{totalUnits}</span> {isEN ? 'units' : 'unit'}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={isEN ? 'Filter Supplier' : 'Filter Supplier'}>
          {suppliers.map((sup) => {
            const active = filterSupplier === sup;
            return (
              <button
                key={sup}
                type="button"
                data-action="filter-supplier"
                data-supplier={sup}
                aria-pressed={active}
                onClick={() => setFilterSupplier(sup)}
                className={`btn-tactile rounded-lg px-2.5 py-1 font-mono text-xs ${
                  active ? 'bg-accent font-semibold text-accentForeground' : 'bg-surface text-muted hover-text'
                }`}
              >
                {sup === 'ALL' ? (isEN ? 'All' : 'Semua') : sup}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        {items
          .filter((it) => filterSupplier === 'ALL' || it.supplier === filterSupplier)
          .map((it) => {
            const healthy = it.qty >= it.min;
            const displayName = isEN ? (itemNames[it.id] ?? it.name) : it.name;
            return (
              <div
                key={it.id}
                data-role="sku-row"
                data-id={it.id}
                data-supplier={it.supplier}
                className="inner-squircle flex flex-wrap items-center justify-between gap-x-3 gap-y-2 bg-surfaceTint px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">{it.sku}</span>
                    <span className="truncate text-sm font-medium text-foreground">{displayName}</span>
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-muted">
                    Supplier {it.supplier} · Min {it.min}
                  </div>
                </div>
                <div className="ml-auto flex shrink-0 items-center gap-2">
                  <span
                    data-role="sku-badge"
                    style={healthy ? syncBadgeStyle : missBadgeStyle}
                    className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium"
                  >
                    {healthy ? (isEN ? 'Healthy' : 'Aman') : 'Restock'}
                  </span>
                  <button
                    type="button"
                    data-action="adj-qty"
                    onClick={() => adjustQty(it.id, -5)}
                    className="btn-tactile flex h-7 w-7 items-center justify-center rounded-lg bg-surface text-foreground"
                    aria-label={isEN ? `Decrease ${displayName} by 5` : `Kurangi ${displayName} 5`}
                  >
                    <MinusIcon className="h-3.5 w-3.5" />
                  </button>
                  <span data-role="sku-qty" className="w-8 text-center font-mono text-sm font-semibold tabular-nums text-foreground">
                    {it.qty}
                  </span>
                  <button
                    type="button"
                    data-action="adj-qty"
                    onClick={() => adjustQty(it.id, 5)}
                    className="btn-tactile flex h-7 w-7 items-center justify-center rounded-lg bg-surface text-foreground"
                    aria-label={isEN ? `Increase ${displayName} by 5` : `Tambah ${displayName} 5`}
                  >
                    <PlusIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

function Mod02Production() {
  const { lang } = useLang();
  const isEN = lang === 'en';
  const stages = isEN ? MODULE_DEMOS_EN['02'].stages : MODULE_DEMOS_ID['02'].state.stages;
  const batchNames: Record<string, string> = MODULE_DEMOS_EN['02'].batchNames;
  const [batches, setBatches] = useState<ProductionBatch[]>(() =>
    MODULE_DEMOS_ID['02'].state.batches.map((b) => ({ ...b })),
  );
  const maxStage = stages.length - 1;
  const readyCount = batches.filter((b) => b.stage === maxStage).length;

  return (
    <div className="space-y-3" data-mod="02">
      <div className="inner-squircle flex flex-wrap items-center justify-between gap-x-3 gap-y-2 bg-surfaceTint px-4 py-2.5">
        <span className="text-xs text-muted">{isEN ? "Today's Batch Progress" : 'Progres Batch Hari Ini'}</span>
        <span className="font-mono text-xs font-semibold text-foreground">
          <span data-role="prod-ready-count">{readyCount}</span>/{batches.length}{' '}
          {isEN ? 'Ready to Ship' : 'Siap Kirim'}
        </span>
      </div>
      <div className="space-y-2.5">
        {batches.map((b) => {
          const pct = Math.round(((b.stage + 1) / stages.length) * 100);
          const isDone = b.stage === maxStage;
          return (
            <div key={b.id} data-role="batch-row" className="inner-squircle space-y-2.5 bg-surfaceTint p-3.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="mr-2 font-mono text-xs text-muted">{b.code}</span>
                  <span className="text-sm font-medium text-foreground">
                    {isEN ? (batchNames[b.id] ?? b.name) : b.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setBatches((prev) =>
                      prev.map((x) => (x.id === b.id ? { ...x, stage: x.stage >= maxStage ? 0 : x.stage + 1 } : x)),
                    )
                  }
                  className="btn-tactile flex items-center gap-1 rounded-lg bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
                >
                  {isDone ? <RefreshIcon className="h-3.5 w-3.5" /> : <ArrowRightIcon className="h-3.5 w-3.5" />}
                  <span>{isDone ? (isEN ? 'Reset' : 'Ulang') : isEN ? 'Next' : 'Lanjut'}</span>
                </button>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {stages.map((st, idx) => {
                  const passed = idx <= b.stage;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setBatches((prev) => prev.map((x) => (x.id === b.id ? { ...x, stage: idx } : x)))}
                      style={passed ? syncBadgeStyle : undefined}
                      className={`rounded-lg px-2 py-1.5 text-left font-mono text-[11px] ${
                        passed ? 'font-semibold' : 'bg-surface text-muted opacity-60'
                      }`}
                    >
                      {idx + 1}. {st}
                    </button>
                  );
                })}
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{ width: `${pct}%`, background: 'var(--check-fg)' }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Mod03ApiSync() {
  const { lang } = useLang();
  const isEN = lang === 'en';
  const epNames: Record<string, string> = MODULE_DEMOS_EN['03'].epNames;
  const [endpoints, setEndpoints] = useState<ApiEndpointItem[]>(() =>
    MODULE_DEMOS_ID['03'].state.endpoints.map((e) => ({ ...e })),
  );
  const synced = endpoints.filter((e) => e.status === 'sync').length;

  const syncEndpoints = (targetId?: string) => {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setEndpoints((prev) =>
      prev.map((ep, idx) =>
        !targetId || ep.id === targetId
          ? { ...ep, status: 'sync', latency: 82 + idx * 14, lastSync: hhmm }
          : ep,
      ),
    );
  };

  return (
    <div className="space-y-3" data-mod="03">
      <div className="inner-squircle flex flex-wrap items-center justify-between gap-x-3 gap-y-2 bg-surfaceTint px-4 py-2.5">
        <div className="font-mono text-xs text-foreground">
          Status:{' '}
          <span data-role="sync-summary" className="font-semibold">
            {synced}/{endpoints.length} {isEN ? 'Synced' : 'Tersinkron'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => syncEndpoints()}
          className="btn-tactile flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-accentForeground"
        >
          <RefreshIcon className="h-3.5 w-3.5" />
          <span>{isEN ? 'Simulate Sync' : 'Simulasikan Sync'}</span>
        </button>
      </div>
      <div className="space-y-2">
        {endpoints.map((ep) => {
          const isSync = ep.status === 'sync';
          const name = isEN ? (epNames[ep.id] ?? ep.name) : ep.name;
          return (
            <div key={ep.id} data-role="ep-row" className="inner-squircle flex flex-wrap items-center justify-between gap-x-3 gap-y-2 bg-surfaceTint px-3.5 py-2.5">
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-foreground">{name}</div>
                <div className="font-mono text-[11px] text-muted">
                  {isEN ? 'Latency' : 'Latensi'} {ep.latency}ms · Sync {ep.lastSync}
                </div>
              </div>
              <div className="ml-auto flex shrink-0 items-center gap-2">
                <span
                  style={isSync ? syncBadgeStyle : missBadgeStyle}
                  className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium"
                >
                  {isSync ? 'Synced' : isEN ? 'Delayed' : 'Tertunda'}
                </span>
                <button
                  type="button"
                  onClick={() => syncEndpoints(ep.id)}
                  className="btn-tactile flex h-7 w-7 items-center justify-center rounded-lg bg-surface text-foreground"
                  aria-label={`Sync ${name}`}
                >
                  <RefreshIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Mod04Orders() {
  const { lang } = useLang();
  const isEN = lang === 'en';
  const [filterChannel, setFilterChannel] = useState<string>('ALL');
  const [orders, setOrders] = useState<SalesOrderItem[]>(() =>
    MODULE_DEMOS_ID['04'].state.orders.map((o) => ({ ...o })),
  );

  const channels = ['ALL', 'Shopee', 'WhatsApp', 'Web'];
  const pending = orders.filter((o) => o.status !== 'done').length;
  const badgeByStatus: Record<string, string> = isEN
    ? { queue: 'Queued', process: 'Processing', done: 'Done' }
    : { queue: 'Antre', process: 'Proses', done: 'Selesai' };
  const nextStatus: Record<string, 'queue' | 'process' | 'done'> = {
    queue: 'process',
    process: 'done',
    done: 'queue',
  };

  return (
    <div className="space-y-3" data-mod="04">
      <div className="inner-squircle flex flex-wrap items-center justify-between gap-2 bg-surfaceTint px-3.5 py-2.5">
        <div className="flex flex-wrap gap-1.5">
          {channels.map((ch) => {
            const active = filterChannel === ch;
            return (
              <button
                key={ch}
                type="button"
                data-action="filter-channel"
                aria-pressed={active}
                onClick={() => setFilterChannel(ch)}
                className={`btn-tactile rounded-lg px-2.5 py-1 font-mono text-xs ${
                  active ? 'bg-accent font-semibold text-accentForeground' : 'bg-surface text-muted hover-text'
                }`}
              >
                {ch === 'ALL' ? (isEN ? 'All' : 'Semua') : ch}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs text-foreground">
          {isEN ? 'Queue:' : 'Antrean:'} <strong data-role="order-pending">{pending}</strong>
        </span>
      </div>
      <div className="space-y-2">
        {orders
          .filter((o) => filterChannel === 'ALL' || o.channel === filterChannel)
          .map((o) => {
            const isDone = o.status === 'done';
            return (
              <div key={o.id} data-role="order-row" className="inner-squircle flex flex-wrap items-center justify-between gap-x-3 gap-y-2 bg-surfaceTint px-3.5 py-2.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-muted">{o.code}</span>
                    <span className="truncate text-sm font-medium text-foreground">{o.customer}</span>
                  </div>
                  <div className="font-mono text-[11px] text-muted">
                    {o.channel} · {o.items} item
                  </div>
                </div>
                <div className="ml-auto flex shrink-0 items-center gap-2">
                  <span
                    data-role="order-badge"
                    style={isDone ? syncBadgeStyle : missBadgeStyle}
                    className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium"
                  >
                    {badgeByStatus[o.status]}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setOrders((prev) =>
                        prev.map((x) => (x.id === o.id ? { ...x, status: nextStatus[x.status] ?? 'queue' } : x)),
                      )
                    }
                    className="btn-tactile rounded-lg bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
                  >
                    {isEN ? 'Update' : 'Ubah'}
                  </button>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

function Mod05Content() {
  const { lang } = useLang();
  const isEN = lang === 'en';
  const dayLabels: Record<string, string> = MODULE_DEMOS_EN['05'].dayLabels;
  const [days, setDays] = useState<ContentDayItem[]>(() => MODULE_DEMOS_ID['05'].state.days.map((d) => ({ ...d })));
  const [channels, setChannels] = useState<ContentChannelItem[]>(() =>
    MODULE_DEMOS_ID['05'].state.channels.map((c) => ({ ...c })),
  );

  const activeDays = days.filter((d) => d.active).length;
  const activeChannels = channels.filter((c) => c.active).length;

  return (
    <div className="space-y-3" data-mod="05">
      <div className="inner-squircle space-y-2.5 bg-surfaceTint p-3.5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted">{isEN ? 'Weekly Publishing Schedule' : 'Jadwal Tayang Mingguan'}</span>
          <span className="font-mono text-xs font-semibold text-foreground">
            {activeDays}/7 {isEN ? 'Days' : 'Hari'} · {activeDays * activeChannels} {isEN ? 'posts/wk' : 'post/mgg'}
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {days.map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={d.active}
              onClick={() => setDays((prev) => prev.map((x) => (x.id === d.id ? { ...x, active: !x.active } : x)))}
              style={d.active ? syncBadgeStyle : undefined}
              className={`btn-tactile rounded-lg py-2 text-center font-mono text-xs font-medium ${
                d.active ? '' : 'bg-surface text-muted opacity-60'
              }`}
            >
              {isEN ? (dayLabels[d.id] ?? d.id) : d.id}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {channels.map((ch) => (
          <div key={ch.id} className="inner-squircle flex flex-wrap items-center justify-between gap-x-3 gap-y-2 bg-surfaceTint px-3.5 py-2.5">
            <div>
              <div className="text-sm font-medium text-foreground">{ch.name}</div>
              <div className="font-mono text-[11px] text-muted">Slot {ch.time}</div>
            </div>
            <button
              type="button"
              aria-pressed={ch.active}
              onClick={() => setChannels((prev) => prev.map((x) => (x.id === ch.id ? { ...x, active: !x.active } : x)))}
              style={ch.active ? syncBadgeStyle : missBadgeStyle}
              className="btn-tactile rounded-full px-3 py-1 font-mono text-[11px] font-medium"
            >
              {ch.active ? (isEN ? 'Active' : 'Aktif') : isEN ? 'Paused' : 'Jeda'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Mod06Crm() {
  const { lang } = useLang();
  const isEN = lang === 'en';
  const dueLabels: Record<string, string> = MODULE_DEMOS_EN['06'].dueLabels;
  const [contacts, setContacts] = useState<CrmContactItem[]>(() =>
    MODULE_DEMOS_ID['06'].state.contacts.map((c) => ({ ...c })),
  );
  const pending = contacts.filter((c) => !c.done).length;

  return (
    <div className="space-y-3" data-mod="06">
      <div className="inner-squircle flex flex-wrap items-center justify-between gap-x-3 gap-y-2 bg-surfaceTint px-4 py-2.5">
        <span className="text-xs text-muted">{isEN ? 'Follow-Up List' : 'Daftar Tindak Lanjut'}</span>
        <span className="font-mono text-xs font-semibold text-foreground">
          {pending} {isEN ? 'Need Follow-up' : 'Perlu Follow-up'}
        </span>
      </div>
      <div className="space-y-2">
        {contacts.map((c) => {
          const dueText = c.done ? (isEN ? 'Done' : 'Selesai') : isEN ? (dueLabels[c.due] ?? c.due) : c.due;
          return (
            <div key={c.id} className="inner-squircle flex flex-wrap items-center justify-between gap-x-3 gap-y-2 bg-surfaceTint px-3.5 py-2.5">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  aria-pressed={c.done}
                  onClick={() => setContacts((prev) => prev.map((x) => (x.id === c.id ? { ...x, done: !x.done } : x)))}
                  className="btn-tactile flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-surface"
                  style={{ color: c.done ? 'var(--check-fg)' : 'var(--fg-muted)' }}
                  aria-label={`Follow-up ${c.name}`}
                >
                  <CheckCircleIcon className="h-4 w-4" />
                </button>
                <div className="min-w-0">
                  <div className={`truncate text-sm font-medium text-foreground ${c.done ? 'line-through opacity-60' : ''}`}>
                    {c.name}
                  </div>
                  <div className="font-mono text-[11px] text-muted">
                    {c.tag} · {dueText}
                  </div>
                </div>
              </div>
              <span
                style={c.done ? syncBadgeStyle : missBadgeStyle}
                className="shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium"
              >
                {c.done ? (isEN ? 'Done' : 'Tuntas') : 'Follow-up'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Mod07Chatbot() {
  const { lang } = useLang();
  const isEN = lang === 'en';
  const prompts = MODULE_DEMOS_ID['07'].state.prompts;
  const enPrompts: Record<string, { label: string; question: string; answer: string }> = MODULE_DEMOS_EN['07'].prompts;
  const [activeId, setActiveId] = useState<string>(MODULE_DEMOS_ID['07'].state.activePromptId);

  const getLocalized = (p: (typeof prompts)[number]) =>
    isEN && enPrompts[p.id] ? { ...p, ...enPrompts[p.id] } : p;

  const activeRaw = prompts.find((p) => p.id === activeId) ?? prompts[0];
  const activeLoc = getLocalized(activeRaw);

  return (
    <div className="space-y-3" data-mod="07">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={isEN ? 'Select Test Prompt' : 'Pilih Prompt Uji'}>
        {prompts.map((p) => {
          const pl = getLocalized(p);
          const selected = p.id === activeRaw.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveId(p.id)}
              className={`btn-tactile rounded-lg px-3 py-1.5 text-xs font-medium ${
                selected ? 'bg-accent text-accentForeground' : 'bg-surfaceTint text-muted hover-text'
              }`}
            >
              {pl.label}
            </button>
          );
        })}
      </div>
      <div className="inner-squircle space-y-3 bg-surfaceTint p-4">
        <div className="flex justify-end">
          <div data-role="bot-q" className="max-w-[85%] rounded-xl bg-surface px-3.5 py-2.5 text-xs text-foreground sm:text-sm">
            {activeLoc.question}
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={syncBadgeStyle}>
            <RobotIcon className="h-4 w-4" />
          </span>
          <div className="flex-1 space-y-1.5">
            <div data-role="bot-a" className="text-xs leading-relaxed text-foreground sm:text-sm">
              {activeLoc.answer}
            </div>
            <div className="font-mono text-[11px] text-muted">
              Intent: <span data-role="bot-intent">{activeRaw.intent}</span> · {activeRaw.latency}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Interactive mini-dashboard for core TAKTIS modules 01–07. */
export function ModuleMiniDashboard({ code }: { code: ModuleCode }) {
  switch (code) {
    case '01':
      return <Mod01Stock />;
    case '02':
      return <Mod02Production />;
    case '03':
      return <Mod03ApiSync />;
    case '04':
      return <Mod04Orders />;
    case '05':
      return <Mod05Content />;
    case '06':
      return <Mod06Crm />;
    case '07':
      return <Mod07Chatbot />;
  }
}
