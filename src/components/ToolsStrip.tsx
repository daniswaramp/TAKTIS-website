import { useContent } from '../i18n';
import { brandIcons, toolIds } from '../lib/brandIcons';
import { BrandIcon } from './BrandIcon';

// Two identical lists side by side so the slow marquee loops without a seam. The second one
// is hidden from assistive tech; with reduced motion only the first shows, wrapped.
const list = (hidden?: boolean) => (
  <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-2 pr-2">
    {toolIds.map((id) => (
      <li
        key={id}
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-g2-sm border border-border bg-white px-2.5 py-1.5 font-sans text-xs font-medium text-deep-navy"
      >
        <BrandIcon id={id} className="h-3.5 w-3.5 text-logo-teal" />
        {brandIcons[id].name}
      </li>
    ))}
  </ul>
);

export function ToolsStrip() {
  const { hero } = useContent();
  return (
    <div className="mt-6">
      <p className="font-sans text-sm font-semibold text-deep-navy">{hero.toolsIntro}</p>
      <div className="marquee mt-2">
        <div className="marquee-track">
          {list()}
          {list(true)}
        </div>
      </div>
      <p className="mt-2 font-sans text-xs text-body">{hero.toolsNote}</p>
    </div>
  );
}
