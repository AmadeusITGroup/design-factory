import { createRef } from 'react';
import { cleanup, render, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useDirective, useMergedRefs, useWidget } from './use-widget';
import { DfTooltipConfigProvider, useDfTooltipConfig } from '../tooltip/tooltip.config';

afterEach(cleanup);

describe('widget lifecycle', () => {
  it('creates once, patches on commits, subscribes, and unsubscribes on unmount', () => {
    const unsubscribe = vi.fn();
    const widget = { patch: vi.fn(), state$: { subscribe: vi.fn(() => unsubscribe), get: () => 42 } };
    const create = vi.fn(() => widget);
    const { result, rerender, unmount } = renderHook(({ value }) => useWidget(create, { value }), {
      initialProps: { value: 1 }
    });
    expect(result.current).toBe(42);
    rerender({ value: 2 });
    expect(create).toHaveBeenCalledTimes(1);
    expect(widget.patch).toHaveBeenLastCalledWith({ value: 2 });
    unmount();
    expect(unsubscribe).toHaveBeenCalledOnce();
  });

  it('updates directive args without reattaching and destroys on ref cleanup', () => {
    const update = vi.fn();
    const destroy = vi.fn();
    const directive = vi.fn(() => ({ update, destroy }));
    const ref = createRef<HTMLDivElement>();
    function Host({ value }: { value: string }) {
      return <div ref={useMergedRefs(ref, useDirective(directive, value))} />;
    }
    const { rerender, unmount } = render(<Host value="first" />);
    expect(directive).toHaveBeenCalledWith(ref.current, 'first');
    rerender(<Host value="second" />);
    expect(directive).toHaveBeenCalledOnce();
    expect(update).toHaveBeenLastCalledWith('second');
    unmount();
    expect(destroy).toHaveBeenCalledOnce();
    expect(ref.current).toBeNull();
  });

  it('accepts directives without lifecycle methods and clears legacy callback refs', () => {
    const ref = vi.fn();
    const directive = () => undefined;
    function Host() {
      return <div ref={useMergedRefs(ref, useDirective(directive, undefined))} />;
    }
    const { unmount } = render(<Host />);
    unmount();
    expect(ref).toHaveBeenLastCalledWith(null);
  });
});

describe('tooltip config', () => {
  it('resolves defaults, nested config, prop overrides and config updates', () => {
    const defaults = renderHook(() => useDfTooltipConfig({}));
    expect(defaults.result.current).toEqual({ animated: true, iconAriaLabel: 'Show full text' });
    function Host({ animated }: { animated?: boolean }) {
      const config = useDfTooltipConfig({ animated });
      return <output>{JSON.stringify(config)}</output>;
    }
    const view = (label: string, animated?: boolean) => (
      <DfTooltipConfigProvider config={{ animated: false, iconAriaLabel: label }}>
        <DfTooltipConfigProvider config={{ iconAriaLabel: undefined }}>
          <Host animated={animated} />
        </DfTooltipConfigProvider>
      </DfTooltipConfigProvider>
    );
    const { getByRole, rerender } = render(view('Parent'));
    expect(JSON.parse(getByRole('status').textContent ?? '')).toEqual({ animated: false, iconAriaLabel: 'Parent' });
    rerender(view('Updated', true));
    expect(JSON.parse(getByRole('status').textContent ?? '')).toEqual({ animated: true, iconAriaLabel: 'Updated' });
  });
});
