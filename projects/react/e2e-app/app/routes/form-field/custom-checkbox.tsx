import { useId, useState, type ReactNode } from 'react';
import { useDfFormFieldControl, type DfFormFieldSize } from '@design-factory/react/form-field';
import styles from './form-field.module.css';

interface CustomCheckboxProps {
  required?: boolean;
  invalid?: boolean;
  size?: DfFormFieldSize;
  'aria-labelledby'?: string;
  children?: ReactNode;
}

export function CustomCheckbox({
  required,
  invalid,
  size,
  'aria-labelledby': labelledBy,
  children
}: CustomCheckboxProps) {
  const [checked, setChecked] = useState(false);
  const contentId = useId();
  const control = useDfFormFieldControl({ required, invalid, size, labelAssociation: 'aria-labelledby' });
  const labelId = labelledBy ?? control.labelId;
  return (
    <div
      className={control.size === 'lg' ? `${styles['checkbox']} ${styles['checkboxLg']}` : styles['checkbox']}
      onClick={() => setChecked((value) => !value)}
    >
      <input
        type="checkbox"
        className={styles['checkboxInput']}
        checked={checked}
        onChange={() => {}}
        aria-required={control.required}
        aria-invalid={control.invalid}
        aria-labelledby={labelId ?? contentId}
        aria-describedby={labelId ? contentId : undefined}
      />
      <div id={contentId}>{children}</div>
    </div>
  );
}
