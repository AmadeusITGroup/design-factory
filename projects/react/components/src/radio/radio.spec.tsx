import { createRef } from 'react';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfRadio, DfRadioGroup, type DfRadioGroupHandle } from '.';

afterEach(cleanup);

describe('DfRadioGroup', () => {
  it('updates uncontrolled selection and calls onValueChange only when the selection changes', () => {
    const onValueChange = vi.fn();
    const { getByLabelText } = render(
      <DfRadioGroup defaultValue="first" onValueChange={onValueChange}>
        <DfRadio value="first">First</DfRadio>
        <DfRadio value="second">Second</DfRadio>
      </DfRadioGroup>
    );
    const first = getByLabelText('First');
    const second = getByLabelText('Second');

    expect(first).toBeChecked();
    fireEvent.click(second);
    fireEvent.click(second);
    expect(first).not.toBeChecked();
    expect(second).toBeChecked();
    expect(onValueChange.mock.calls).toEqual([['second']]);
  });

  it('treats explicit undefined as controlled and matches object values by reference', () => {
    const option = { id: 'payment' };
    const onValueChange = vi.fn();
    const renderGroup = (value: typeof option | undefined) => (
      <DfRadioGroup value={value} onValueChange={onValueChange}>
        <DfRadio value={option}>Card</DfRadio>
      </DfRadioGroup>
    );
    const { getByLabelText, rerender } = render(renderGroup(undefined));
    const radio = getByLabelText('Card');

    fireEvent.click(radio);
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(option);
    expect(onValueChange.mock.calls[0][0]).toBe(option);
    expect(radio).not.toBeChecked();

    rerender(renderGroup({ ...option }));
    expect(radio).not.toBeChecked();
    rerender(renderGroup(option));
    expect(radio).toBeChecked();
    rerender(renderGroup(undefined));
    expect(radio).not.toBeChecked();
  });

  it('exposes a focus handle for the selected enabled radio or the first enabled radio', () => {
    const ref = createRef<DfRadioGroupHandle>();
    const renderGroup = (value: string | undefined, disabled = false) => (
      <DfRadioGroup ref={ref} value={value} disabled={disabled}>
        <DfRadio value="blocked" disabled>
          Blocked
        </DfRadio>
        <div>
          <DfRadio value="first">First enabled</DfRadio>
        </div>
        <DfRadio value="second">Second enabled</DfRadio>
      </DfRadioGroup>
    );
    const { getByLabelText, rerender, unmount } = render(renderGroup('second'));

    ref.current?.focus();
    expect(getByLabelText('Second enabled')).toHaveFocus();
    rerender(renderGroup('blocked'));
    ref.current?.focus({ preventScroll: true });
    expect(getByLabelText('First enabled')).toHaveFocus();

    rerender(renderGroup('second', true));
    const activeElement = document.activeElement;
    ref.current?.focus();
    expect(document.activeElement).toBe(activeElement);
    unmount();
    expect(ref.current).toBeNull();
  });

  it('forwards group and input attributes, the input ref, and the blur event', () => {
    const inputRef = createRef<HTMLInputElement>();
    const onBlur = vi.fn();
    const { container } = render(
      <DfRadioGroup id="payment" name="payment-method" onBlur={onBlur} data-source="settings">
        <DfRadio value="card" id="card" ref={inputRef} title="Option title">
          Card
        </DfRadio>
      </DfRadioGroup>
    );
    const group = container.querySelector('#payment');
    const input = inputRef.current!;

    expect(group).toHaveAttribute('data-source', 'settings');
    expect(input).toBe(container.querySelector('#card'));
    expect(input).toHaveAttribute('name', 'payment-method');
    expect(input).toHaveAttribute('title', 'Option title');
    expect(input).not.toHaveAttribute('value');
    fireEvent.blur(input);
    expect(onBlur).toHaveBeenCalledOnce();
    expect(onBlur.mock.calls[0][0].target).toBe(input);
  });
});
