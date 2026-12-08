import { content } from '../content';
import { contentEn } from '../content.en';
import type { Lang } from '../i18n';

export type PuckPageSlug = string;

export type PuckBlockItem = {
  type: string;
  props: Record<string, unknown>;
};

export type PuckPageData = {
  content: PuckBlockItem[];
  zones?: Record<string, PuckBlockItem[]>;
  root: { props?: Record<string, unknown> };
};

export type NavItem = {
  id: string;
  label: string;
  href: string;
  children?: { id: string; label: string; href: string }[];
};

export const PUCK_PAGES: { slug: string; label: string; path: string }[] = [
  { slug: 'beranda', label: 'Beranda / Home', path: '/' },
  { slug: 'layanan', label: 'Layanan / Services', path: '/layanan' },
  { slug: 'paket', label: 'Paket / Plans', path: '/paket' },
  { slug: 'studi-kasus', label: 'Studi Kasus / Case Study', path: '/studi-kasus' },
  { slug: 'tentang', label: 'Tentang / About', path: '/tentang' },
  { slug: 'kontak', label: 'Kontak / Contact', path: '/kontak' },
];

export function getDefaultPuckData(slug: string, lang: Lang): PuckPageData {
  const c = lang === 'en' ? contentEn : content;

  const blocksBySlug: Record<string, PuckBlockItem[]> = {
    beranda: [
      {
        type: 'HeroBlock',
        props: {
          id: 'hero-1',
          eyebrow: c.hero.eyebrow,
          title: c.hero.title,
          lede: c.hero.lede,
          note: c.hero.note,
          ctaPrimary: c.hero.ctaPrimary,
          ctaSecondary: c.hero.ctaSecondary,
        },
      },
      {
        type: 'ProblemBlock',
        props: {
          id: 'problem-1',
          title: c.problem.title,
          points: c.problem.points.map((text) => ({ text })),
        },
      },
      {
        type: 'HowItWorksBlock',
        props: {
          id: 'how-1',
          eyebrow: c.howItWorks.eyebrow,
          title: c.howItWorks.title,
          steps: c.howItWorks.steps,
        },
      },
      {
        type: 'CtaBarBlock',
        props: {
          id: 'cta-1',
          title: c.cta.title,
          text: c.cta.text,
          secondary: c.cta.secondary,
        },
      },
    ],
    layanan: [
      {
        type: 'ServicesBlock',
        props: {
          id: 'services-1',
          eyebrow: c.sections.services.eyebrow,
          title: c.sections.services.title,
          modules: c.modules.map((m) => ({ code: m.code, title: m.title, summary: m.summary })),
        },
      },
      {
        type: 'CtaBarBlock',
        props: {
          id: 'cta-layanan',
          title: c.cta.title,
          text: c.cta.text,
          secondary: c.cta.secondary,
        },
      },
    ],
    paket: [
      {
        type: 'PlansBlock',
        props: {
          id: 'plans-1',
          eyebrow: c.sections.plans.eyebrow,
          title: c.sections.plans.title,
          plans: c.plans.map((p) => ({
            id: p.id,
            name: p.name,
            priceRange: p.priceRange,
            forWho: p.forWho,
            includesText: p.includes.join('\n'),
          })),
        },
      },
      {
        type: 'FaqBlock',
        props: {
          id: 'faq-1',
          title: c.sections.faq.title,
          items: c.faq,
        },
      },
      {
        type: 'CtaBarBlock',
        props: {
          id: 'cta-paket',
          title: c.cta.title,
          text: c.cta.text,
          secondary: c.cta.secondary,
        },
      },
    ],
    'studi-kasus': [
      {
        type: 'CaseStudyBlock',
        props: {
          id: 'case-1',
          eyebrow: c.caseStudy.eyebrow,
          title: c.caseStudy.title,
          beforeText: c.caseStudy.before.join('\n'),
          afterText: c.caseStudy.after.join('\n'),
          note: c.caseStudy.note,
        },
      },
      {
        type: 'CtaBarBlock',
        props: {
          id: 'cta-case',
          title: c.cta.title,
          text: c.cta.text,
          secondary: c.cta.secondary,
        },
      },
    ],
    tentang: [
      {
        type: 'AboutBlock',
        props: {
          id: 'about-1',
          title: c.about.title,
          name: c.about.name ?? '',
          bodyText: c.about.body.join('\n\n'),
        },
      },
      {
        type: 'CtaBarBlock',
        props: {
          id: 'cta-about',
          title: c.cta.title,
          text: c.cta.text,
          secondary: c.cta.secondary,
        },
      },
    ],
    kontak: [
      {
        type: 'ContactBlock',
        props: {
          id: 'contact-1',
          title: c.contact.title,
          lede: c.contact.lede,
          privacyNote: c.contact.privacyNote,
        },
      },
    ],
  };

  return {
    content: blocksBySlug[slug] ?? [
      {
        type: 'HeadingBlock',
        props: {
          id: `${slug}-h1`,
          text: slug.replace(/-/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase()),
          level: 'h1',
          size: 'lg',
          color: 'navy',
          align: 'left',
          paddingY: 'normal',
        },
      },
      {
        type: 'TextBlock',
        props: {
          id: `${slug}-txt`,
          text: lang === 'en' ? 'New custom page. Drag blocks here to customize.' : 'Halaman kustom baru. Seret blok ke sini untuk mulai mendesain.',
          size: 'base',
          color: 'body',
          align: 'left',
          paddingY: 'compact',
        },
      },
    ],
    zones: {},
    root: { props: {} },
  };
}
