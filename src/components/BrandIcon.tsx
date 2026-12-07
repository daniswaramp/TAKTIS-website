import { brandIcons, type BrandId } from '../lib/brandIcons';

// Decorative: the visible text next to it always names the brand.
export function BrandIcon({ id, className = 'h-4 w-4' }: { id: BrandId; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <path d={brandIcons[id].path} />
    </svg>
  );
}
