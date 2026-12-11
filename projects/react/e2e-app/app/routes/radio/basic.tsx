import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { DfError, DfFormField, DfLabel, type DfFormFieldSize } from '@design-factory/react/form-field';
import { DfRadio, DfRadioGroup } from '@design-factory/react/radio';
import styles from './basic.module.css';

const sizes = ['sm', 'md', 'lg'] as const;

interface RadioFieldProps {
  size: DfFormFieldSize;
  disabled: boolean;
  required: boolean;
  value: string;
  onValueChange: (value: string) => void;
}

function RadioField({ size, disabled, required, value, onValueChange }: RadioFieldProps) {
  const [touched, setTouched] = useState(false);
  const invalid = required && touched && !value;

  return (
    <DfFormField size={size} required={required} invalid={invalid}>
      <DfLabel>Select your option:</DfLabel>
      <DfRadioGroup value={value} disabled={disabled} onValueChange={onValueChange} onBlur={() => setTouched(true)}>
        <DfRadio value="option1">Option 1</DfRadio>
        <DfRadio value="option2">Option 2</DfRadio>
      </DfRadioGroup>
      {invalid && <DfError>Please select an option.</DfError>}
    </DfFormField>
  );
}

function RadioDemo({
  initialValue,
  disabled,
  required
}: Pick<RadioFieldProps, 'disabled' | 'required'> & { initialValue: string }) {
  const [value, setValue] = useState(initialValue);

  return (
    <div className={`demo-container ${styles['container']}`}>
      {sizes.map((size) => (
        <RadioField
          key={size}
          size={size}
          disabled={disabled}
          required={required}
          value={value}
          onValueChange={setValue}
        />
      ))}
    </div>
  );
}

export default function RadioBasic() {
  const [searchParams] = useSearchParams();
  const initialValue = searchParams.get('initialValue') ?? '';
  const disabled = searchParams.has('disabled') && searchParams.get('disabled') !== 'false';
  const required = !disabled && searchParams.has('required') && searchParams.get('required') !== 'false';

  return <RadioDemo key={initialValue} initialValue={initialValue} disabled={disabled} required={required} />;
}
