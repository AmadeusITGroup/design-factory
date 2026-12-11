import { createRef } from 'react';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DfError, DfFormField, DfHint, DfLabel } from '../form-field';
import { DfToggle } from './toggle';

afterEach(cleanup);

describe('DfToggle', () => {
  it('changes an uncontrolled value initialized with defaultChecked', () => {
    const { getByRole } = render(<DfToggle aria-label="Connection" defaultChecked />);
    const input = getByRole('switch', { name: 'Connection' });

    expect(input).toBeChecked();
    fireEvent.click(input);
    expect(input).not.toBeChecked();
  });

  it('follows controlled checked updates without keeping an unaccepted click', () => {
    const { getByRole, rerender } = render(<DfToggle aria-label="Connection" checked={false} />);
    const input = getByRole('switch', { name: 'Connection' });

    fireEvent.click(input);
    expect(input).not.toBeChecked();

    rerender(<DfToggle aria-label="Connection" checked />);
    expect(input).toBeChecked();
    fireEvent.click(input);
    expect(input).toBeChecked();
  });

  it('calls onCheckedChange and the native onChange once for each change', () => {
    const checkedChange = vi.fn();
    const change = vi.fn();
    const { getByRole } = render(
      <DfToggle aria-label="Connection" onCheckedChange={checkedChange} onChange={change} />
    );
    const input = getByRole('switch', { name: 'Connection' });

    fireEvent.click(input);
    expect(checkedChange).toHaveBeenCalledOnce();
    expect(checkedChange).toHaveBeenLastCalledWith(true);
    expect(change).toHaveBeenCalledOnce();
    expect(change.mock.calls[0][0].type).toBe('change');

    fireEvent.click(input);
    expect(checkedChange.mock.calls).toEqual([[true], [false]]);
    expect(change).toHaveBeenCalledTimes(2);
  });

  it('forwards object and callback refs to the focusable input', () => {
    const ref = createRef<HTMLInputElement>();
    const callbackRef = vi.fn();
    const { getByRole } = render(
      <DfToggle
        aria-label="Connection"
        ref={(node) => {
          ref.current = node;
          callbackRef(node);
        }}
      />
    );
    const input = getByRole('switch', { name: 'Connection' });

    expect(ref.current).toBe(input);
    expect(callbackRef).toHaveBeenCalledWith(input);
    ref.current?.focus();
    expect(input).toHaveFocus();
  });

  it('forwards native attributes to the input and className and style to the root', () => {
    const blur = vi.fn();
    const { container, getByRole } = render(
      <DfToggle
        aria-label="Connection"
        className="custom"
        data-source="settings"
        disabled
        form="settings-form"
        name="connection"
        onBlur={blur}
        style={{ marginTop: '4px' }}
        value="connected"
      />
    );
    const input = getByRole('switch', { name: 'Connection' });
    const root = container.querySelector('.df-toggle');

    expect(input).toHaveAttribute('name', 'connection');
    expect(input).toHaveAttribute('value', 'connected');
    expect(input).toHaveAttribute('form', 'settings-form');
    expect(input).toBeDisabled();
    expect(input).toHaveAttribute('data-source', 'settings');
    expect(root).toHaveClass('custom');
    expect(root).toHaveStyle({ marginTop: '4px' });
    expect(input).not.toHaveClass('custom');

    fireEvent.blur(input);
    expect(blur).toHaveBeenCalledOnce();
  });

  it('uses the form-field size unless the toggle supplies its own size', () => {
    const { container, getByRole, rerender } = render(
      <DfFormField size="lg">
        <DfLabel>Connection</DfLabel>
        <DfToggle />
      </DfFormField>
    );
    const input = getByRole('switch', { name: 'Connection' });

    expect(container.querySelector('.df-toggle')).toHaveClass('df-toggle-lg');
    rerender(
      <DfFormField size="lg">
        <DfLabel>Connection</DfLabel>
        <DfToggle size="sm" />
      </DfFormField>
    );
    expect(container.querySelector('.df-toggle')).toHaveClass('df-toggle-sm');
    expect(container.querySelector('.df-toggle')).not.toHaveClass('df-toggle-lg');
    expect(input).toHaveAttribute('id');
    expect(input.id).toMatch(/control$/);
    expect(container.querySelector('.df-label')).not.toHaveAttribute('for');
  });

  it('links the field label and orders content, caller and field description ids', () => {
    const { container, getByRole, rerender } = render(
      <DfFormField>
        <DfLabel>Connection</DfLabel>
        <DfToggle aria-describedby="caller-one caller-two" />
        <DfError id="error-id">Error</DfError>
        <DfHint id="hint-id">Hint</DfHint>
      </DfFormField>
    );
    const input = getByRole('switch');
    const contentId = container.querySelector('.df-toggle-content')?.id;

    expect(input).toHaveAttribute('aria-labelledby', container.querySelector('.df-label')?.id);
    expect(input).toHaveAttribute('aria-describedby', `${contentId} caller-one caller-two error-id hint-id`);
    expect(container.querySelector('.df-label')).not.toHaveAttribute('for');

    rerender(
      <DfFormField>
        <DfLabel>Connection</DfLabel>
        <DfToggle aria-labelledby="custom-label" />
      </DfFormField>
    );
    expect(input).toHaveAttribute('aria-labelledby', 'custom-label');
  });

  it('shows the mandatory indicator for field or toggle required without input validation attributes', () => {
    const { container, getByRole, rerender } = render(
      <DfFormField required invalid>
        <DfLabel>Connection</DfLabel>
        <DfToggle />
      </DfFormField>
    );
    const input = getByRole('switch');

    expect(container.querySelector('.df-label-mandatory-indicator')).toBeInTheDocument();
    expect(input).not.toHaveAttribute('required');
    expect(input).not.toHaveAttribute('aria-required');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input).not.toHaveAttribute('aria-checked');

    rerender(
      <DfFormField>
        <DfLabel>Connection</DfLabel>
        <DfToggle required />
      </DfFormField>
    );
    expect(container.querySelector('.df-label-mandatory-indicator')).toBeInTheDocument();
    expect(input).not.toHaveAttribute('required');
    expect(input).not.toHaveAttribute('aria-required');
  });

  it('clears toggle required registration when it unmounts', () => {
    const { container, rerender } = render(
      <DfFormField>
        <DfLabel>Connection</DfLabel>
        <DfToggle required />
      </DfFormField>
    );

    expect(container.querySelector('.df-label-mandatory-indicator')).toBeInTheDocument();
    rerender(
      <DfFormField>
        <DfLabel>Connection</DfLabel>
      </DfFormField>
    );
    expect(container.querySelector('.df-label-mandatory-indicator')).not.toBeInTheDocument();
  });
});
