import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CtaBar } from '../components/CtaBar';
import type { Content, Module, Plan } from '../content';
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

const MAX_W: Record<string, string> = {
  narrow: 'mx-auto max-w-3xl',
  medium: 'mx-auto max-w-5xl',
  wide: 'mx-auto max-w-6xl',
  full: 'w-full',
};
const PAD_Y: Record<string, string> = {
  none: 'py-0',
  compact: 'py-4',
  normal: 'py-8',
  spacious: 'py-16',
};
const BG_STYLE: Record<string, string> = {
  transparent: '',
  white: 'bg-white',
  crystal: 'bg-white/60 backdrop-blur-xl border-y border-white/80',
  slate: 'bg-slate-100/80',
  navy: 'bg-deep-navy text-white [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white [&_p]:text-slate-200',
};
const ALIGN: Record<string, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

export function StyleShell({ props, children }: { props: Record<string, unknown>; children: ReactNode }) {
  const maxW = typeof props.maxWidth === 'string' && MAX_W[props.maxWidth] ? MAX_W[props.maxWidth] : '';
  const padY = typeof props.paddingY === 'string' && PAD_Y[props.paddingY] ? PAD_Y[props.paddingY] : '';
  const bg = typeof props.bgStyle === 'string' && BG_STYLE[props.bgStyle] ? BG_STYLE[props.bgStyle] : '';
  const align = typeof props.textAlign === 'string' && ALIGN[props.textAlign] ? ALIGN[props.textAlign] : '';

  const cw = Number(props.customWidthPx);
  const ch = Number(props.customHeightPx);
  const pt = props.padTopPx !== undefined && props.padTopPx !== '' ? Number(props.padTopPx) : NaN;
  const pb = props.padBottomPx !== undefined && props.padBottomPx !== '' ? Number(props.padBottomPx) : NaN;

  const outerStyle: CSSProperties = {};
  if (!Number.isNaN(pt) && pt >= 0) outerStyle.paddingTop = `${pt}px`;
  if (!Number.isNaN(pb) && pb >= 0) outerStyle.paddingBottom = `${pb}px`;
  if (ch > 0) outerStyle.minHeight = `${ch}px`;

  const innerStyle: CSSProperties = {};
  if (cw > 0) {
    innerStyle.maxWidth = `min(100%, ${cw}px)`;
    innerStyle.marginLeft = 'auto';
    innerStyle.marginRight = 'auto';
  }

  const hasOuter = Boolean(bg || padY || Object.keys(outerStyle).length);
  const hasInner = Boolean(maxW || align || Object.keys(innerStyle).length);
  if (!hasOuter && !hasInner) return <>{children}</>;

  return (
    <div style={outerStyle} className={`${bg} ${padY}`.trim()}>
      <div style={innerStyle} className={`${maxW} ${align}`.trim()}>{children}</div>
    </div>
  );
}

function HeroBlockView(p: Record<string, unknown>) {
  const base = useContent().hero;
  return (
    <StyleShell props={p}>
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
    </StyleShell>
  );
}

function ProblemBlockView(p: Record<string, unknown>) {
  const base = useContent().problem;
  const pts = Array.isArray(p.points)
    ? p.points.map((x) => (typeof x === 'object' && x && typeof (x as { text?: unknown }).text === 'string' ? (x as { text: string }).text : '')).filter(Boolean)
    : [];
  return (
    <StyleShell props={p}>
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
    </StyleShell>
  );
}

function HowItWorksBlockView(p: Record<string, unknown>) {
  const base = useContent().howItWorks;
  const steps = Array.isArray(p.steps)
    ? p.steps.filter((s): s is { title: string; text: string } => Boolean(s && typeof s === 'object' && typeof (s as { title?: unknown }).title === 'string' && typeof (s as { text?: unknown }).text === 'string'))
    : [];
  return (
    <StyleShell props={p}>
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
    </StyleShell>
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
    <StyleShell props={p}>
      <ContentOverrideProvider
        value={{
          sections: {
            ...c.sections,
            services: {
              ...c.sections.services,
              eyebrow: typeof p.eyebrow === 'string' && p.eyebrow ? p.eyebrow : c.sections.services.eyebrow,
              title: typeof p.title === 'string' && p.title ? p.title : c.sections.services.title,
            },
          },
          modules: modules.length ? modules : baseModules,
        }}
      >
        <Services />
      </ContentOverrideProvider>
    </StyleShell>
  );
}

function PlansBlockView(p: Record<string, unknown>) {
  const c = useContent();
  const basePlans = c.plans;
  const raw = Array.isArray(p.plans) ? p.plans : [];
  const validIds = new Set<Plan['id']>(['spark', 'lite', 'starter', 'growth', 'enterprise']);
  const plans: Plan[] = raw
    .map((item, idx) => {
      if (!item || typeof item !== 'object') return null;
      const obj = item as { id?: unknown; name?: unknown; priceRange?: unknown; priceFrom?: unknown; forWho?: unknown; includesText?: unknown };
      const fallback = basePlans.find((bp) => bp.id === obj.id) ?? basePlans[idx % basePlans.length];
      const id = typeof obj.id === 'string' && validIds.has(obj.id as Plan['id']) ? (obj.id as Plan['id']) : fallback.id;
      const includes =
        typeof obj.includesText === 'string' && obj.includesText.trim()
          ? obj.includesText.split('\n').map((s) => s.trim()).filter(Boolean)
          : fallback.includes;
      const rawPrice = typeof obj.priceFrom === 'string' && obj.priceFrom ? obj.priceFrom : typeof obj.priceRange === 'string' && obj.priceRange ? obj.priceRange : fallback.priceFrom;
      return {
        ...fallback,
        id,
        name: typeof obj.name === 'string' && obj.name ? obj.name : fallback.name,
        priceFrom: rawPrice,
        forWho: typeof obj.forWho === 'string' && obj.forWho ? obj.forWho : fallback.forWho,
        includes,
      };
    })
    .filter((pl): pl is Plan => pl !== null);

  return (
    <StyleShell props={p}>
      <ContentOverrideProvider
        value={{
          sections: {
            ...c.sections,
            plans: {
              ...c.sections.plans,
              eyebrow: typeof p.eyebrow === 'string' && p.eyebrow ? p.eyebrow : c.sections.plans.eyebrow,
              title: typeof p.title === 'string' && p.title ? p.title : c.sections.plans.title,
            },
          },
          plans: (plans.length ? plans : basePlans) as Content['plans'],
        }}
      >
        <Plans />
      </ContentOverrideProvider>
    </StyleShell>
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
    <StyleShell props={p}>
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
    </StyleShell>
  );
}

function AboutBlockView(p: Record<string, unknown>) {
  const base = useContent().about;
  const paragraphs = typeof p.bodyText === 'string' && p.bodyText.trim()
    ? p.bodyText.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean)
    : base.body;
  return (
    <StyleShell props={p}>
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
    </StyleShell>
  );
}

function FaqBlockView(p: Record<string, unknown>) {
  const c = useContent();
  const items = Array.isArray(p.items)
    ? p.items.filter((x): x is { q: string; a: string } => Boolean(x && typeof x === 'object' && typeof (x as { q?: unknown }).q === 'string' && typeof (x as { a?: unknown }).a === 'string'))
    : [];
  return (
    <StyleShell props={p}>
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
    </StyleShell>
  );
}

function ContactBlockView(p: Record<string, unknown>) {
  const base = useContent().contact;
  return (
    <StyleShell props={p}>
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
    </StyleShell>
  );
}

function CtaBarBlockView(p: Record<string, unknown>) {
  const base = useContent().cta;
  return (
    <StyleShell props={p}>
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
    </StyleShell>
  );
}

function CustomCardBlockView(p: Record<string, unknown>) {
  const eyebrow = typeof p.eyebrow === 'string' ? p.eyebrow : '';
  const heading = typeof p.heading === 'string' ? p.heading : '';
  const body = typeof p.body === 'string' ? p.body : '';
  const ctaLabel = typeof p.ctaLabel === 'string' ? p.ctaLabel : '';
  const ctaHref = typeof p.ctaHref === 'string' ? p.ctaHref : '/kontak';
  return (
    <StyleShell props={p}>
      <section className="py-6">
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
    </StyleShell>
  );
}

export function HeadingBlockView(p: Record<string, unknown>) {
  const text = typeof p.text === 'string' ? p.text : 'Heading';
  const level = p.level === 'h1' || p.level === 'h3' ? p.level : 'h2';
  const sizeMap: Record<string, string> = { sm: 'text-xl', md: 'text-2xl sm:text-3xl', lg: 'text-3xl sm:text-4xl', xl: 'text-4xl sm:text-5xl' };
  const colorMap: Record<string, string> = { navy: 'text-deep-navy', teal: 'text-logo-teal', white: 'text-white' };
  const align = typeof p.align === 'string' && ALIGN[p.align] ? ALIGN[p.align] : 'text-left';
  const cls = `${sizeMap[String(p.size ?? 'md')] ?? sizeMap.md} ${colorMap[String(p.color ?? 'navy')] ?? colorMap.navy} ${align} px-4`;
  if (level === 'h1') return <StyleShell props={p}><h1 className={cls}>{text}</h1></StyleShell>;
  if (level === 'h3') return <StyleShell props={p}><h3 className={cls}>{text}</h3></StyleShell>;
  return <StyleShell props={p}><h2 className={cls}>{text}</h2></StyleShell>;
}

export function TextBlockView(p: Record<string, unknown>) {
  const text = typeof p.text === 'string' ? p.text : '';
  const sizeMap: Record<string, string> = { sm: 'text-sm', base: 'text-base', lg: 'text-lg' };
  const colorMap: Record<string, string> = { body: 'text-body', navy: 'text-deep-navy', white: 'text-white' };
  const align = typeof p.align === 'string' && ALIGN[p.align] ? ALIGN[p.align] : 'text-left';
  return (
    <StyleShell props={p}>
      <p className={`whitespace-pre-line px-4 font-sans ${sizeMap[String(p.size ?? 'base')] ?? 'text-base'} ${colorMap[String(p.color ?? 'body')] ?? 'text-body'} ${align}`}>
        {text}
      </p>
    </StyleShell>
  );
}

export function ButtonBlockView(p: Record<string, unknown>) {
  const label = typeof p.label === 'string' ? p.label : 'Tombol';
  const href = typeof p.href === 'string' && p.href ? p.href : '/kontak';
  const variantMap: Record<string, string> = {
    'primary-teal': 'bg-logo-teal text-white',
    'primary-navy': 'bg-deep-navy text-white',
    outline: 'border border-border bg-white text-deep-navy',
    ghost: 'text-logo-teal underline-offset-4 hover:underline',
  };
  const sizeMap: Record<string, string> = { sm: 'px-3.5 py-2 text-xs', md: 'px-5 py-3 text-sm', lg: 'px-7 py-3.5 text-base' };
  const alignMap: Record<string, string> = { left: 'justify-start', center: 'justify-center', right: 'justify-end' };
  const full = p.fullWidth === 'true' ? 'w-full justify-center' : '';
  const cls = `inline-flex items-center rounded-g2-sm font-sans font-bold ${variantMap[String(p.variant ?? 'primary-teal')] ?? variantMap['primary-teal']} ${sizeMap[String(p.size ?? 'md')] ?? sizeMap.md} ${full}`;
  return (
    <StyleShell props={p}>
      <div className={`flex px-4 ${alignMap[String(p.align ?? 'left')] ?? 'justify-start'}`}>
        {href.startsWith('http') ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>
        ) : (
          <Link to={href} className={cls}>{label}</Link>
        )}
      </div>
    </StyleShell>
  );
}

export function ImageBlockView(p: Record<string, unknown>) {
  const src = typeof p.src === 'string' && p.src ? p.src : '/assets/iso-hero-home.svg';
  const alt = typeof p.alt === 'string' ? p.alt : '';
  const wMap: Record<string, string> = { auto: 'w-auto', sm: 'w-48', md: 'w-80', lg: 'w-[32rem]', full: 'w-full' };
  const aspMap: Record<string, string> = { auto: '', '16/9': 'aspect-video object-cover', '4/3': 'aspect-[4/3] object-cover', '1/1': 'aspect-square object-cover' };
  const radMap: Record<string, string> = { none: 'rounded-none', md: 'rounded-g2-md', lg: 'rounded-g2-lg', full: 'rounded-full' };
  const alignMap: Record<string, string> = { left: 'justify-start', center: 'justify-center', right: 'justify-end' };
  return (
    <StyleShell props={p}>
      <div className={`flex px-4 ${alignMap[String(p.align ?? 'center')] ?? 'justify-center'}`}>
        <img
          src={src}
          alt={alt}
          className={`max-w-full ${wMap[String(p.width ?? 'full')] ?? 'w-full'} ${aspMap[String(p.aspect ?? 'auto')] ?? ''} ${radMap[String(p.rounded ?? 'md')] ?? 'rounded-g2-md'}`}
        />
      </div>
    </StyleShell>
  );
}

export function SpacerBlockView(p: Record<string, unknown>) {
  const h = Number(p.height) || 32;
  const divider = p.showDivider === 'true';
  return (
    <div style={{ height: `${h}px` }} className="flex items-center px-4">
      {divider && <div className="h-px w-full bg-border" />}
    </div>
  );
}

function GridBlockView(p: Record<string, unknown>, zones?: Record<string, PuckBlockItem[]>) {
  const cols = Math.min(4, Math.max(1, Number(p.columns) || 2));
  const colCls: Record<number, string> = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };
  const gapMap: Record<string, string> = { sm: 'gap-3', md: 'gap-6', lg: 'gap-10' };
  const id = typeof p.id === 'string' ? p.id : 'grid';
  return (
    <StyleShell props={p}>
      <div className={`mx-auto grid max-w-6xl px-4 ${colCls[cols]} ${gapMap[String(p.gap ?? 'md')] ?? 'gap-6'}`}>
        {Array.from({ length: cols }, (_, i) => {
          const items = zones?.[`${id}:col-${i}`] ?? [];
          return (
            <div key={i} className="min-w-0">
              <RenderPuckBlocks data={{ content: items, zones, root: {} }} />
            </div>
          );
        })}
      </div>
    </StyleShell>
  );
}

export const BLOCK_RENDERERS: Record<string, (props: Record<string, unknown>, zones?: Record<string, PuckBlockItem[]>) => ReactNode> = {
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
  HeadingBlock: (p) => <HeadingBlockView {...p} />,
  TextBlock: (p) => <TextBlockView {...p} />,
  ButtonBlock: (p) => <ButtonBlockView {...p} />,
  ImageBlock: (p) => <ImageBlockView {...p} />,
  SpacerBlock: (p) => <SpacerBlockView {...p} />,
  GridBlock: (p, zones) => GridBlockView(p, zones),
};

export function RenderPuckBlocks({ data }: { data: PuckPageData }) {
  return (
    <>
      {data.content.map((item: PuckBlockItem, idx: number) => {
        const render = BLOCK_RENDERERS[item.type];
        if (!render) return null;
        const key = typeof item.props?.id === 'string' ? item.props.id : `${item.type}-${idx}`;
        return <div key={key}>{render(item.props ?? {}, data.zones)}</div>;
      })}
    </>
  );
}
