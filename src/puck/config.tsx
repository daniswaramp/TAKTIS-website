import type { Config } from '@measured/puck';
import { BLOCK_RENDERERS } from './render';

export const puckConfig: Config = {
  components: {
    HeroBlock: {
      label: 'Hero',
      fields: {
        eyebrow: { type: 'text', label: 'Eyebrow' },
        title: { type: 'text', label: 'Title' },
        lede: { type: 'textarea', label: 'Lede' },
        note: { type: 'text', label: 'Note' },
        ctaPrimary: { type: 'text', label: 'Primary CTA (WhatsApp)' },
        ctaSecondary: { type: 'text', label: 'Secondary CTA' },
      },
      render: (props) => <>{BLOCK_RENDERERS.HeroBlock(props)}</>,
    },
    ProblemBlock: {
      label: 'Problem',
      fields: {
        title: { type: 'text', label: 'Heading' },
        points: {
          type: 'array',
          label: 'Problem Points',
          arrayFields: {
            text: { type: 'textarea', label: 'Point' },
          },
        },
      },
      render: (props) => <>{BLOCK_RENDERERS.ProblemBlock(props)}</>,
    },
    HowItWorksBlock: {
      label: 'How It Works',
      fields: {
        eyebrow: { type: 'text', label: 'Eyebrow' },
        title: { type: 'text', label: 'Heading' },
        steps: {
          type: 'array',
          label: 'Steps',
          arrayFields: {
            title: { type: 'text', label: 'Step Title' },
            text: { type: 'textarea', label: 'Step Description' },
          },
        },
      },
      render: (props) => <>{BLOCK_RENDERERS.HowItWorksBlock(props)}</>,
    },
    ServicesBlock: {
      label: 'Services (7 Modules)',
      fields: {
        eyebrow: { type: 'text', label: 'Eyebrow' },
        title: { type: 'text', label: 'Heading' },
      },
      render: (props) => <>{BLOCK_RENDERERS.ServicesBlock(props)}</>,
    },
    PlansBlock: {
      label: 'Plans (3 Tiers)',
      fields: {
        eyebrow: { type: 'text', label: 'Eyebrow' },
        title: { type: 'text', label: 'Heading' },
      },
      render: (props) => <>{BLOCK_RENDERERS.PlansBlock(props)}</>,
    },
    CaseStudyBlock: {
      label: 'Case Study + App Mockups',
      fields: {
        eyebrow: { type: 'text', label: 'Eyebrow' },
        title: { type: 'text', label: 'Heading' },
        note: { type: 'textarea', label: 'Note' },
      },
      render: (props) => <>{BLOCK_RENDERERS.CaseStudyBlock(props)}</>,
    },
    AboutBlock: {
      label: 'About',
      fields: {
        title: { type: 'text', label: 'Heading' },
        name: { type: 'text', label: 'Founder / Team Name (optional)' },
        bodyText: { type: 'textarea', label: 'Paragraphs (separate with blank line)' },
      },
      render: (props) => <>{BLOCK_RENDERERS.AboutBlock(props)}</>,
    },
    FaqBlock: {
      label: 'FAQ',
      fields: {
        title: { type: 'text', label: 'Heading' },
        items: {
          type: 'array',
          label: 'Questions & Answers',
          arrayFields: {
            q: { type: 'text', label: 'Question' },
            a: { type: 'textarea', label: 'Answer' },
          },
        },
      },
      render: (props) => <>{BLOCK_RENDERERS.FaqBlock(props)}</>,
    },
    ContactBlock: {
      label: 'Contact + Form',
      fields: {
        title: { type: 'text', label: 'Heading' },
        lede: { type: 'textarea', label: 'Lede' },
        privacyNote: { type: 'text', label: 'Privacy Note' },
      },
      render: (props) => <>{BLOCK_RENDERERS.ContactBlock(props)}</>,
    },
    CtaBarBlock: {
      label: 'Closing CTA Banner',
      fields: {
        title: { type: 'text', label: 'Heading' },
        text: { type: 'textarea', label: 'Body Text' },
        secondary: { type: 'text', label: 'Secondary Button Label' },
      },
      render: (props) => <>{BLOCK_RENDERERS.CtaBarBlock(props)}</>,
    },
    CustomCardBlock: {
      label: 'Custom Content Card',
      fields: {
        eyebrow: { type: 'text', label: 'Eyebrow' },
        heading: { type: 'text', label: 'Heading' },
        body: { type: 'textarea', label: 'Body' },
        ctaLabel: { type: 'text', label: 'Button Label (optional)' },
        ctaHref: { type: 'text', label: 'Button Link (e.g. /kontak)' },
      },
      defaultProps: {
        eyebrow: 'Info',
        heading: 'Judul bagian baru',
        body: 'Tambahkan penjelasan singkat atau pengumuman di sini.',
        ctaLabel: '',
        ctaHref: '/kontak',
      },
      render: (props) => <>{BLOCK_RENDERERS.CustomCardBlock(props)}</>,
    },
  },
};
