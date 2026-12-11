import { createRef, useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfButton } from '../button';
import { DfFormField, DfHint, DfLabel } from '../form-field';
import type { DfRadioGroupHandle } from '../radio';
import { DfButtonGroup, DfCheckboxButton, DfCheckboxButtonGroup, DfRadioButton, DfRadioButtonGroup } from './index';

afterEach(cleanup);

describe('Button Group', () => {
  it('forwards root attributes and ref and keeps child callbacks', () => {
    const ref = createRef<HTMLDivElement>();
    const onClick = vi.fn();
    render(
      <DfButtonGroup ref={ref} id="actions" aria-label="Actions">
        <DfButton onClick={onClick}>Save</DfButton>
      </DfButtonGroup>
    );

    expect(ref.current).toHaveAttribute('id', 'actions');
    fireEvent.click(screen.getByText('Save'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('forwards checkbox refs and inputs without sharing checked state', () => {
    const groupRef = createRef<HTMLDivElement>();
    const inputRef = createRef<HTMLInputElement>();
    const onCheckedChange = vi.fn();
    render(
      <DfCheckboxButtonGroup ref={groupRef} id="format" aria-label="Text styles">
        <DfCheckboxButton ref={inputRef} name="bold" defaultChecked onCheckedChange={onCheckedChange}>
          Bold
        </DfCheckboxButton>
        <DfCheckboxButton defaultChecked>Italic</DfCheckboxButton>
      </DfCheckboxButtonGroup>
    );

    expect(groupRef.current).toHaveAttribute('id', 'format');
    expect(inputRef.current).toHaveAttribute('name', 'bold');
    expect(inputRef.current).toBeChecked();
    fireEvent.click(screen.getByText('Bold'));
    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(false);
    expect(inputRef.current).not.toBeChecked();
    expect(screen.getByLabelText('Italic')).toBeChecked();
  });

  it('uses controlled checkbox state and forwards native change and blur callbacks', () => {
    const onChange = vi.fn();
    const onBlur = vi.fn();
    function ControlledCheckbox() {
      const [checked, setChecked] = useState(false);
      return (
        <DfCheckboxButtonGroup aria-label="Filters">
          <DfCheckboxButton checked={checked} onCheckedChange={setChecked} onChange={onChange} onBlur={onBlur}>
            Recent
          </DfCheckboxButton>
        </DfCheckboxButtonGroup>
      );
    }
    render(<ControlledCheckbox />);
    const input = screen.getByLabelText('Recent');
    fireEvent.click(input);
    fireEvent.blur(input);
    expect(input).toBeChecked();
    expect(onChange).toHaveBeenCalledOnce();
    expect(onBlur).toHaveBeenCalledOnce();
  });

  it('connects the checkbox group to its form field without reusing the group id for options', () => {
    const groupRef = createRef<HTMLDivElement>();
    const firstRef = createRef<HTMLInputElement>();
    const secondRef = createRef<HTMLInputElement>();
    render(
      <DfFormField>
        <DfLabel id="filter-label">Filters</DfLabel>
        <DfHint id="filter-hint">Select any</DfHint>
        <DfCheckboxButtonGroup ref={groupRef}>
          <DfCheckboxButton ref={firstRef}>Recent</DfCheckboxButton>
          <DfCheckboxButton ref={secondRef}>Archived</DfCheckboxButton>
        </DfCheckboxButtonGroup>
      </DfFormField>
    );

    expect(groupRef.current).toHaveAttribute('aria-labelledby', 'filter-label');
    expect(groupRef.current).toHaveAttribute('aria-describedby', 'filter-hint');
    expect(firstRef.current?.id).not.toBe(groupRef.current?.id);
    expect(firstRef.current?.id).not.toBe(secondRef.current?.id);
  });

  it('supports a controlled generic radio value and forwards the input ref', () => {
    const name = { sort: 'name' };
    const date = { sort: 'date' };
    const onValueChange = vi.fn();
    const dateRef = createRef<HTMLInputElement>();
    const view = (value: typeof name | undefined) => (
      <DfRadioButtonGroup aria-label="Sort by" value={value} onValueChange={onValueChange} name="sort">
        <DfRadioButton value={name}>Name</DfRadioButton>
        <DfRadioButton value={date} ref={dateRef}>
          Date
        </DfRadioButton>
      </DfRadioButtonGroup>
    );
    const { rerender } = render(view(undefined));
    expect(dateRef.current).toHaveAttribute('name', 'sort');
    fireEvent.click(screen.getByLabelText('Date'));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(date);
    expect(dateRef.current).not.toBeChecked();
    rerender(view(date));
    expect(dateRef.current).toBeChecked();
  });

  it('supports uncontrolled radio selection and the radio group focus handle', () => {
    const groupRef = createRef<DfRadioGroupHandle>();
    const onValueChange = vi.fn();
    render(
      <DfRadioButtonGroup aria-label="Sort by" defaultValue="date" ref={groupRef} onValueChange={onValueChange}>
        <DfRadioButton value="name">Name</DfRadioButton>
        <DfRadioButton value="date">Date</DfRadioButton>
      </DfRadioButtonGroup>
    );
    const name = screen.getByLabelText('Name');
    const date = screen.getByLabelText('Date');
    expect(date).toBeChecked();
    groupRef.current?.focus();
    expect(date).toHaveFocus();
    fireEvent.click(name);
    expect(name).toBeChecked();
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('name');
  });
});
