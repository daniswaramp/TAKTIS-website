import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/Icons';
import { RevealGroup } from '../components/RevealGroup';
import { useContent } from '../i18n';

export function ServicesPreview() {
  const c = useContent();
  const [activeIdx, setActiveIdx] = useState(0);
  const activeMod = c.modules[activeIdx] ?? c.modules[0];
  const s = c.sections.services;

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-12 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-3xl">
          {s.homeTitle}
        </h2>

        <div className="grid items-start gap-8 md:grid-cols-12 md:gap-12">
          <div className="space-y-1 md:col-span-5" role="tablist" aria-label={s.homeTitle}>
            {c.modules.map((mod, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={mod.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`btn-tactile flex min-h-[48px] w-full items-center gap-3.5 rounded-xl px-4 py-3 text-left transition-colors ${
                    active ? 'surface-card text-foreground shadow-ambient' : 'text-muted hover-surface hover-text'
                  }`}
                >
                  <span className="font-mono text-xs font-medium tabular-nums" style={{ color: mod.color }}>
                    {mod.code}
                  </span>
                  <span className="text-base font-medium">{mod.title}</span>
                </button>
              );
            })}
          </div>

          <div className="md:col-span-7" role="tabpanel">
            <div className="surface-card outer-squircle p-8 shadow-elevated sm:p-10">
              <span className="mb-3 block font-mono text-xs font-medium tabular-nums" style={{ color: activeMod.color }}>
                {s.modulePrefix} {activeMod.code}
              </span>
              <h3 className="mb-4 text-2xl font-semibold text-foreground">{activeMod.title}</h3>
              <p className="mb-8 max-w-lg text-base leading-relaxed text-bodyText">{activeMod.summary}</p>
              <Link
                to="/kontak"
                viewTransition
                className="btn-tactile inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-accent transition-colors hover-text"
              >
                {s.askModule}
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const c = useContent();
  const s = c.sections.services;

  return (
    <section id="layanan" className="panel-enter py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 max-w-3xl space-y-4">
          <h1 className="text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-5xl">
            {s.title}
          </h1>
          <p className="text-base leading-relaxed text-bodyText sm:text-lg">{s.lede}</p>
        </div>

        <RevealGroup className="mb-20 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {c.modules.map((mod, idx) => (
            <div
              key={mod.code}
              style={{ '--stagger': idx } as CSSProperties}
              className="reveal-item flex items-start gap-4"
            >
              <span
                className="mt-1.5 rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-xs font-medium tabular-nums"
                style={{ color: mod.color }}
              >
                {mod.code}
              </span>
              <div>
                <h2 className="mb-1.5 text-lg font-semibold text-foreground">{mod.title}</h2>
                <p className="text-base leading-relaxed text-bodyText">{mod.summary}</p>
              </div>
            </div>
          ))}
        </RevealGroup>

        <div className="pt-12">
          <h2 className="mb-2 text-2xl font-semibold text-foreground">{s.extensionTitle}</h2>
          <p className="mb-10 text-base text-bodyText">{s.extensionSubtitle}</p>
          <RevealGroup className="grid gap-x-10 gap-y-8 md:grid-cols-3">
            {c.extensionModules.map((mod, idx) => (
              <div
                key={mod.code}
                style={{ '--stagger': idx } as CSSProperties}
                className="reveal-item"
              >
                <div className="mb-2 flex items-center gap-2.5">
                  <span
                    className="rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-xs font-medium tabular-nums"
                    style={{ color: mod.color }}
                  >
                    {mod.code}
                  </span>
                  <h3 className="text-base font-semibold text-foreground">{mod.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-bodyText">{mod.summary}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
