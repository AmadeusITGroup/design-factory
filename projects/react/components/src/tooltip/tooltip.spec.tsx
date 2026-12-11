import { createRef, StrictMode } from 'react';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfTooltip, DfTooltipConfigProvider } from './index';
import { DfOverflowTooltip } from './overflow';

afterEach(cleanup);

describe('DfTooltip', () => {
  it('preserves the child ref and props without a wrapper and cleans up on unmount', async () => {
    const dispose = vi.fn();
    const ref = vi.fn(() => dispose);
    const { container, getByRole, unmount } = render(
      <StrictMode>
        <DfTooltip content="Help" animated={false}>
          <button ref={ref} data-custom="kept">
            Trigger
          </button>
        </DfTooltip>
      </StrictMode>
    );
    const button = getByRole('button');
    expect(container.firstElementChild).toBe(button);
    expect(button).toHaveAttribute('data-custom', 'kept');
    expect(ref).toHaveBeenCalledWith(button);
    fireEvent.mouseEnter(button);
    await waitFor(() => expect(getByRole('tooltip')).toHaveTextContent('Help'));
    expect(button).toHaveAttribute('aria-describedby', getByRole('tooltip').id);
    unmount();
    expect(dispose).toHaveBeenCalled();
    expect(document.querySelector('[role="tooltip"]')).toBeNull();
  });

  it('updates text, placement, size and disabled props on the same trigger', async () => {
    const ref = createRef<HTMLButtonElement>();
    const { getByRole, queryByRole, rerender } = render(
      <DfTooltip content="First" animated={false}>
        <button ref={ref}>Trigger</button>
      </DfTooltip>
    );
    const trigger = ref.current;
    fireEvent.mouseEnter(getByRole('button'));
    await waitFor(() => expect(getByRole('tooltip')).toHaveTextContent('First'));
    rerender(
      <DfTooltip content="Updated" placement="bottom" size="lg" animated={false}>
        <button ref={ref}>Trigger</button>
      </DfTooltip>
    );
    await waitFor(() => expect(getByRole('tooltip')).toHaveTextContent('Updated'));
    await waitFor(() =>
      expect(getByRole('tooltip').getBoundingClientRect().top).toBeGreaterThanOrEqual(
        getByRole('button').getBoundingClientRect().bottom
      )
    );
    expect(ref.current).toBe(trigger);
    rerender(
      <DfTooltip content="Updated" disabled animated={false}>
        <button ref={ref}>Trigger</button>
      </DfTooltip>
    );
    await waitFor(() => expect(queryByRole('tooltip')).toBeNull());
    expect(trigger).not.toHaveAttribute('aria-describedby');
  });

  it.each([null, undefined, ''])('accepts empty content %s and later receives content', async (content) => {
    const { getByRole, queryByRole, rerender } = render(
      <DfTooltip content={content} animated={false}>
        <button>Trigger</button>
      </DfTooltip>
    );
    fireEvent.mouseEnter(getByRole('button'));
    expect(queryByRole('tooltip')).toBeNull();
    rerender(
      <DfTooltip content="Loaded" animated={false}>
        <button>Trigger</button>
      </DfTooltip>
    );
    await waitFor(() => expect(getByRole('tooltip')).toHaveTextContent('Loaded'));
  });

  it('portals into the nearest open dialog', async () => {
    const { getByRole } = render(
      <dialog open>
        <DfTooltip content="Dialog help" animated={false}>
          <button>Trigger</button>
        </DfTooltip>
      </dialog>
    );
    fireEvent.mouseEnter(getByRole('button'));
    await waitFor(() => expect(getByRole('dialog').contains(getByRole('tooltip'))).toBe(true));
  });
});

describe('DfOverflowTooltip', () => {
  it('runs component and render-element handlers and merges their styles', () => {
    const calls: string[] = [];
    const { getByTestId } = render(
      <DfOverflowTooltip
        render={<p onClick={() => calls.push('element')} style={{ width: 100, color: 'red' }} />}
        onClick={() => calls.push('component')}
        style={{ color: 'blue' }}
        data-testid="merged"
      >
        Text
      </DfOverflowTooltip>
    );
    fireEvent.click(getByTestId('merged'));
    expect(calls).toEqual(['component', 'element']);
    expect(getByTestId('merged').style.width).toBe('100px');
    expect(getByTestId('merged').style.color).toBe('blue');
  });
  it('forwards attributes and refs and merges the render element', () => {
    const ref = createRef<HTMLDivElement>();
    const elementRef = createRef<HTMLDivElement>();
    const { getByTestId, unmount } = render(
      <DfOverflowTooltip
        render={<p ref={elementRef} className="element" />}
        ref={ref}
        data-testid="overflow"
        className="custom"
      >
        Short text
      </DfOverflowTooltip>
    );
    expect(ref.current).toBe(getByTestId('overflow'));
    expect(elementRef.current).toBe(ref.current);
    expect(ref.current?.tagName).toBe('P');
    expect(ref.current).toHaveClass('element', 'custom');
    unmount();
    expect(ref.current).toBeNull();
    expect(elementRef.current).toBeNull();
  });

  it('supports the function render form and empty children', () => {
    const { getByTestId, queryByRole } = render(
      <DfOverflowTooltip render={(props) => <section {...props} />} data-testid="overflow" />
    );
    expect(getByTestId('overflow').tagName).toBe('SECTION');
    expect(queryByRole('button')).toBeNull();
  });

  it('merges nested providers, lets props override config and observes children updates', async () => {
    const view = (text: string, iconAriaLabel?: string) => (
      <DfTooltipConfigProvider config={{ animated: false, iconAriaLabel: 'Parent label' }}>
        <DfTooltipConfigProvider config={{ animated: false }}>
          <DfOverflowTooltip iconAriaLabel={iconAriaLabel} style={{ width: 80 }}>
            {text}
          </DfOverflowTooltip>
        </DfTooltipConfigProvider>
      </DfTooltipConfigProvider>
    );
    const { getByRole, queryByRole, rerender } = render(view('A very long overflowing text for the tooltip'));
    await waitFor(() => expect(getByRole('button', { name: 'Parent label' })).toBeTruthy());
    fireEvent.mouseEnter(getByRole('button'));
    await waitFor(() => expect(getByRole('tooltip')).toHaveTextContent('A very long overflowing text for the tooltip'));
    rerender(view('Updated very long overflowing text', 'Prop label'));
    await waitFor(() => expect(getByRole('button', { name: 'Prop label' })).toBeTruthy());
    await waitFor(() => expect(getByRole('tooltip')).toHaveTextContent('Updated very long overflowing text'));
    rerender(view('Short'));
    await waitFor(() => expect(queryByRole('button')).toBeNull());
  });

  it('uses default label and explicit content, including empty content fallback', async () => {
    const { getByRole, rerender } = render(
      <DfOverflowTooltip content="Override" animated={false} style={{ width: 40 }}>
        Long text content
      </DfOverflowTooltip>
    );
    await waitFor(() => expect(getByRole('button', { name: 'Show full text' })).toBeTruthy());
    fireEvent.mouseEnter(getByRole('button'));
    await waitFor(() => expect(getByRole('tooltip')).toHaveTextContent('Override'));
    rerender(
      <DfOverflowTooltip content={null} animated={false} style={{ width: 40 }}>
        Long text content
      </DfOverflowTooltip>
    );
    await waitFor(() => expect(getByRole('tooltip')).toHaveTextContent('Long text content'));
  });
});
