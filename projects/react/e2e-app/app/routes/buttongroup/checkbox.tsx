import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { DfCheckboxButton, DfCheckboxButtonGroup } from '@design-factory/react/buttongroup';
import styles from './demo.module.css';

const sizes = ['sm', 'md', 'lg'] as const;
const labels = ['one', 'two', 'three', 'four'];

export default function ButtonGroupCheckbox() {
  const [params] = useSearchParams();
  const flag = (key: string) => params.has(key) && params.get(key) !== 'false';
  const initialChecked = flag('initialValue');
  const appearance = params.get('appearance') === 'solid' ? 'solid' : 'outline';
  const orientation = params.get('orientation') === 'vertical' ? 'vertical' : 'horizontal';
  const disabled = flag('disabled');
  const itemDisabled = flag('itemDisabled');
  const mirror = flag('mirror');
  const spaced = flag('spaced');
  const initialSelection = () => sizes.map(() => labels.map((_, index) => index === 0 && initialChecked));
  const [checked, setChecked] = useState(initialSelection);
  const [previousInitialChecked, setPreviousInitialChecked] = useState(initialChecked);
  if (initialChecked !== previousInitialChecked) {
    setPreviousInitialChecked(initialChecked);
    setChecked(initialSelection());
  }

  return (
    <>
      <div className={`demo-grid ${styles['grid']}${mirror ? ` ${styles['mirror']}` : ''}`}>
        {sizes.map((size, rowIndex) => (
          <div className={`demo-row ${styles['row']}`} key={size}>
            <div className={`demo-cell ${styles['cell']}`}>
              <DfCheckboxButtonGroup
                aria-label="Basic checkbox button group example"
                size={size}
                appearance={appearance}
                orientation={orientation}
                mirror={mirror}
                spaced={spaced}
              >
                {labels.map((label, itemIndex) => (
                  <DfCheckboxButton
                    key={label}
                    checked={checked[rowIndex][itemIndex]}
                    disabled={disabled || (itemDisabled && itemIndex === 2)}
                    onCheckedChange={(next) =>
                      setChecked((rows) =>
                        rows.map((row, r) =>
                          r === rowIndex ? row.map((value, i) => (i === itemIndex ? next : value)) : row
                        )
                      )
                    }
                  >
                    {label}
                  </DfCheckboxButton>
                ))}
              </DfCheckboxButtonGroup>
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => setChecked(initialSelection())}>Reset</button>
    </>
  );
}
