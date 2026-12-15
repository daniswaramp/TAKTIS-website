import { DropZone, type Config, type Fields } from '@measured/puck';
import type { ReactNode } from 'react';
import { BLOCK_RENDERERS, StyleShell } from './render';
import { ResizeFrame } from './ResizeFrame';

const LAYOUT_FIELDS: Fields = {
  maxWidth: {
    type: 'select',
    label: 'Container Width',
    options: [
      { label: 'Default', value: '' },
      { label: 'Narrow (3xl)', value: 'narrow' },
      { label: 'Medium (5xl)', value: 'medium' },
      { label: 'Wide (6xl)', value: 'wide' },
      { label: 'Full Width', value: 'full' },
    ],
  },
  customWidthPx: { type: 'number', label: 'Custom Width (px, or drag edges)', min: 280, max: 1400 },
  customHeightPx: { type: 'number', label: 'Min Height (px, or drag bottom)', min: 80, max: 1200 },
  paddingY: {
    type: 'select',
    label: 'Vertical Padding',
    options: [
      { label: 'Default', value: '' },
      { label: 'None', value: 'none' },
      { label: 'Compact', value: 'compact' },
      { label: 'Normal', value: 'normal' },
      { label: 'Spacious', value: 'spacious' },
    ],
  },
  padTopPx: { type: 'number', label: 'Top Padding (px, or drag top)', min: 0, max: 200 },
  padBottomPx: { type: 'number', label: 'Bottom Padding (px)', min: 0, max: 200 },
  bgStyle: {
    type: 'select',
    label: 'Section Background',
    options: [
      { label: 'Transparent', value: 'transparent' },
      { label: 'White', value: 'white' },
      { label: 'Crystal Glass', value: 'crystal' },
      { label: 'Slate Tint', value: 'slate' },
      { label: 'Deep Navy', value: 'navy' },
    ],
  },
  textAlign: {
    type: 'select',
    label: 'Text Align',
    options: [
      { label: 'Default', value: '' },
      { label: 'Left', value: 'left' },
      { label: 'Center', value: 'center' },
      { label: 'Right', value: 'right' },
    ],
  },
};

const wrap = (props: Record<string, unknown>, node: ReactNode) => (
  <ResizeFrame id={String(props.id ?? '')} puckProps={props}>
    {node}
  </ResizeFrame>
);

export const puckConfig: Config = {
  categories: {
    layout: {
      title: 'Layout & Sizing',
      components: ['GridBlock', 'SpacerBlock', 'CustomCardBlock'],
    },
    elements: {
      title: 'Basic Elements',
      components: ['HeadingBlock', 'TextBlock', 'ButtonBlock', 'ImageBlock'],
    },
    sections: {
      title: 'TAKTIS Sections',
      components: [
        'HeroBlock',
        'ProblemBlock',
        'HowItWorksBlock',
        'ServicesBlock',
        'PlansBlock',
        'CaseStudyBlock',
        'AboutBlock',
        'FaqBlock',
        'ContactBlock',
        'CtaBarBlock',
      ],
    },
  },
  components: {
    GridBlock: {
      label: 'Columns Grid',
      fields: {
        columns: {
          type: 'select',
          label: 'Columns',
          options: [
            { label: '1 Column', value: '1' },
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' },
            { label: '4 Columns', value: '4' },
          ],
        },
        gap: {
          type: 'select',
          label: 'Column Gap',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
          ],
        },
        ...LAYOUT_FIELDS,
      },
      defaultProps: { columns: '2', gap: 'md', paddingY: 'normal', maxWidth: 'wide', bgStyle: 'transparent' },
      render: (props) => {
        const cols = Math.min(4, Math.max(1, Number(props.columns) || 2));
        const colCls: Record<number, string> = {
          1: 'grid-cols-1',
          2: 'grid-cols-1 md:grid-cols-2',
          3: 'grid-cols-1 md:grid-cols-3',
          4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
        };
        const gapMap: Record<string, string> = { sm: 'gap-3', md: 'gap-6', lg: 'gap-10' };
        return wrap(
          props,
          <StyleShell props={props}>
            <div className={`mx-auto grid max-w-6xl px-4 ${colCls[cols]} ${gapMap[String(props.gap ?? 'md')] ?? 'gap-6'}`}>
              {Array.from({ length: cols }, (_, i) => (
                <div key={i} className="min-h-[60px] min-w-0 rounded-g2-sm border border-dashed border-slate-300/70 p-1">
                  <DropZone zone={`col-${i}`} />
                </div>
              ))}
            </div>
          </StyleShell>
        );
      },
    },
    HeadingBlock: {
      label: 'Heading',
      fields: {
        text: { type: 'text', label: 'Text' },
        level: {
          type: 'select',
          label: 'Tag',
          options: [
            { label: 'H1', value: 'h1' },
            { label: 'H2', value: 'h2' },
            { label: 'H3', value: 'h3' },
          ],
        },
        size: {
          type: 'select',
          label: 'Font Size',
          options: [
            { label: 'Small (xl)', value: 'sm' },
            { label: 'Medium (2xl–3xl)', value: 'md' },
            { label: 'Large (3xl–4xl)', value: 'lg' },
            { label: 'Extra Large (4xl–5xl)', value: 'xl' },
          ],
        },
        color: {
          type: 'select',
          label: 'Color',
          options: [
            { label: 'Deep Navy', value: 'navy' },
            { label: 'Logo Teal', value: 'teal' },
            { label: 'White', value: 'white' },
          ],
        },
        align: {
          type: 'select',
          label: 'Align',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ],
        },
        ...LAYOUT_FIELDS,
      },
      defaultProps: { text: 'Judul Bagian', level: 'h2', size: 'md', color: 'navy', align: 'left', paddingY: 'compact' },
      render: (props) => wrap(props, BLOCK_RENDERERS.HeadingBlock(props)),
    },
    TextBlock: {
      label: 'Paragraph',
      fields: {
        text: { type: 'textarea', label: 'Text' },
        size: {
          type: 'select',
          label: 'Font Size',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Base', value: 'base' },
            { label: 'Large', value: 'lg' },
          ],
        },
        color: {
          type: 'select',
          label: 'Color',
          options: [
            { label: 'Slate Body', value: 'body' },
            { label: 'Deep Navy', value: 'navy' },
            { label: 'White', value: 'white' },
          ],
        },
        align: {
          type: 'select',
          label: 'Align',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ],
        },
        ...LAYOUT_FIELDS,
      },
      defaultProps: { text: 'Tulis paragraf atau deskripsi di sini.', size: 'base', color: 'body', align: 'left', paddingY: 'compact' },
      render: (props) => wrap(props, BLOCK_RENDERERS.TextBlock(props)),
    },
    ButtonBlock: {
      label: 'Button / CTA',
      fields: {
        label: { type: 'text', label: 'Button Label' },
        href: { type: 'text', label: 'Link URL (e.g. /kontak or https://...)' },
        variant: {
          type: 'select',
          label: 'Style',
          options: [
            { label: 'Primary Teal', value: 'primary-teal' },
            { label: 'Primary Navy', value: 'primary-navy' },
            { label: 'Outline', value: 'outline' },
            { label: 'Text Link', value: 'ghost' },
          ],
        },
        size: {
          type: 'select',
          label: 'Size',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
          ],
        },
        fullWidth: {
          type: 'select',
          label: 'Width',
          options: [
            { label: 'Fit Content', value: 'false' },
            { label: 'Full Width', value: 'true' },
          ],
        },
        align: {
          type: 'select',
          label: 'Align',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ],
        },
        ...LAYOUT_FIELDS,
      },
      defaultProps: { label: 'Konsultasi Gratis', href: '/kontak', variant: 'primary-teal', size: 'md', fullWidth: 'false', align: 'left', paddingY: 'compact' },
      render: (props) => wrap(props, BLOCK_RENDERERS.ButtonBlock(props)),
    },
    ImageBlock: {
      label: 'Image',
      fields: {
        src: { type: 'text', label: 'Image URL or /assets/... path' },
        alt: { type: 'text', label: 'Alt Text' },
        width: {
          type: 'select',
          label: 'Width',
          options: [
            { label: 'Auto', value: 'auto' },
            { label: 'Small (12rem)', value: 'sm' },
            { label: 'Medium (20rem)', value: 'md' },
            { label: 'Large (32rem)', value: 'lg' },
            { label: 'Full Width', value: 'full' },
          ],
        },
        aspect: {
          type: 'select',
          label: 'Aspect Ratio',
          options: [
            { label: 'Auto', value: 'auto' },
            { label: '16:9', value: '16/9' },
            { label: '4:3', value: '4/3' },
            { label: '1:1 Square', value: '1/1' },
          ],
        },
        rounded: {
          type: 'select',
          label: 'Corner Radius',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Medium (18px)', value: 'md' },
            { label: 'Large (24px)', value: 'lg' },
            { label: 'Circle / Pill', value: 'full' },
          ],
        },
        align: {
          type: 'select',
          label: 'Align',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ],
        },
        ...LAYOUT_FIELDS,
      },
      defaultProps: { src: '/assets/iso-hero-home.svg', alt: 'Ilustrasi TAKTIS', width: 'md', aspect: 'auto', rounded: 'md', align: 'center', paddingY: 'compact' },
      render: (props) => wrap(props, BLOCK_RENDERERS.ImageBlock(props)),
    },
    SpacerBlock: {
      label: 'Spacer',
      fields: {
        height: {
          type: 'select',
          label: 'Height',
          options: [
            { label: '16px (XS)', value: '16' },
            { label: '32px (SM)', value: '32' },
            { label: '48px (MD)', value: '48' },
            { label: '64px (LG)', value: '64' },
            { label: '96px (XL)', value: '96' },
          ],
        },
        showDivider: {
          type: 'select',
          label: 'Divider Line',
          options: [
            { label: 'No', value: 'false' },
            { label: 'Yes', value: 'true' },
          ],
        },
      },
      defaultProps: { height: '32', showDivider: 'false' },
      render: (props) => <>{BLOCK_RENDERERS.SpacerBlock(props)}</>,
    },
    HeroBlock: {
      label: 'Hero',
      fields: {
        eyebrow: { type: 'text', label: 'Eyebrow' },
        title: { type: 'text', label: 'Title' },
        lede: { type: 'textarea', label: 'Lede' },
        note: { type: 'text', label: 'Note' },
        ctaPrimary: { type: 'text', label: 'WhatsApp button (second)' },
        ctaSecondary: { type: 'text', label: 'Consultation button (main)' },
        ...LAYOUT_FIELDS,
      },
      render: (props) => wrap(props, BLOCK_RENDERERS.HeroBlock(props)),
    },
    ProblemBlock: {
      label: 'Problem',
      fields: {
        title: { type: 'text', label: 'Heading' },
        points: {
          type: 'array',
          label: 'Problem Points',
          arrayFields: { text: { type: 'textarea', label: 'Point' } },
        },
        ...LAYOUT_FIELDS,
      },
      render: (props) => wrap(props, BLOCK_RENDERERS.ProblemBlock(props)),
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
        ...LAYOUT_FIELDS,
      },
      render: (props) => wrap(props, BLOCK_RENDERERS.HowItWorksBlock(props)),
    },
    ServicesBlock: {
      label: 'Services (7)',
      fields: {
        eyebrow: { type: 'text', label: 'Eyebrow' },
        title: { type: 'text', label: 'Heading' },
        modules: {
          type: 'array',
          label: 'Modules',
          arrayFields: {
            code: {
              type: 'select',
              label: 'Module Code',
              options: [
                { label: '01 Warehouse & Stock', value: '01' },
                { label: '02 Production', value: '02' },
                { label: '03 Web & API', value: '03' },
                { label: '04 Sales & Orders', value: '04' },
                { label: '05 Content Automation', value: '05' },
                { label: '06 CRM & Database', value: '06' },
                { label: '07 AI Chatbot', value: '07' },
              ],
            },
            title: { type: 'text', label: 'Title' },
            summary: { type: 'textarea', label: 'Summary' },
          },
        },
        ...LAYOUT_FIELDS,
      },
      render: (props) => wrap(props, BLOCK_RENDERERS.ServicesBlock(props)),
    },
    PlansBlock: {
      label: 'Plans (5)',
      fields: {
        eyebrow: { type: 'text', label: 'Eyebrow' },
        title: { type: 'text', label: 'Heading' },
        plans: {
          type: 'array',
          label: 'Pricing Tiers',
          arrayFields: {
            id: {
              type: 'select',
              label: 'Tier Style',
              options: [
                { label: 'Spark', value: 'spark' },
                { label: 'Lite', value: 'lite' },
                { label: 'Starter', value: 'starter' },
                { label: 'Growth (Highlighted)', value: 'growth' },
                { label: 'Enterprise', value: 'enterprise' },
              ],
            },
            name: { type: 'text', label: 'Plan Name' },
            priceRange: { type: 'text', label: 'Price Range' },
            forWho: { type: 'textarea', label: 'For Who' },
            includesText: { type: 'textarea', label: 'Includes (one item per line)' },
          },
        },
        ...LAYOUT_FIELDS,
      },
      render: (props) => wrap(props, BLOCK_RENDERERS.PlansBlock(props)),
    },
    CaseStudyBlock: {
      label: 'Case Study',
      fields: {
        eyebrow: { type: 'text', label: 'Eyebrow' },
        title: { type: 'text', label: 'Heading' },
        beforeText: { type: 'textarea', label: 'Before (one bullet per line)' },
        afterText: { type: 'textarea', label: 'After (one bullet per line)' },
        note: { type: 'textarea', label: 'Note' },
        ...LAYOUT_FIELDS,
      },
      render: (props) => wrap(props, BLOCK_RENDERERS.CaseStudyBlock(props)),
    },
    AboutBlock: {
      label: 'About',
      fields: {
        title: { type: 'text', label: 'Heading' },
        name: { type: 'text', label: 'Founder / Team Name (optional)' },
        bodyText: { type: 'textarea', label: 'Paragraphs (separate with blank line)' },
        ...LAYOUT_FIELDS,
      },
      render: (props) => wrap(props, BLOCK_RENDERERS.AboutBlock(props)),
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
        ...LAYOUT_FIELDS,
      },
      render: (props) => wrap(props, BLOCK_RENDERERS.FaqBlock(props)),
    },
    ContactBlock: {
      label: 'Contact',
      fields: {
        title: { type: 'text', label: 'Heading' },
        lede: { type: 'textarea', label: 'Lede' },
        privacyNote: { type: 'text', label: 'Privacy Note' },
        ...LAYOUT_FIELDS,
      },
      render: (props) => wrap(props, BLOCK_RENDERERS.ContactBlock(props)),
    },
    CtaBarBlock: {
      label: 'Closing CTA',
      fields: {
        title: { type: 'text', label: 'Heading' },
        text: { type: 'textarea', label: 'Body Text' },
        secondary: { type: 'text', label: 'Secondary Button Label' },
        ...LAYOUT_FIELDS,
      },
      render: (props) => wrap(props, BLOCK_RENDERERS.CtaBarBlock(props)),
    },
    CustomCardBlock: {
      label: 'Custom Card',
      fields: {
        eyebrow: { type: 'text', label: 'Eyebrow' },
        heading: { type: 'text', label: 'Heading' },
        body: { type: 'textarea', label: 'Body' },
        ctaLabel: { type: 'text', label: 'Button Label (optional)' },
        ctaHref: { type: 'text', label: 'Button Link (e.g. /kontak)' },
        ...LAYOUT_FIELDS,
      },
      defaultProps: {
        eyebrow: 'Info',
        heading: 'Judul bagian baru',
        body: 'Tambahkan penjelasan singkat atau pengumuman di sini.',
        ctaLabel: '',
        ctaHref: '/kontak',
      },
      render: (props) => wrap(props, BLOCK_RENDERERS.CustomCardBlock(props)),
    },
  },
};
