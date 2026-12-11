import { createRef } from 'react';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DfError, DfFormField, DfHint, DfLabel, useDfFormFieldControl, type DfFormFieldControlOptions } from './index';

afterEach(cleanup);

describe('DfLabel information tooltip', () => {
  it.each(['hover', 'focus'])('shows the information text on %s and describes the icon', async (interaction) => {
    const { getByRole } = render(
      <DfLabel infoTooltip="Helpful information" infoAriaLabel="More information">
        Label
      </DfLabel>
    );
    const trigger = getByRole('button', { name: 'More information' });
    if (interaction === 'hover') {
      fireEvent.mouseEnter(trigger);
    } else {
      trigger.focus();
    }
    await waitFor(() => expect(getByRole('tooltip')).toHaveTextContent('Helpful information'));
    expect(trigger).toHaveAttribute('aria-describedby', getByRole('tooltip').id);
  });

  it.each([undefined, ''])('omits the icon and tooltip for empty information %s', (infoTooltip) => {
    const { queryByRole } = render(<DfLabel infoTooltip={infoTooltip}>Label</DfLabel>);
    expect(queryByRole('button')).toBeNull();
    expect(queryByRole('tooltip')).toBeNull();
  });
});

function Control(props: DfFormFieldControlOptions) {
  const control = useDfFormFieldControl(props);
  return (
    <input
      data-testid="control"
      id={control.id}
      aria-labelledby={props.labelAssociation === 'aria-labelledby' ? control.labelId : undefined}
      aria-describedby={control['aria-describedby']}
      data-required={control.required}
      data-invalid={control.invalid}
      data-size={control.size}
    />
  );
}

describe('DfFormField', () => {
  it('forwards native attributes, merges className and forwards refs', () => {
    const fieldRef = createRef<HTMLDivElement>();
    const labelRef = createRef<HTMLLabelElement>();
    const hintRef = createRef<HTMLDivElement>();
    const errorRef = createRef<HTMLDivElement>();
    const { getByTestId } = render(
      <DfFormField ref={fieldRef} className="custom" data-testid="field">
        <DfLabel ref={labelRef} data-testid="label">
          Label
        </DfLabel>
        <Control />
        <DfError ref={errorRef}>Error</DfError>
        <DfHint ref={hintRef}>Hint</DfHint>
      </DfFormField>
    );
    expect(fieldRef.current).toBe(getByTestId('field'));
    expect(getByTestId('field')).toHaveClass('df-form-field', 'custom');
    expect(labelRef.current).toBe(getByTestId('label'));
    expect(hintRef.current?.textContent).toBe('Hint');
    expect(errorRef.current?.textContent).toBe('Error');
  });

  it('links the label, errors and hints to the control', () => {
    const { getByTestId, getByText } = render(
      <DfFormField>
        <DfLabel data-testid="label">Label</DfLabel>
        <Control aria-describedby="external" />
        <DfHint>Hint</DfHint>
        <DfError>Error</DfError>
      </DfFormField>
    );
    const control = getByTestId('control');
    expect(getByTestId('label')).toHaveAttribute('for', control.id);
    expect(control).toHaveAttribute('aria-describedby', `external ${getByText('Error').id} ${getByText('Hint').id}`);
  });

  it('uses app-provided ids', () => {
    const { getByTestId } = render(
      <DfFormField>
        <DfLabel id="label-id" data-testid="label">
          Label
        </DfLabel>
        <Control id="control-id" labelAssociation="aria-labelledby" />
        <DfError id="error-id">Error</DfError>
        <DfHint id="hint-id">Hint</DfHint>
      </DfFormField>
    );
    const control = getByTestId('control');
    expect(control).toHaveAttribute('id', 'control-id');
    expect(control).toHaveAttribute('aria-labelledby', 'label-id');
    expect(control).toHaveAttribute('aria-describedby', 'error-id hint-id');
    expect(getByTestId('label')).not.toHaveAttribute('for');
  });

  it('provides size, required and invalid to the control, with control options taking precedence', () => {
    const { getByTestId, rerender } = render(
      <DfFormField size="lg" required invalid>
        <Control />
      </DfFormField>
    );
    expect(getByTestId('control').dataset).toMatchObject({ required: 'true', invalid: 'true', size: 'lg' });
    rerender(
      <DfFormField size="lg" required invalid>
        <Control size="sm" required={false} invalid={false} />
      </DfFormField>
    );
    expect(getByTestId('control').dataset).toMatchObject({ required: 'false', invalid: 'false', size: 'sm' });
  });

  it('updates aria-describedby when errors are added and removed', () => {
    const Field = ({ error }: { error: boolean }) => (
      <DfFormField>
        <Control />
        {error && <DfError id="error-id">Error</DfError>}
        <DfHint id="hint-id">Hint</DfHint>
      </DfFormField>
    );
    const { getByTestId, rerender } = render(<Field error={false} />);
    expect(getByTestId('control')).toHaveAttribute('aria-describedby', 'hint-id');
    rerender(<Field error />);
    expect(getByTestId('control')).toHaveAttribute('aria-describedby', 'error-id hint-id');
  });
});

describe('useDfFormFieldControl', () => {
  it('works outside a DfFormField with its options only', () => {
    const { getByTestId } = render(<Control id="standalone" required size="sm" aria-describedby="desc" />);
    const control = getByTestId('control');
    expect(control).toHaveAttribute('id', 'standalone');
    expect(control).toHaveAttribute('aria-describedby', 'desc');
    expect(control.dataset).toMatchObject({ required: 'true', invalid: 'false', size: 'sm' });
  });
});
