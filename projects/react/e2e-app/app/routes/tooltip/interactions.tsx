import { DfButton } from '@design-factory/react/button';
import { DfTooltip } from '@design-factory/react/tooltip';
import styles from './tooltip.module.css';

export default function TooltipInteractions() {
  return (
    <div className={`${styles['buttons']} ${styles['interactions']}`}>
      <DfButton variant="primary" appearance="outline">
        Before
      </DfButton>
      <DfTooltip content="Tooltip">
        <DfButton variant="primary" appearance="outline">
          Button
        </DfButton>
      </DfTooltip>
    </div>
  );
}
