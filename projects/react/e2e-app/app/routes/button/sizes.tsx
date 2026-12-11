import { DfButton } from '@design-factory/react/button';
import styles from './button.module.css';

export default function ButtonSizes() {
  return (
    <div className="demo-grid">
      <div id="sizes" className={styles['demo-row']}>
        <div id="size-sm" className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="solid" size="sm">
            Small
          </DfButton>
        </div>
        <div id="size-md" className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="solid" size="md">
            Default
          </DfButton>
        </div>
        <div id="size-lg" className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="solid" size="lg">
            Large
          </DfButton>
        </div>
      </div>
    </div>
  );
}
