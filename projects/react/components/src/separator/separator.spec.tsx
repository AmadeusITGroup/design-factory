import { createRef } from 'react';
import { cleanup, render } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { DfSeparator } from './separator';

afterEach(cleanup);

describe('DfSeparator', () => {
  it('renders an empty horizontal separator by default', () => {
    const { getByRole } = render(<DfSeparator />);
    const separator = getByRole('separator');
    expect(separator.tagName).toBe('DIV');
    expect(separator.getAttribute('aria-orientation')).toBe('horizontal');
    expect(separator.className).toBe('df-separator df-separator-horizontal');
    expect(separator.childNodes.length).toBe(0);
  });

  it('renders a vertical separator', () => {
    const { getByRole } = render(<DfSeparator orientation="vertical" />);
    expect(getByRole('separator').getAttribute('aria-orientation')).toBe('vertical');
    expect(getByRole('separator').className).toBe('df-separator df-separator-vertical');
  });

  it('merges className and forwards native attributes, style and ref', () => {
    const ref = createRef<HTMLDivElement>();
    const { getByRole } = render(
      <DfSeparator ref={ref} id="divider" data-testid="divider" className="custom" style={{ marginBlock: '1rem' }} />
    );
    const separator = getByRole('separator');
    expect(ref.current).toBe(separator);
    expect(separator.id).toBe('divider');
    expect(separator.getAttribute('data-testid')).toBe('divider');
    expect(separator.className).toBe('df-separator df-separator-horizontal custom');
    expect(separator.style.marginBlock).toBe('1rem');
  });

  it('renders the separator contract on the server', () => {
    expect(renderToString(<DfSeparator orientation="vertical" className="custom" />)).toBe(
      '<div role="separator" aria-orientation="vertical" class="df-separator df-separator-vertical custom"></div>'
    );
  });
});
