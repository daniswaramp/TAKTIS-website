import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SegmentedControl } from './SegmentedControl';

const options = [
  { id: 'a', label: 'Semua' },
  { id: 'b', label: 'Untuk usaha' },
  { id: 'c', label: 'Untuk pendidikan' },
  { id: 'd', label: 'Untuk riset' },
] as const;

describe('SegmentedControl phone layout', () => {
  it('uses an even grid with the given column count on phones', () => {
    render(<SegmentedControl options={options} value="a" onChange={vi.fn()} ariaLabel="Filter" phoneColumns={2} />);
    const group = screen.getByRole('group', { name: 'Filter' });
    expect(group.className).toContain('segmented-grid');
    expect(group.style.getPropertyValue('--seg-cols')).toBe('2');
  });

  it('keeps the plain wrapping layout when no phone columns are given', () => {
    render(<SegmentedControl options={options} value="a" onChange={vi.fn()} ariaLabel="Filter" />);
    expect(screen.getByRole('group', { name: 'Filter' }).className).not.toContain('segmented-grid');
  });
});
