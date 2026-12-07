import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { content } from '../content';
import { brandIcons, toolIds } from '../lib/brandIcons';
import { ToolsStrip } from './ToolsStrip';

describe('ToolsStrip', () => {
  it('shows the label, one named item per tool, and the trademark note', () => {
    render(<ToolsStrip />);
    expect(screen.getByText(content.hero.toolsIntro)).toBeInTheDocument();
    const list = screen.getByRole('list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(toolIds.length);
    toolIds.forEach((id) => expect(within(list).getByText(brandIcons[id].name)).toBeInTheDocument());
    expect(screen.getByText(content.hero.toolsNote)).toBeInTheDocument();
  });

  it('repeats the list for a seamless marquee, hiding the copy from screen readers', () => {
    const { container } = render(<ToolsStrip />);
    const lists = container.querySelectorAll('ul');
    expect(lists).toHaveLength(2);
    expect(lists[0]).not.toHaveAttribute('aria-hidden');
    expect(lists[1]).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getAllByRole('list')).toHaveLength(1);
  });

  it('hides the decorative logos from screen readers', () => {
    const { container } = render(<ToolsStrip />);
    const svgs = container.querySelectorAll('svg');
    expect(svgs).toHaveLength(toolIds.length * 2);
    svgs.forEach((s) => expect(s).toHaveAttribute('aria-hidden', 'true'));
  });

  it('adds no links or buttons (nothing to tab through)', () => {
    render(<ToolsStrip />);
    expect(screen.queryAllByRole('link')).toHaveLength(0);
    expect(screen.queryAllByRole('button')).toHaveLength(0);
  });
});
