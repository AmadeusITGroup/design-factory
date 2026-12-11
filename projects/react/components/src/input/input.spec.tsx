import { createRef, useState } from 'react';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfAddonText, DfInput, DfInputClear, DfInputGroup, DfNumberInput, DfTextArea } from './index';
import { DfFormField } from '../form-field';

afterEach(cleanup);

describe('DfInput', () => {
  it('forwards native attributes and refs, merges classes, and does not set native required', () => {
    const ref = createRef<HTMLInputElement>();
    const { getByRole } = render(
      <DfInput ref={ref} required className="custom" aria-label="Name" placeholder="Name" />
    );
    const input = getByRole('textbox', { name: 'Name' });
    expect(ref.current).toBe(input);
    expect(input).toHaveClass('df-input', 'custom');
    expect(input).toHaveAttribute('type', 'text');
    expect(input).not.toHaveAttribute('required');
    expect(input).toHaveAttribute('aria-required', 'true');
  });

  it('supports controlled and uncontrolled changes and external form refs', () => {
    const change = vi.fn();
    const ref = createRef<HTMLInputElement>();
    const { getByLabelText, rerender } = render(
      <DfInput aria-label="field" defaultValue="a" ref={ref} onChange={change} />
    );
    fireEvent.change(getByLabelText('field'), { target: { value: 'b' } });
    expect(change).toHaveBeenCalled();
    expect(ref.current?.value).toBe('b');
    rerender(<DfInput aria-label="field" value="controlled" onChange={change} />);
    expect((getByLabelText('field') as HTMLInputElement).value).toBe('controlled');
    fireEvent.change(getByLabelText('field'), { target: { value: 'next' } });
    expect(change).toHaveBeenCalledTimes(2);
  });

  it('uses prop, group, then form-field size precedence', () => {
    const { getByLabelText } = render(
      <DfFormField size="lg">
        <DfInputGroup size="sm">
          <DfInput aria-label="one" />
          <DfInput aria-label="two" size="lg" />
        </DfInputGroup>
        <DfInput aria-label="field-size" />
      </DfFormField>
    );
    expect(getByLabelText('one')).toHaveClass('df-input-sm');
    expect(getByLabelText('two')).toHaveClass('df-input-lg');
    expect(getByLabelText('field-size')).toHaveClass('df-input-lg');
  });
});

describe('DfNumberInput', () => {
  it('reports parsed values and parse-error transitions', () => {
    const valueChange = vi.fn();
    const errorChange = vi.fn();
    const ref = createRef<HTMLInputElement>();
    const { getByRole } = render(
      <DfNumberInput
        aria-label="number"
        className="custom"
        autoComplete="off"
        ref={ref}
        onValueChange={valueChange}
        onParseErrorChange={errorChange}
      />
    );
    const input = getByRole('textbox');
    expect(ref.current).toBe(input);
    expect(input).toHaveClass('df-input', 'custom');
    expect(input).toHaveAttribute('type', 'text');
    expect(input).toHaveAttribute('inputmode', 'decimal');
    expect(input).toHaveAttribute('autocomplete', 'off');
    fireEvent.change(input, { target: { value: '12' } });
    fireEvent.change(input, { target: { value: '' } });
    fireEvent.change(input, { target: { value: 'abc' } });
    fireEvent.change(input, { target: { value: 'abc1' } });
    fireEvent.change(input, { target: { value: '4' } });
    expect(valueChange.mock.calls.map(([value]) => value)).toEqual([12, null, null, null, 4]);
    expect(errorChange.mock.calls).toEqual([[true], [false]]);
  });

  it('calls parse-error changes before value changes and native onChange', () => {
    const calls: string[] = [];
    const { getByRole } = render(
      <DfNumberInput
        aria-label="number"
        onParseErrorChange={(parseError) => calls.push(`parse:${parseError}`)}
        onValueChange={(value) => calls.push(`value:${value}`)}
        onChange={() => calls.push('native')}
      />
    );
    fireEvent.change(getByRole('textbox'), { target: { value: 'abc' } });
    expect(calls).toEqual(['parse:true', 'value:null', 'native']);
  });

  it('keeps invalid controlled text, syncs external values, and renders defaultValue', () => {
    const parseErrorChange = vi.fn();
    function Controlled() {
      const [value, setValue] = useState<number | null>(null);
      return (
        <>
          <DfNumberInput
            aria-label="number"
            value={value}
            onValueChange={setValue}
            onParseErrorChange={parseErrorChange}
          />
          <button onClick={() => setValue(8)}>external</button>
        </>
      );
    }
    const { getByLabelText, getByText } = render(<Controlled />);
    const input = getByLabelText('number') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'abc' } });
    expect(input.value).toBe('abc');
    fireEvent.click(getByText('external'));
    expect(input.value).toBe('8');
    fireEvent.change(input, { target: { value: 'abc' } });
    expect(parseErrorChange.mock.calls).toEqual([[true], [false], [true]]);
    const { getByRole } = render(<DfNumberInput aria-label="default" defaultValue={12} />);
    expect((getByRole('textbox', { name: 'default' }) as HTMLInputElement).value).toBe('12');
  });
});

describe('DfInputGroup', () => {
  it('adds classes to addon elements and focuses its input when the container is clicked', () => {
    const groupRef = createRef<HTMLDivElement>();
    const addonRef = createRef<HTMLDivElement>();
    const { getByLabelText, getByText, container } = render(
      <DfInputGroup
        ref={groupRef}
        className="custom"
        startAddon={
          <DfAddonText ref={addonRef} className="own">
            prefix
          </DfAddonText>
        }
      >
        <DfInput aria-label="group" defaultValue="abc" />
      </DfInputGroup>
    );
    expect(getByText('prefix')).toHaveClass('df-addon', 'df-addon-text', 'own');
    expect(addonRef.current).toBe(getByText('prefix'));
    expect(groupRef.current).toBe(container.querySelector('.df-input-group'));
    expect(groupRef.current).toHaveClass('custom');
    fireEvent.click(container.querySelector('.df-input-container')!);
    expect(getByLabelText('group')).toHaveFocus();
  });

  it('clears and focuses uncontrolled inputs, and forwards textarea refs and attributes', () => {
    const ref = createRef<HTMLTextAreaElement>();
    const { getByLabelText, getByRole } = render(
      <DfInputGroup>
        <DfInput aria-label="clearable" defaultValue="abc" />
        <DfInputClear />
      </DfInputGroup>
    );
    const input = getByLabelText('clearable') as HTMLInputElement;
    fireEvent.click(getByRole('button', { name: 'Clear input' }));
    expect(input.value).toBe('');
    expect(input).toHaveFocus();
    const area = render(<DfTextArea ref={ref} aria-label="notes" className="custom" rows={4} />);
    expect(ref.current).toBe(area.getByLabelText('notes'));
    expect(area.getByLabelText('notes')).toHaveClass('df-textarea', 'custom');
    expect(area.getByLabelText('notes')).toHaveAttribute('rows', '4');
  });

  it('shows the clear button when a callback ref sets an uncontrolled value', () => {
    const setInitialValue = (node: HTMLInputElement | null) => {
      if (node) node.value = 'x';
    };
    const { getByRole } = render(
      <DfInputGroup>
        <DfInput ref={setInitialValue} aria-label="registered" />
        <DfInputClear />
      </DfInputGroup>
    );
    expect(getByRole('button', { name: 'Clear input' })).toBeInTheDocument();
  });

  it('clears controlled inputs and disables clearing for disabled or read-only inputs', () => {
    const clearRef = createRef<HTMLButtonElement>();
    const clearClick = vi.fn();
    function Controlled() {
      const [value, setValue] = useState('value');
      return (
        <DfInputGroup>
          <DfInput aria-label="controlled" value={value} onChange={(event) => setValue(event.target.value)} />
          <DfInputClear
            ref={clearRef}
            aria-label="Erase"
            className="custom"
            data-testid="clear-button"
            onClick={clearClick}
          />
        </DfInputGroup>
      );
    }
    const { getByLabelText, getByRole, rerender } = render(<Controlled />);
    const input = getByLabelText('controlled');
    const clearButton = getByRole('button', { name: 'Erase' });
    expect(clearRef.current).toBe(clearButton);
    expect(clearButton).toHaveClass('custom');
    expect(clearButton).toHaveAttribute('data-testid', 'clear-button');
    fireEvent.click(clearButton);
    expect(clearClick).toHaveBeenCalledOnce();
    expect(input).toHaveValue('');
    expect(input).toHaveFocus();

    rerender(
      <DfInputGroup>
        <DfInput aria-label="disabled" defaultValue="value" disabled />
        <DfInputClear />
      </DfInputGroup>
    );
    expect(getByRole('button', { name: 'Clear input' })).toBeDisabled();
    rerender(
      <DfInputGroup>
        <DfInput aria-label="readonly" defaultValue="value" readOnly />
        <DfInputClear />
      </DfInputGroup>
    );
    expect(getByRole('button', { name: 'Clear input' })).toBeDisabled();
    rerender(
      <DfInputGroup>
        <DfInput aria-label="active" defaultValue="value" />
        <DfInputClear disabled />
      </DfInputGroup>
    );
    expect(getByRole('button', { name: 'Clear input' })).toBeDisabled();
  });

  it('keeps the clear wrapper when empty and adds its class to a valid end addon', () => {
    const { container, getByText, queryByRole } = render(
      <DfInputGroup endAddon={<span className="own">suffix</span>}>
        <DfInput aria-label="empty" />
        <DfInputClear />
      </DfInputGroup>
    );
    expect(queryByRole('button', { name: 'Clear input' })).not.toBeInTheDocument();
    expect(container.querySelector('.df-input-clear')).toBeInTheDocument();
    expect(getByText('suffix')).toHaveClass('df-addon', 'own');
  });

  it('cleans up the registered input when the group unmounts', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { unmount } = render(
      <DfInputGroup>
        <DfInput aria-label="group" defaultValue="value" />
      </DfInputGroup>
    );
    unmount();
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });
});
