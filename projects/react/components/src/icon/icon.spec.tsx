import { createRef } from 'react';
import { cleanup, render } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { DfIcon } from './icon';
import { triangleExclamation } from './component-icons.gen';

afterEach(cleanup);

describe('DfIcon', () => {
  it('forwards the host attributes and ref while keeping the icon decorative', () => {
    const ref = createRef<HTMLSpanElement>();
    const { container } = render(
      <DfIcon ref={ref} className="fa-light fa-plane" style={{ color: 'red' }} data-testid="plane" />
    );
    expect(ref.current).toBe(container.firstElementChild);
    expect(ref.current?.className).toBe('df-icon fa-light fa-plane');
    expect(ref.current?.getAttribute('aria-hidden')).toBe('true');
    expect(ref.current?.getAttribute('data-testid')).toBe('plane');
    expect(ref.current?.style.color).toBe('red');
  });

  it('normalizes SVG attributes on the server without changing the source element', () => {
    const icon = (
      <svg viewBox="0 0 24 24" width="800" height="800">
        <path d="M4 11h16v2H4z" />
      </svg>
    );
    const document = new DOMParser().parseFromString(renderToString(<DfIcon icon={icon} />), 'text/html');
    const svg = document.querySelector('svg')!;
    expect(document.querySelector('.df-icon-svg')).not.toBeNull();
    expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
    expect(svg.getAttribute('width')).toBe('100%');
    expect(svg.getAttribute('height')).toBe('100%');
    expect(svg.getAttribute('preserveAspectRatio')).toBe('xMidYMid meet');
    expect(svg.getAttribute('focusable')).toBe('false');
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(icon.props.width).toBe('800');
  });

  it('updates and removes the SVG when the icon property changes', () => {
    const { container, rerender } = render(<DfIcon icon={triangleExclamation} />);
    expect(container.querySelector('svg')?.getAttribute('data-icon')).toBe('triangle-exclamation');
    rerender(
      <DfIcon
        icon={
          <svg viewBox="0 0 24 24">
            <circle r="5" />
          </svg>
        }
      />
    );
    expect(container.querySelector('circle')).not.toBeNull();
    expect(container.querySelector('path')).toBeNull();
    rerender(<DfIcon className="icon-df-logo" />);
    expect(container.querySelector('svg')).toBeNull();
    expect(container.firstElementChild?.className).toBe('df-icon icon-df-logo');
  });
});
