import { DfLabel } from '@design-factory/react/form-field';
import { DfInput } from '@design-factory/react/input';
import styles from './form-field.module.css';

export default function LabelInference() {
  return (
    <div className={styles['layout']}>
      <div className={`field ${styles['field']}`}>
        <DfLabel htmlFor="small-required-input" id="small-required-label" size="sm" required>
          Small inferred required
        </DfLabel>
        <DfInput id="small-required-input" size="sm" required />
      </div>
      <div className={`field ${styles['field']}`}>
        <DfLabel htmlFor="medium-optional-input">Medium inferred optional</DfLabel>
        <DfInput id="medium-optional-input" />
      </div>
      <div className={`field ${styles['field']}`}>
        <DfLabel htmlFor="large-optional-input" size="lg">
          Large inferred optional
        </DfLabel>
        <DfInput id="large-optional-input" size="lg" />
      </div>
      <div className={`field ${styles['field']}`}>
        <DfLabel htmlFor="hidden-required-input" id="hidden-required-label" required={false}>
          Required without indicator
        </DfLabel>
        <DfInput id="hidden-required-input" required />
      </div>
    </div>
  );
}
