import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { DfRadioButton, DfRadioButtonGroup } from '@design-factory/react/buttongroup';
import styles from './demo.module.css';

const sizes = ['sm', 'md', 'lg'] as const;

export default function ButtonGroupRadio() {
  const [params] = useSearchParams();
  const flag = (key: string) => params.has(key) && params.get(key) !== 'false';
  const initialValue = params.get('initialValue');
  const appearance = params.get('appearance') === 'solid' ? 'solid' : 'outline';
  const orientation = params.get('orientation') === 'vertical' ? 'vertical' : 'horizontal';
  const disabled = flag('disabled');
  const required = flag('required');
  const invalid = flag('invalid');
  const mirror = flag('mirror');
  const spaced = flag('spaced');
  const [value, setValue] = useState(initialValue ?? '');
  const [touched, setTouched] = useState<Partial<Record<(typeof sizes)[number], boolean>>>({});
  const [previousInitialValue, setPreviousInitialValue] = useState(initialValue);
  if (initialValue !== previousInitialValue) {
    setPreviousInitialValue(initialValue);
    setValue(initialValue ?? '');
    setTouched({});
  }

  return (
    <>
      <div className={`demo-grid ${styles['grid']}${mirror ? ` ${styles['mirror']}` : ''}`}>
        {sizes.map((size) => (
          <div className={`demo-row ${styles['row']}`} key={size}>
            <form className={`demo-cell ${styles['cell']}`} noValidate>
              <DfRadioButtonGroup
                aria-label="Basic radio group example"
                size={size}
                appearance={appearance}
                orientation={orientation}
                mirror={mirror}
                spaced={spaced}
                value={value}
                onValueChange={setValue}
                disabled={disabled}
                required={required && !disabled}
                invalid={Boolean(touched[size] && !disabled && (invalid || (required && !value)))}
                onBlur={() => setTouched((current) => ({ ...current, [size]: true }))}
              >
                <DfRadioButton value="one">one</DfRadioButton>
                <DfRadioButton value="two">two</DfRadioButton>
                <DfRadioButton value="three" disabled>
                  three
                </DfRadioButton>
                <DfRadioButton value="four">four</DfRadioButton>
              </DfRadioButtonGroup>
            </form>
          </div>
        ))}
      </div>
      <button
        onClick={() => {
          setValue('');
          setTouched({});
        }}
      >
        Reset
      </button>
    </>
  );
}
