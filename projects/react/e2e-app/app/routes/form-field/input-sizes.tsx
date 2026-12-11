import { useState } from 'react';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/react/form-field';
import { DfInput } from '@design-factory/react/input';
import styles from './form-field.module.css';

export default function FormFieldInputSizes() {
  const [value, setValue] = useState('testa/a');
  const errors = { required: !value, pattern: !!value && !/^[a-zA-Z0-9]+$/.test(value) };
  const invalid = errors.required || errors.pattern;

  return (
    <div className={styles['formContainer']}>
      {(['sm', undefined, 'lg'] as const).map((size) => (
        <form key={size ?? 'md'} noValidate autoComplete="off">
          <DfFormField size={size} required invalid={invalid}>
            <DfLabel infoTooltip="more info">Mandatory field</DfLabel>
            <DfInput value={value} onChange={(event) => setValue(event.target.value)} />
            {errors.required && <DfError>Please provide the field.</DfError>}
            {errors.pattern && <DfError>Field must contain only alphanumeric characters.</DfError>}
            <DfHint>Please fill out, must be 8-20 characters long.</DfHint>
            <DfHint>This is required to process your request.</DfHint>
          </DfFormField>
        </form>
      ))}
    </div>
  );
}
