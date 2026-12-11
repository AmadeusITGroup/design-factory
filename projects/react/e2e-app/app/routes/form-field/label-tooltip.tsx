import { DfLabel } from '@design-factory/react/form-field';
import { DfInput } from '@design-factory/react/input';
import styles from './form-field.module.css';

export default function LabelTooltip() {
  return (
    <div className={styles['tooltipLayout']}>
      <DfLabel
        htmlFor="tooltip-input"
        infoTooltip="Use the value shown on your travel document"
        infoAriaLabel="More information about travel document value"
      >
        Travel document value
      </DfLabel>
      <DfInput id="tooltip-input" />
    </div>
  );
}
