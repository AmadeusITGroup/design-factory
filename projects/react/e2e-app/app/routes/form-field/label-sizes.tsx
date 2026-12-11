import { DfLabel } from '@design-factory/react/form-field';
import styles from './form-field.module.css';

export default function LabelSizes() {
  return (
    <div className={styles['sizesLayout']} id="label-sizes">
      <DfLabel size="sm" required infoTooltip="bla" infoAriaLabel="bla">
        Small label
      </DfLabel>
      <DfLabel required infoTooltip="bla" infoAriaLabel="bla">
        Medium label
      </DfLabel>
      <DfLabel size="lg" required infoTooltip="bla" infoAriaLabel="bla">
        Large label
      </DfLabel>
    </div>
  );
}
