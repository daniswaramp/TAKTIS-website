import { useState, type CSSProperties } from 'react';
import { AppMockups } from '../components/AppMockups';
import { useContent } from '../i18n';

const List = ({ title, items, className }: { title: string; items: string[]; className: string }) => (
  <div className={`h-full rounded-g2-md border p-6 ${className}`}>
    <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-logo-teal">{title}</h3>
    <ul className="mt-3 list-disc space-y-2 pl-5 font-sans text-body">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  </div>
);

const jump = 'btn-micro rounded-g2-sm border border-border bg-white px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-deep-navy';

// Both cards sit in one cell; the "after" card is revealed from the divider rightwards.
// The native range input does the dragging, so keyboard and screen readers work for free.
function Compare() {
  const c = useContent().caseStudy;
  const [v, setV] = useState(50);
  const [drag, setDrag] = useState(false);
  const stop = () => setDrag(false);
  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={() => setV(100)} className={jump}>
          {c.beforeLabel}
        </button>
        <p className="font-sans text-sm text-body">{c.compareLabel}</p>
        <button type="button" onClick={() => setV(0)} className={jump}>
          {c.afterLabel}
        </button>
      </div>
      <div className="compare mt-4" data-drag={drag} style={{ '--v': `${v}%` } as CSSProperties}>
        <div className="compare-pane">
          <List title={c.beforeLabel} items={c.before} className="border-border bg-white" />
        </div>
        <div className="compare-pane compare-after">
          <List title={c.afterLabel} items={c.after} className="border-logo-teal bg-teal-50" />
        </div>
        <span className="compare-handle" aria-hidden="true">
          <span className="compare-knob">
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5.5 4L2 8l3.5 4M10.5 4L14 8l-3.5 4" />
            </svg>
          </span>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={v}
          aria-label={c.compareLabel}
          onChange={(e) => setV(Number(e.target.value))}
          onPointerDown={() => setDrag(true)}
          onPointerUp={stop}
          onPointerCancel={stop}
          onBlur={stop}
          className="compare-range"
        />
      </div>
    </div>
  );
}

export function CaseStudy() {
  const c = useContent().caseStudy;
  return (
    <section id="studi-kasus" className="mx-auto max-w-6xl px-4 py-16">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-logo-teal">{c.eyebrow}</p>
      <h1 className="mt-2 text-3xl">{c.title}</h1>
      <Compare />
      <AppMockups />
      <p className="mt-4 font-sans text-sm text-body">{c.note}</p>
    </section>
  );
}
