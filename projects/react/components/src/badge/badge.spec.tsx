import { createRef } from 'react';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DfBadge, type DfBadgeType } from './badge';

afterEach(cleanup);

describe('DfBadge', () => {
  it('renders empty content with the default visual props', () => {
    const { container } = render(<DfBadge />);
    expect(container.firstElementChild?.tagName).toBe('SPAN');
    expect(container.firstElementChild?.className).toBe('df-badge df-badge-info df-badge-solid');
    expect(container.firstElementChild?.childNodes.length).toBe(0);
  });

  it.each<DfBadgeType>(['success', 'info', 'warning', 'danger', 'neutral', 'tip', 'chromatic1', 'chromatic2', 'white'])(
    'maps type %s',
    (type) => {
      const { container } = render(<DfBadge type={type} />);
      expect(container.firstElementChild?.classList.contains(`df-badge-${type}`)).toBe(true);
    }
  );

  it.each(['sm', 'md', 'lg'] as const)('maps size %s and renders a decorative dot before children', (size) => {
    const { container } = render(
      <DfBadge size={size} appearance="dot">
        Status
      </DfBadge>
    );
    const badge = container.firstElementChild!;
    expect(badge.classList.contains(`df-badge-${size}`)).toBe(size !== 'md');
    expect(badge.classList.contains('df-badge-dot')).toBe(true);
    expect(badge.firstElementChild?.getAttribute('aria-hidden')).toBe('true');
    expect(badge.lastChild?.textContent).toBe('Status');
  });

  it('forwards native props, children and the span ref and merges className', () => {
    const ref = createRef<HTMLSpanElement>();
    const { getByTestId } = render(
      <DfBadge ref={ref} data-testid="badge" title="Status" className="custom" style={{ opacity: 0.5 }}>
        <strong>Ready</strong>
      </DfBadge>
    );
    const badge = getByTestId('badge');
    expect(ref.current).toBe(badge);
    expect(badge.title).toBe('Status');
    expect(badge.style.opacity).toBe('0.5');
    expect(badge.classList.contains('custom')).toBe(true);
    expect(badge.querySelector('strong')?.textContent).toBe('Ready');
  });
});
