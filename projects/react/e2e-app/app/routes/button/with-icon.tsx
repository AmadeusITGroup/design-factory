import { DfIcon } from '@design-factory/react/icon';
import { DfButton } from '@design-factory/react/button';
import styles from './button.module.css';

export default function ButtonWithIcon() {
  return (
    <div className="demo-grid">
      <div className={styles['demo-row']}>
        <div id="primary" className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="solid">
            <DfIcon className="icon-df-bluetooth" />
            Primary action
          </DfButton>
        </div>
        <div id="secondary" className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="outline">
            <DfIcon className="icon-df-bluetooth" />
            Secondary action
          </DfButton>
        </div>
        <div id="tertiary" className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="text">
            <DfIcon className="icon-df-bluetooth" />
            Tertiary action
          </DfButton>
        </div>
      </div>

      <div id="sizes" className={styles['demo-row']}>
        <div id="size-sm" className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="solid" size="sm">
            <DfIcon className="icon-df-bluetooth" />
            Small
          </DfButton>
        </div>
        <div id="size-md" className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="solid" size="md">
            <DfIcon className="icon-df-bluetooth" />
            Default
          </DfButton>
        </div>
        <div id="size-lg" className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="solid" size="lg">
            <DfIcon className="icon-df-bluetooth" />
            Large
          </DfButton>
        </div>
      </div>
    </div>
  );
}
