import { useState } from 'react';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/react/form-field';
import { DfIcon } from '@design-factory/react/icon';
import { DfInput, DfInputGroup } from '@design-factory/react/input';
import styles from './form-field.module.css';

export default function FormFieldInputHorizontal() {
  const [value, setValue] = useState('testa/a');
  const errors = { required: !value, pattern: !!value && !/^[a-zA-Z0-9]+$/.test(value) };
  const invalid = errors.required || errors.pattern;

  return (
    <div className={styles['formContainer']}>
      <DfFormField orientation="horizontal" required invalid={invalid}>
        <DfLabel infoTooltip="Mandatory field has to be filled to proceed" infoAriaLabel="Show more information">
          Mandatory field
        </DfLabel>
        <DfInput value={value} onChange={(event) => setValue(event.target.value)} />
        {errors.required && <DfError>Please provide the field.</DfError>}
        {errors.pattern && <DfError>Field must contain only alphanumeric characters.</DfError>}
        <DfHint>Please provide the field.</DfHint>
      </DfFormField>
      <DfFormField orientation="horizontal" required invalid={invalid}>
        <DfLabel infoTooltip="Mandatory field has to be filled to proceed" infoAriaLabel="Show more information">
          Mandatory field
        </DfLabel>
        <DfInputGroup>
          <DfIcon className="fal fa-search" />
          <DfInput type="search" value={value} onChange={(event) => setValue(event.target.value)} />
        </DfInputGroup>
        {errors.required && <DfError>Please provide the field.</DfError>}
        {errors.pattern && <DfError>Field must contain only alphanumeric characters.</DfError>}
        <DfHint>Please provide the field.</DfHint>
      </DfFormField>
    </div>
  );
}
