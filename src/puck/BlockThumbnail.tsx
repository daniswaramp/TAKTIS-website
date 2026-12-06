import type { ReactNode } from 'react';

function Wireframe({ children }: { children: ReactNode }) {
  return (
    <div className="mb-1.5 flex h-14 w-full items-center justify-center overflow-hidden rounded-g2-sm border border-slate-200/90 bg-slate-50/90 p-2">
      {children}
    </div>
  );
}

export function BlockThumbnail({ name, label }: { name: string; label?: string }) {
  const thumb = (() => {
    switch (name) {
      case 'GridBlock':
        return (
          <Wireframe>
            <div className="grid h-full w-full grid-cols-2 gap-1.5">
              <div className="rounded border border-dashed border-logo-teal/60 bg-white" />
              <div className="rounded border border-dashed border-logo-teal/60 bg-white" />
            </div>
          </Wireframe>
        );
      case 'SpacerBlock':
        return (
          <Wireframe>
            <div className="flex w-full flex-col items-center gap-1.5">
              <div className="h-px w-full bg-slate-300" />
              <span className="font-mono text-[9px] text-logo-teal">↕ 32px</span>
              <div className="h-px w-full bg-slate-300" />
            </div>
          </Wireframe>
        );
      case 'CustomCardBlock':
        return (
          <Wireframe>
            <div className="w-full rounded-md border border-white bg-white/80 p-1.5 shadow-sm">
              <div className="h-1.5 w-8 rounded bg-logo-teal/50" />
              <div className="mt-1 h-2 w-3/4 rounded bg-deep-navy/80" />
              <div className="mt-1 h-1.5 w-full rounded bg-slate-200" />
            </div>
          </Wireframe>
        );
      case 'HeadingBlock':
        return (
          <Wireframe>
            <div className="w-full text-left">
              <span className="font-display text-base font-extrabold text-deep-navy">Aa</span>
              <div className="mt-0.5 h-2 w-4/5 rounded bg-deep-navy/75" />
            </div>
          </Wireframe>
        );
      case 'TextBlock':
        return (
          <Wireframe>
            <div className="w-full space-y-1">
              <div className="h-1.5 w-full rounded bg-slate-400/70" />
              <div className="h-1.5 w-11/12 rounded bg-slate-300" />
              <div className="h-1.5 w-2/3 rounded bg-slate-300" />
            </div>
          </Wireframe>
        );
      case 'ButtonBlock':
        return (
          <Wireframe>
            <div className="rounded-md bg-logo-teal px-3 py-1 font-sans text-[10px] font-bold text-white shadow-sm">
              CTA Button
            </div>
          </Wireframe>
        );
      case 'ImageBlock':
        return (
          <Wireframe>
            <div className="flex h-full w-4/5 items-center justify-center rounded border border-slate-300 bg-white text-logo-teal">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <circle cx="8.5" cy="9.5" r="1.5" />
                <path d="M21 15l-5-5L5 20" />
              </svg>
            </div>
          </Wireframe>
        );
      case 'HeroBlock':
        return (
          <Wireframe>
            <div className="grid h-full w-full grid-cols-12 items-center gap-1.5">
              <div className="col-span-7 space-y-1">
                <div className="h-1 w-8 rounded bg-logo-teal" />
                <div className="h-2 w-full rounded bg-deep-navy" />
                <div className="h-2 w-10 rounded bg-logo-teal/80" />
              </div>
              <div className="col-span-5 h-full rounded border border-slate-200 bg-teal-50/70" />
            </div>
          </Wireframe>
        );
      case 'ProblemBlock':
        return (
          <Wireframe>
            <div className="w-full space-y-1">
              <div className="h-2 w-1/2 rounded bg-deep-navy/80" />
              <div className="h-2 w-full rounded border border-slate-200 bg-white" />
              <div className="h-2 w-full rounded border border-slate-200 bg-white" />
            </div>
          </Wireframe>
        );
      case 'HowItWorksBlock':
        return (
          <Wireframe>
            <div className="grid h-full w-full grid-cols-3 gap-1">
              {[1, 2, 3].map((n) => (
                <div key={n} className="rounded border border-slate-200 bg-white p-1">
                  <div className="font-mono text-[8px] font-bold text-logo-teal">0{n}</div>
                  <div className="mt-1 h-1.5 w-full rounded bg-slate-300" />
                </div>
              ))}
            </div>
          </Wireframe>
        );
      case 'ServicesBlock':
        return (
          <Wireframe>
            <div className="grid h-full w-full grid-cols-3 gap-1">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="rounded border border-slate-200 bg-white" />
              ))}
            </div>
          </Wireframe>
        );
      case 'PlansBlock':
        return (
          <Wireframe>
            <div className="grid h-full w-full grid-cols-3 gap-1">
              <div className="rounded border border-slate-200 bg-white" />
              <div className="rounded border-2 border-logo-teal bg-white" />
              <div className="rounded border border-slate-200 bg-white" />
            </div>
          </Wireframe>
        );
      case 'CaseStudyBlock':
        return (
          <Wireframe>
            <div className="grid h-full w-full grid-cols-2 gap-1.5">
              <div className="rounded border border-slate-200 bg-white p-1">
                <div className="h-1 w-6 rounded bg-slate-400" />
                <div className="mt-1 h-1.5 w-full rounded bg-slate-200" />
              </div>
              <div className="rounded border border-logo-teal/50 bg-white p-1">
                <div className="h-1 w-6 rounded bg-logo-teal" />
                <div className="mt-1 h-1.5 w-full rounded bg-teal-100" />
              </div>
            </div>
          </Wireframe>
        );
      case 'AboutBlock':
        return (
          <Wireframe>
            <div className="flex w-full items-center gap-2">
              <div className="h-7 w-7 shrink-0 rounded-lg bg-slate-300" />
              <div className="flex-1 space-y-1">
                <div className="h-2 w-1/2 rounded bg-deep-navy/80" />
                <div className="h-1.5 w-full rounded bg-slate-200" />
              </div>
            </div>
          </Wireframe>
        );
      case 'FaqBlock':
        return (
          <Wireframe>
            <div className="w-full space-y-1">
              {[1, 2, 3].map((n) => (
                <div key={n} className="flex items-center justify-between rounded border border-slate-200 bg-white px-1.5 py-0.5">
                  <div className="h-1 w-2/3 rounded bg-slate-400" />
                  <span className="text-[8px] text-logo-teal">+</span>
                </div>
              ))}
            </div>
          </Wireframe>
        );
      case 'ContactBlock':
        return (
          <Wireframe>
            <div className="grid h-full w-full grid-cols-2 gap-1.5">
              <div className="flex items-center justify-center rounded bg-logo-teal text-[8px] font-bold text-white">WA</div>
              <div className="space-y-1 rounded border border-slate-200 bg-white p-1">
                <div className="h-1.5 w-full rounded bg-slate-200" />
                <div className="h-1.5 w-full rounded bg-slate-200" />
              </div>
            </div>
          </Wireframe>
        );
      case 'CtaBarBlock':
        return (
          <Wireframe>
            <div className="flex w-full items-center justify-between rounded-lg border border-white bg-white/90 px-2 py-1.5 shadow-sm">
              <div className="h-2 w-1/2 rounded bg-deep-navy/80" />
              <div className="h-3 w-8 rounded bg-logo-teal" />
            </div>
          </Wireframe>
        );
      default:
        return (
          <Wireframe>
            <div className="h-4 w-4/5 rounded border border-slate-200 bg-white" />
          </Wireframe>
        );
    }
  })();

  return (
    <div className="group rounded-g2-sm border border-slate-200/90 bg-white/85 p-2 shadow-sm transition hover:border-logo-teal hover:shadow">
      {thumb}
      <div className="flex items-center justify-between px-0.5">
        <span className="font-sans text-[11px] font-semibold text-deep-navy">{label ?? name}</span>
        <span className="font-mono text-[10px] text-logo-teal opacity-75 group-hover:opacity-100">+</span>
      </div>
    </div>
  );
}
