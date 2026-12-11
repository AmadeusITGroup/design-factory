import { DfButton } from '@design-factory/react/button';
import styles from './button.module.css';

export default function ButtonBasic() {
  return (
    <div className="demo-grid">
      <div className={styles['demo-row']}>
        <div id="primary-solid" className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="solid">
            Solid
          </DfButton>
        </div>
        <div id="primary-outline" className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="outline">
            Outline
          </DfButton>
        </div>
        <div id="primary-text" className={styles['demo-cell']}>
          <DfButton variant="primary" appearance="text">
            Text
          </DfButton>
        </div>
      </div>

      <div className={styles['demo-row']}>
        <div id="danger-solid" className={styles['demo-cell']}>
          <DfButton variant="danger" appearance="solid">
            Solid
          </DfButton>
        </div>
        <div id="danger-outline" className={styles['demo-cell']}>
          <DfButton variant="danger" appearance="outline">
            Outline
          </DfButton>
        </div>
        <div id="danger-text" className={styles['demo-cell']}>
          <DfButton variant="danger" appearance="text">
            Text
          </DfButton>
        </div>
      </div>
    </div>
  );
}
