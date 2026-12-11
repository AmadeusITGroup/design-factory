import { DfLabel } from '@design-factory/react/form-field';
import { CustomCheckbox } from './custom-checkbox';
import { DfInput } from '@design-factory/react/input';
import styles from './form-field.module.css';

export default function LabelClick() {
  return (
    <div className={styles['layout']}>
      <div className={styles['field']}>
        <DfLabel htmlFor="click-input">Text input label</DfLabel>
        <DfInput id="click-input" />
      </div>
      <div className={styles['field']}>
        <DfLabel htmlFor="click-checkbox">Native checkbox label</DfLabel>
        <input id="click-checkbox" type="checkbox" />
      </div>
      <div className={styles['field']}>
        <DfLabel id="custom-checkbox-label">Custom checkbox label</DfLabel>
        <CustomCheckbox aria-labelledby="custom-checkbox-label">Custom checkbox content</CustomCheckbox>
      </div>
    </div>
  );
}
