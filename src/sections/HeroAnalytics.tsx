import { useId, useState, type CSSProperties } from 'react';
import { heroAnalyticsData } from '../data/heroAnalytics';
import { useLang } from '../i18n';

const W = 360;
const H = 88;
const PAD_X = 10;
const PAD_TOP = 12;
const PAD_BOT = 10;
const MIN_VAL = 800;
const MAX_VAL = 1950;

/** Live Operational Snapshot below the Hero with hover-expandable stock rows and 6-month growth sparkline. */
export function HeroAnalytics() {
  const { lang } = useLang();
  const isEN = lang === 'en';
  const data = heroAnalyticsData[lang];
  const gradId = useId().replace(/:/g, '');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [expandedStock, setExpandedStock] = useState<string | null>(null);

  const series = data.orders;
  const stepX = (W - PAD_X * 2) / (series.length - 1);
  const pts = series.map((d, i) => ({
    ...d,
    x: +(PAD_X + i * stepX).toFixed(1),
    y: +(PAD_TOP + (1 - (d.orders - MIN_VAL) / (MAX_VAL - MIN_VAL)) * (H - PAD_TOP - PAD_BOT)).toFixed(1),
  }));

  const linePath = pts.reduce((acc, p, i, arr) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = arr[i - 1];
    const cx = +((prev.x + p.x) / 2).toFixed(1);
    return `${acc} C ${cx} ${prev.y}, ${cx} ${p.y}, ${p.x} ${p.y}`;
  }, '');
  const areaPath = `${linePath} L ${pts[pts.length - 1].x} ${H} L ${pts[0].x} ${H} Z`;
  const zoneW = +(W / pts.length).toFixed(1);
  const activePoint = hoverIdx !== null ? pts[hoverIdx] : null;

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="mb-1 block font-mono text-xs font-medium text-accent">
              {isEN ? 'Operational Snapshot' : 'Gambaran Operasional'}
            </span>
            <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
              {isEN ? 'Real-time visibility without manual spreadsheets' : 'Pantau stok dan pesanan tanpa rekap manual'}
            </h2>
          </div>
          <p className="text-xs text-muted">
            {isEN ? 'Hover metrics for details' : 'Arahkan kursor pada angka untuk detail'}
          </p>
        </div>

        <div
          id="hero-analytics-card"
          className="surface-card outer-squircle select-none space-y-3.5 p-5 shadow-elevated"
          aria-label={isEN ? 'TAKTIS business analytics summary illustration' : 'Ilustrasi ringkasan analitik bisnis TAKTIS'}
        >
          <div className="flex items-center justify-between gap-3 px-1">
            <div>
              <span
                className="block font-mono text-[11px] font-medium uppercase tracking-wider"
                style={{ color: 'var(--check-fg)' }}
              >
                {isEN ? 'Sample · Coffee Shop' : 'Ilustrasi · Kedai Kopi'}
              </span>
              <h3 className="text-sm font-semibold text-foreground">
                {isEN ? 'Operational Summary' : 'Ringkasan Operasional'}
              </h3>
            </div>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium"
              style={{ backgroundColor: 'var(--status-sync-bg)', color: 'var(--status-sync-fg)' }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--check-fg)' }} />
              TAKTIS Sync
            </span>
          </div>

          {/* 1. Stock & Runway */}
          <div className="bg-surfaceTint inner-squircle p-4">
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-foreground">
                {isEN ? 'Stock & Runway' : 'Stok & Estimasi Habis'}
              </span>
              <span className="text-[11px] text-muted">{isEN ? 'Hover for details' : 'Arahkan kursor untuk detail'}</span>
            </div>
            <div className="space-y-2">
              {data.stock.map((item) => {
                const isOpen = expandedStock === item.name;
                return (
                  <div
                    key={item.name}
                    tabIndex={0}
                    data-expanded={isOpen ? 'true' : undefined}
                    onClick={() => setExpandedStock(isOpen ? null : item.name)}
                    className="ha-stock-row"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-foreground sm:text-sm">{item.name}</span>
                      <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
                        <span className="font-semibold text-bodyText">{item.qty}</span>
                        <span
                          className="rounded-full px-2 py-0.5 text-[11px] font-medium"
                          style={
                            item.low
                              ? { backgroundColor: 'var(--status-miss-bg)', color: 'var(--status-miss-fg)' }
                              : { backgroundColor: 'var(--status-sync-bg)', color: 'var(--status-sync-fg)' }
                          }
                        >
                          {item.runway}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surfaceTint">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${item.pct}%`,
                          backgroundColor: item.low ? 'var(--status-miss-fg)' : 'var(--check-fg)',
                        }}
                      />
                    </div>
                    <div className="ha-stock-detail-wrap">
                      <div className="ha-stock-detail-inner font-mono">
                        <span>{item.burn}</span>
                        <span>{item.note}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. Sales Order Growth Sparkline */}
          <div className="bg-surfaceTint inner-squircle p-4">
            <div className="mb-2 flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-foreground">
                {isEN ? 'Order Growth' : 'Pertumbuhan Pesanan'}
              </span>
              <span className="text-[11px] text-muted">
                {isEN ? 'Last 6 months (sample)' : '6 bulan terakhir (contoh)'}
              </span>
            </div>
            <div className="mb-2.5 flex items-baseline gap-2.5">
              <span className="font-mono text-xl font-semibold tabular-nums text-foreground">
                {isEN ? '1,842' : '1.842'}
              </span>
              <span className="font-mono text-xs font-medium" style={{ color: 'var(--check-fg)' }}>
                {isEN ? '+18.4% MoM' : '+18,4% MoM'}
              </span>
            </div>

            <div
              className={`ha-chart-wrap ${activePoint ? 'is-hovering' : ''}`}
              data-ha-chart
              onMouseLeave={() => setHoverIdx(null)}
            >
              <div
                className="ha-tooltip font-mono"
                data-ha-tooltip
                style={
                  activePoint
                    ? ({
                        left: `${(activePoint.x / W) * 100}%`,
                        top: `${(activePoint.y / H) * 100}%`,
                        '--ha-tx':
                          hoverIdx === 0 ? '-12%' : hoverIdx === pts.length - 1 ? '-88%' : '-50%',
                      } as CSSProperties)
                    : undefined
                }
              >
                {activePoint && (
                  <>
                    <strong>{activePoint.label}</strong> ·{' '}
                    {activePoint.orders.toLocaleString(isEN ? 'en-US' : 'id-ID')}{' '}
                    {isEN ? 'orders' : 'pesanan'}{' '}
                    <span style={{ color: '#2DD4BF' }}>({activePoint.delta})</span>
                  </>
                )}
              </div>

              <svg
                className="ha-spark-svg"
                viewBox={`0 0 ${W} ${H}`}
                preserveAspectRatio="none"
                role="img"
                aria-label={isEN ? '6-month order growth chart' : 'Grafik pertumbuhan pesanan 6 bulan'}
              >
                <defs>
                  <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#1C737F" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={areaPath} fill={`url(#${gradId})`} />
                <path d={linePath} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
                <line
                  className="ha-guide-line"
                  data-ha-guide
                  x1={activePoint ? activePoint.x : 0}
                  y1={0}
                  x2={activePoint ? activePoint.x : 0}
                  y2={H}
                />
                <circle
                  className="ha-active-dot"
                  data-ha-dot
                  cx={activePoint ? activePoint.x : 0}
                  cy={activePoint ? activePoint.y : 0}
                  r="4.5"
                />
                {pts.map((p, idx) => (
                  <rect
                    key={p.label}
                    className="ha-hover-zone"
                    data-idx={idx}
                    x={+(idx * zoneW).toFixed(1)}
                    y={0}
                    width={zoneW}
                    height={H}
                    onMouseEnter={() => setHoverIdx(idx)}
                    onFocus={() => setHoverIdx(idx)}
                    onClick={() => setHoverIdx(idx)}
                  />
                ))}
              </svg>

              <div className="mt-1.5 flex justify-between font-mono text-[10px] text-muted">
                {pts.map((p) => (
                  <span key={p.label}>{p.label}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
