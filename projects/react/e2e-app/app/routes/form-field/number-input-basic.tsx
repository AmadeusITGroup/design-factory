import { useRef, useState, type ComponentProps } from 'react';
import { DfButton } from '@design-factory/react/button';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/react/form-field';
import { DfNumberInput } from '@design-factory/react/input';
import styles from './form-field.module.css';

export default function FormFieldNumberInputBasic() {
  const [value, setValue] = useState<number | null>(null);
  const [parseError, setParseError] = useState(false);
  const [touched, setTouched] = useState(false);
  const parseErrorRef = useRef(false);
  const errors = {
    required: value === null && !parseError,
    range: value !== null && (value < 0 || value > 1000),
    parse: parseError
  };
  const invalid = Object.values(errors).some(Boolean);
  const onSubmit: ComponentProps<'form'>['onSubmit'] = (event) => {
    event.preventDefault();
    setTouched(true);
    if (!invalid) {
      console.log('Form Submitted', value);
    }
  };

  return (
    <form className={styles['formLayout']} autoComplete="off" noValidate onSubmit={onSubmit}>
      <DfFormField required invalid={touched && invalid}>
        <DfLabel>Mandatory field</DfLabel>
        <DfNumberInput
          value={value}
          onParseErrorChange={(next) => {
            parseErrorRef.current = next;
            setParseError(next);
          }}
          onValueChange={(next) => {
            if (!parseErrorRef.current) setValue(next);
          }}
          onBlur={() => setTouched(true)}
        />
        {touched && errors.required && <DfError>Please provide the field.</DfError>}
        {touched && errors.range && <DfError>Field must be between 0 and 1000.</DfError>}
        {touched && errors.parse && <DfError>Field must be a valid number.</DfError>}
        <DfHint>Please fill out, must be a valid number between 0 and 1000.</DfHint>
        <DfHint>This is required to process your request.</DfHint>
      </DfFormField>
      <div>
        <DfButton type="submit">Submit</DfButton>
      </div>
    </form>
  );
}
