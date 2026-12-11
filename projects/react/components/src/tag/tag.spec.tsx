import { createRef } from 'react';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfTag, DfTagButton } from './tag';

afterEach(cleanup);

describe.each([DfTag, DfTagButton])('%s', (Component) => {
  it('uses default visual props and forwards native props and ref', () => {
    const ref = createRef<HTMLSpanElement>();
    const { getByLabelText } = render(
      <Component aria-label="Label" ref={ref} className="custom" title="Title" style={{ opacity: 0.5 }} />
    );
    const host = getByLabelText('Label');
    expect(ref.current).toBe(host);
    expect(host.tagName).toBe('SPAN');
    expect(host.className).toContain('df-tag-info df-tag-soft custom');
    expect(host.textContent).toBe('');
    expect(host.title).toBe('Title');
    expect(host.style.opacity).toBe('0.5');
    ref.current?.focus();
    expect(document.activeElement).toBe(host);
  });

  it('maps visual overrides and disabled state', () => {
    const { getByLabelText } = render(
      <Component aria-label="Label" type="danger" size="lg" appearance="outline" disabled>
        Label
      </Component>
    );
    const host = getByLabelText('Label');
    expect(host.className).toContain('df-tag-danger df-tag-lg df-tag-outline');
    expect(host.hasAttribute('tabindex')).toBe(false);
    expect(host.getAttribute('aria-disabled')).toBe('true');
    host.focus();
    expect(document.activeElement).not.toBe(host);
  });
});

describe('DfTag', () => {
  it('requests parent-owned removal and stops close-click propagation', () => {
    const close = vi.fn();
    const click = vi.fn();
    const { getByRole, rerender } = render(
      <DfTag aria-label="Label" onCloseRequested={close} onClick={click}>
        Label
      </DfTag>
    );
    const host = getByRole('group');
    fireEvent.click(host.querySelector('.df-tag-close-icon')!);
    expect(close).toHaveBeenCalledTimes(1);
    expect(click).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(host);
    fireEvent.keyDown(host, { key: 'Delete' });
    fireEvent.keyDown(host, { key: 'Backspace' });
    fireEvent.keyDown(host, { key: 'Enter' });
    expect(close).toHaveBeenCalledTimes(3);
    expect(host.textContent).toBe('Label');
    rerender(
      <DfTag aria-label="Label" disabled onCloseRequested={close}>
        Label
      </DfTag>
    );
    fireEvent.click(host.querySelector('.df-tag-close')!);
    fireEvent.keyDown(host, { key: 'Delete' });
    expect(close).toHaveBeenCalledTimes(3);
  });

  it('forwards keyboard handlers without closing for descendant keys or unrelated keys', () => {
    const close = vi.fn();
    const keydown = vi.fn();
    const { getByRole } = render(
      <DfTag aria-label="Label" onCloseRequested={close} onKeyDown={keydown}>
        Label
      </DfTag>
    );
    fireEvent.keyDown(getByRole('group').firstElementChild!, { key: 'Delete' });
    fireEvent.keyDown(getByRole('group'), { key: 'Escape' });
    expect(close).not.toHaveBeenCalled();
    expect(keydown).toHaveBeenCalledTimes(2);
  });

  it('supports removal controls without a callback', () => {
    const { getByRole } = render(<DfTag aria-label="Label" />);
    fireEvent.click(getByRole('group').querySelector('.df-tag-close')!);
    fireEvent.keyDown(getByRole('group'), { key: 'Backspace' });
    expect(document.activeElement).toBe(getByRole('group'));
  });
});

describe('DfTagButton', () => {
  it('uses native onClick for pointer and keyboard activation and bubbles to ancestors', () => {
    const click = vi.fn();
    const ancestor = vi.fn();
    const { getByRole } = render(
      <div onClick={ancestor}>
        <DfTagButton aria-label="Label" onClick={click}>
          Label
        </DfTagButton>
      </div>
    );
    const host = getByRole('button');
    fireEvent.click(host.firstElementChild!);
    fireEvent.keyDown(host, { key: 'Enter' });
    fireEvent.keyDown(host, { key: ' ' });
    expect(click).toHaveBeenCalledTimes(3);
    expect(ancestor).toHaveBeenCalledTimes(3);
    expect(document.activeElement).toBe(host);
  });

  it('blocks direct host clicks, descendant keys and all disabled activations', () => {
    const click = vi.fn();
    const ancestor = vi.fn();
    const { getByRole, rerender } = render(
      <div onClick={ancestor}>
        <DfTagButton aria-label="Label" onClick={click}>
          Label
        </DfTagButton>
      </div>
    );
    const host = getByRole('button');
    fireEvent.click(host);
    fireEvent.keyDown(host.firstElementChild!, { key: 'Enter' });
    fireEvent.keyDown(host, { key: 'Escape' });
    rerender(
      <div onClick={ancestor}>
        <DfTagButton aria-label="Label" onClick={click} disabled>
          Label
        </DfTagButton>
      </div>
    );
    fireEvent.click(host.firstElementChild!);
    fireEvent.keyDown(host, { key: 'Enter' });
    fireEvent.keyDown(host, { key: ' ' });
    expect(click).not.toHaveBeenCalled();
    expect(ancestor).not.toHaveBeenCalled();
  });
});
