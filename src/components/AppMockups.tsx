import type { ReactNode } from 'react';
import { useContent } from '../i18n';

const Bar = ({ w }: { w: string }) => <span className="block h-2 rounded bg-slate-tint" style={{ width: w }} />;

function Frame({ label, caption, children }: { label: string; caption: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-g2-md border border-border bg-white">
      <div role="img" aria-label={label}>
        <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-border bg-slate-tint px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
        </div>
        <div aria-hidden="true" className="h-72 overflow-hidden bg-canvas p-4">
          {children}
        </div>
      </div>
      <figcaption className="px-4 py-3 font-sans text-sm text-body">{caption}</figcaption>
    </figure>
  );
}

const Field = ({ label }: { label: string }) => (
  <div className="mt-2">
    <p className="font-mono text-[10px] font-semibold uppercase text-body">{label}</p>
    <div className="mt-1 h-7 rounded-g2-sm border border-border bg-white" />
  </div>
);

export function AppMockups() {
  const s = useContent().caseStudy.screens;
  return (
    <div className="mt-10">
      <h3 className="text-xl">{s.title}</h3>
      <div className="mt-4 grid gap-5 md:grid-cols-3">
        <Frame label={s.login.alt} caption={s.login.caption}>
          <div className="mx-auto max-w-[200px] rounded-g2-md border border-border bg-white p-3">
            <span className="mx-auto block h-6 w-6 rounded-g2-sm bg-logo-teal" />
            <p className="mt-2 text-center font-display text-sm font-bold text-deep-navy">{s.login.title}</p>
            <p className="text-center font-mono text-[9px] uppercase text-body">{s.login.subtitle}</p>
            <Field label={s.login.user} />
            <Field label={s.login.pass} />
            <div className="mt-3 rounded-g2-sm bg-logo-teal py-1.5 text-center font-sans text-xs font-semibold text-white">{s.login.button}</div>
          </div>
        </Frame>
        <Frame label={s.overview.alt} caption={s.overview.caption}>
          <div className="flex items-center justify-between">
            <p className="font-display text-sm font-bold text-deep-navy">{s.overview.title}</p>
            <span className="rounded-full bg-slate-tint px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-logo-teal">{s.overview.live}</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {s.overview.stats.map((t, i) => (
              <div key={t} className="rounded-g2-sm border border-border bg-white p-2">
                <span className="block h-2 w-2 rounded-full" style={{ background: ['#34D399', '#FBBF24', '#FB7185'][i] }} />
                <div className="mt-2"><Bar w="60%" /></div>
                <p className="mt-2 font-mono text-[8px] uppercase leading-tight text-body">{t}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-4 rounded-g2-sm border border-border bg-white p-3">
            <span className="h-14 w-14 shrink-0 rounded-full border-[7px] border-[#34D399] border-r-[#FBBF24] border-b-[#FB7185]" />
            <div className="flex-1 space-y-2">
              <p className="font-mono text-[9px] uppercase text-body">{s.overview.progress}</p>
              <Bar w="90%" />
              <Bar w="65%" />
            </div>
          </div>
        </Frame>
        <Frame label={s.search.alt} caption={s.search.caption}>
          <p className="font-display text-sm font-bold text-deep-navy">{s.search.title}</p>
          <div className="mt-3 rounded-g2-sm border border-border bg-white px-3 py-2 font-sans text-[11px] text-body">{s.search.placeholder}</div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-g2-sm border border-border bg-white p-2"><Bar w="70%" /></div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center font-sans text-[10px] font-semibold">
            <span className="rounded-g2-sm bg-[#D1FAE5] px-1 py-2 text-[#047857]">{s.search.actions[0]}</span>
            <span className="rounded-g2-sm bg-[#FEF3C7] px-1 py-2 text-[#B45309]">{s.search.actions[1]}</span>
            <span className="rounded-g2-sm bg-[#FFE4E6] px-1 py-2 text-[#BE123C]">{s.search.actions[2]}</span>
          </div>
        </Frame>
      </div>
    </div>
  );
}
