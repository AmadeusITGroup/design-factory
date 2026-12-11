import { useState, type ComponentProps } from 'react';
import { DfButton } from '@design-factory/react/button';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/react/form-field';
import { DfInput } from '@design-factory/react/input';
import styles from './form-field.module.css';

export default function FormFieldInputBasic() {
  const [value, setValue] = useState('');
  const [touched, setTouched] = useState(false);
  const errors = {
    required: !value,
    length: !!value && (value.length < 8 || value.length > 20),
    pattern: !!value && !/^[a-zA-Z0-9]+$/.test(value)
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
        <DfInput value={value} onChange={(event) => setValue(event.target.value)} onBlur={() => setTouched(true)} />
        {touched && errors.required && <DfError>Please provide the field.</DfError>}
        {touched && errors.length && <DfError>Field must be between 8 and 20 characters long.</DfError>}
        {touched && errors.pattern && <DfError>Field must contain only alphanumeric characters.</DfError>}
        <DfHint>Please fill out, must be 8-20 characters long.</DfHint>
        <DfHint>This is required to process your request.</DfHint>
      </DfFormField>
      <div>
        <DfButton type="submit">Submit</DfButton>
      </div>
    </form>
  );
}
