import { DfOverflowTooltip } from '@design-factory/react/tooltip/overflow';
import styles from './tooltip.module.css';

export default function TooltipOverflow() {
  return (
    <div className={styles['overflow']}>
      <button>Before</button>
      <DfOverflowTooltip render={<p />}>
        Very very long text that would need a tooltip for displaying the full text when the text container is too small
      </DfOverflowTooltip>
      <DfOverflowTooltip render={<p />}>Smaller text</DfOverflowTooltip>
    </div>
  );
}
