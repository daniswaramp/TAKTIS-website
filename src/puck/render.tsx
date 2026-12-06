import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CtaBar } from '../components/CtaBar';
import type { Module, Plan } from '../content';
import { ContentOverrideProvider, useContent } from '../i18n';
import { About } from '../sections/About';
import { CaseStudy } from '../sections/CaseStudy';
import { Contact } from '../sections/Contact';
import { Faq } from '../sections/Faq';
import { Hero } from '../sections/Hero';
import { HowItWorks } from '../sections/HowItWorks';
import { Plans } from '../sections/Plans';
import { Problem } from '../sections/Problem';
import { Services } from '../sections/Services';
import type { PuckBlockItem, PuckPageData } from './defaults';

function HeroBlockView(p: Record<string, unknown>) {
  const base = useContent().hero;
  return (
    <ContentOverrideProvider
      value={{
        hero: {
          ...base,
          eyebrow: typeof p.eyebrow === 'string' && p.eyebrow ? p.eyebrow : base.eyebrow,
          title: typeof p.title === 'string' && p.title ? p.title : base.title,
          lede: typeof p.lede === 'string' && p.lede ? p.lede : base.lede,
          note: typeof p.note === 'string' && p.note ? p.note : base.note,
          ctaPrimary: typeof p.ctaPrimary === 'string' && p.ctaPrimary ? p.ctaPrimary : base.ctaPrimary,
          ctaSecondary: typeof p.ctaSecondary === 'string' && p.ctaSecondary ? p.ctaSecondary : base.ctaSecondary,
        },
      }}
    >
      <Hero />
    </ContentOverrideProvider>
  );
}

function ProblemBlockView(p: Record<string, unknown>) {
  const base = useContent().problem;
  const pts = Array.isArray(p.points)
    ? p.points.map((x) => (typeof x === 'object' && x && typeof (x as { text?: unknown }).text === 'string' ? (x as { text: string }).text : '')).filter(Boolean)
    : [];
  return (
    <ContentOverrideProvider
      value={{
        problem: {
          title: typeof p.title === 'string' && p.title ? p.title : base.title,
          points: pts.length ? pts : base.points,
        },
      }}
    >
      <Problem />
    </ContentOverrideProvider>
  );
}

function HowItWorksBlockView(p: Record<string, unknown>) {
  const base = useContent().howItWorks;
  const steps = Array.isArray(p.steps)
    ? p.steps.filter((s): s is { title: string; text: string } => Boolean(s && typeof s === 'object' && typeof (s as { title?: unknown }).title === 'string' && typeof (s as { text?: unknown }).text === 'string'))
    : [];
  return (
    <ContentOverrideProvider
      value={{
        howItWorks: {
          eyebrow: typeof p.eyebrow === 'string' && p.eyebrow ? p.eyebrow : base.eyebrow,
          title: typeof p.title === 'string' && p.title ? p.title : base.title,
          steps: steps.length ? steps : base.steps,
        },
      }}
    >
      <HowItWorks />
    </ContentOverrideProvider>
  );
}

function ServicesBlockView(p: Record<string, unknown>) {
  const c = useContent();
  const baseModules = c.modules;
  const raw = Array.isArray(p.modules) ? p.modules : [];
  const modules: Module[] = raw
    .map((item, idx) => {
      if (!item || typeof item !== 'object') return null;
      const obj = item as { code?: unknown; title?: unknown; summary?: unknown };
      const fallback = baseModules.find((m) => m.code === obj.code) ?? baseModules[idx % baseModules.length];
      return {
        ...fallback,
        title: typeof obj.title === 'string' && obj.title ? obj.title : fallback.title,
        summary: typeof obj.summary === 'string' && obj.summary ? obj.summary : fallback.summary,
      };
    })
    .filter((m): m is Module => m !== null);

  return (
    <ContentOverrideProvider
      value={{
        sections: {
          ...c.sections,
          services: {
            eyebrow: typeof p.eyebrow === 'string' && p.eyebrow ? p.eyebrow : c.sections.services.eyebrow,
            title: typeof p.title === 'string' && p.title ? p.title : c.sections.services.title,
          },
        },
        modules: modules.length ? modules : baseModules,
      }}
    >
      <Services />
    </ContentOverrideProvider>
  );
}

function PlansBlockView(p: Record<string, unknown>) {
  const c = useContent();
  const basePlans = c.plans;
  const raw = Array.isArray(p.plans) ? p.plans : [];
  const validIds = new Set<Plan['id']>(['starter', 'bertumbuh', 'custom']);
  const plans: Plan[] = raw
    .map((item, idx) => {
      if (!item || typeof item !== 'object') return null;
      const obj = item as { id?: unknown; name?: unknown; priceRange?: unknown; forWho?: unknown; includesText?: unknown };
      const fallback = basePlans.find((bp) => bp.id === obj.id) ?? basePlans[idx % basePlans.length];
      const id = typeof obj.id === 'string' && validIds.has(obj.id as Plan['id']) ? (obj.id as Plan['id']) : fallback.id;
      const includes =
        typeof obj.includesText === 'string' && obj.includesText.trim()
          ? obj.includesText.split('\n').map((s) => s.trim()).filter(Boolean)
          : fallback.includes;
      return {
        id,
        name: typeof obj.name === 'string' && obj.name ? obj.name : fallback.name,
        priceRange: typeof obj.priceRange === 'string' && obj.priceRange ? obj.priceRange : fallback.priceRange,
        forWho: typeof obj.forWho === 'string' && obj.forWho ? obj.forWho : fallback.forWho,
        includes,
      };
    })
    .filter((pl): pl is Plan => pl !== null);

  return (
    <ContentOverrideProvider
      value={{
        sections: {
          ...c.sections,
          plans: {
            eyebrow: typeof p.eyebrow === 'string' && p.eyebrow ? p.eyebrow : c.sections.plans.eyebrow,
            title: typeof p.title === 'string' && p.title ? p.title : c.sections.plans.title,
          },
        },
        plans: plans.length ? plans : basePlans,
      }}
    >
      <Plans />
    </ContentOverrideProvider>
  );
}

function CaseStudyBlockView(p: Record<string, unknown>) {
  const base = useContent().caseStudy;
  const before =
    typeof p.beforeText === 'string' && p.beforeText.trim()
      ? p.beforeText.split('\n').map((s) => s.trim()).filter(Boolean)
      : base.before;
  const after =
    typeof p.afterText === 'string' && p.afterText.trim()
      ? p.afterText.split('\n').map((s) => s.trim()).filter(Boolean)
      : base.after;
  return (
    <ContentOverrideProvider
      value={{
        caseStudy: {
          ...base,
          eyebrow: typeof p.eyebrow === 'string' && p.eyebrow ? p.eyebrow : base.eyebrow,
          title: typeof p.title === 'string' && p.title ? p.title : base.title,
          before,
          after,
          note: typeof p.note === 'string' && p.note ? p.note : base.note,
        },
      }}
    >
      <CaseStudy />
    </ContentOverrideProvider>
  );
}

function AboutBlockView(p: Record<string, unknown>) {
  const base = useContent().about;
  const paragraphs = typeof p.bodyText === 'string' && p.bodyText.trim()
    ? p.bodyText.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean)
    : base.body;
  return (
    <ContentOverrideProvider
      value={{
        about: {
          ...base,
          title: typeof p.title === 'string' && p.title ? p.title : base.title,
          name: typeof p.name === 'string' && p.name.trim() ? p.name.trim() : base.name,
          body: paragraphs,
        },
      }}
    >
      <About />
    </ContentOverrideProvider>
  );
}

function FaqBlockView(p: Record<string, unknown>) {
  const c = useContent();
  const items = Array.isArray(p.items)
    ? p.items.filter((x): x is { q: string; a: string } => Boolean(x && typeof x === 'object' && typeof (x as { q?: unknown }).q === 'string' && typeof (x as { a?: unknown }).a === 'string'))
    : [];
  return (
    <ContentOverrideProvider
      value={{
        sections: {
          ...c.sections,
          faq: { title: typeof p.title === 'string' && p.title ? p.title : c.sections.faq.title },
        },
        faq: items.length ? items : c.faq,
      }}
    >
      <Faq />
    </ContentOverrideProvider>
  );
}

function ContactBlockView(p: Record<string, unknown>) {
  const base = useContent().contact;
  return (
    <ContentOverrideProvider
      value={{
        contact: {
          ...base,
          title: typeof p.title === 'string' && p.title ? p.title : base.title,
          lede: typeof p.lede === 'string' && p.lede ? p.lede : base.lede,
          privacyNote: typeof p.privacyNote === 'string' && p.privacyNote ? p.privacyNote : base.privacyNote,
        },
      }}
    >
      <Contact />
    </ContentOverrideProvider>
  );
}

function CtaBarBlockView(p: Record<string, unknown>) {
  const base = useContent().cta;
  return (
    <ContentOverrideProvider
      value={{
        cta: {
          title: typeof p.title === 'string' && p.title ? p.title : base.title,
          text: typeof p.text === 'string' && p.text ? p.text : base.text,
          secondary: typeof p.secondary === 'string' && p.secondary ? p.secondary : base.secondary,
        },
      }}
    >
      <CtaBar />
    </ContentOverrideProvider>
  );
}

function CustomCardBlockView(p: Record<string, unknown>) {
  const eyebrow = typeof p.eyebrow === 'string' ? p.eyebrow : '';
  const heading = typeof p.heading === 'string' ? p.heading : '';
  const body = typeof p.body === 'string' ? p.body : '';
  const ctaLabel = typeof p.ctaLabel === 'string' ? p.ctaLabel : '';
  const ctaHref = typeof p.ctaHref === 'string' ? p.ctaHref : '/kontak';
  return (
    <section className="py-12">
      <div className="mx-auto max-w-4xl px-4">
        <div className="rounded-g2-md border border-border bg-white p-8">
          {eyebrow && <p className="font-mono text-xs font-semibold uppercase tracking-wider text-logo-teal">{eyebrow}</p>}
          {heading && <h2 className="mt-2 text-2xl sm:text-3xl">{heading}</h2>}
          {body && <p className="mt-3 whitespace-pre-line font-sans text-body">{body}</p>}
          {ctaLabel && (
            <div className="mt-6">
              {ctaHref.startsWith('http') ? (
                <a href={ctaHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-g2-sm bg-logo-teal px-5 py-3 font-sans text-sm font-bold text-white">
                  {ctaLabel}
                </a>
              ) : (
                <Link to={ctaHref} className="inline-flex items-center rounded-g2-sm bg-logo-teal px-5 py-3 font-sans text-sm font-bold text-white">
                  {ctaLabel}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export const BLOCK_RENDERERS: Record<string, (props: Record<string, unknown>) => ReactNode> = {
  HeroBlock: (p) => <HeroBlockView {...p} />,
  ProblemBlock: (p) => <ProblemBlockView {...p} />,
  HowItWorksBlock: (p) => <HowItWorksBlockView {...p} />,
  ServicesBlock: (p) => <ServicesBlockView {...p} />,
  PlansBlock: (p) => <PlansBlockView {...p} />,
  CaseStudyBlock: (p) => <CaseStudyBlockView {...p} />,
  AboutBlock: (p) => <AboutBlockView {...p} />,
  FaqBlock: (p) => <FaqBlockView {...p} />,
  ContactBlock: (p) => <ContactBlockView {...p} />,
  CtaBarBlock: (p) => <CtaBarBlockView {...p} />,
  CustomCardBlock: (p) => <CustomCardBlockView {...p} />,
};

export function RenderPuckBlocks({ data }: { data: PuckPageData }) {
  return (
    <>
      {data.content.map((item: PuckBlockItem, idx: number) => {
        const render = BLOCK_RENDERERS[item.type];
        if (!render) return null;
        const key = typeof item.props?.id === 'string' ? item.props.id : `${item.type}-${idx}`;
        return <div key={key}>{render(item.props ?? {})}</div>;
      })}
    </>
  );
}
