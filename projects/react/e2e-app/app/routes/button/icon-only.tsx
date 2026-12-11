import { DfIconButton } from '@design-factory/react/button';
import styles from './button.module.css';

export default function ButtonIconOnly() {
  return (
    <div className="demo-grid">
      <div className={styles['demo-row']}>
        <div id="primary" className={styles['demo-cell']}>
          <DfIconButton aria-label="Primary" variant="primary" appearance="solid" className="icon-df-bluetooth" />
        </div>
        <div id="neutral" className={styles['demo-cell']}>
          <DfIconButton aria-label="Neutral" variant="neutral" appearance="solid" className="icon-df-bluetooth" />
        </div>
        <div id="danger" className={styles['demo-cell']}>
          <DfIconButton aria-label="Danger" variant="danger" appearance="solid" className="fa-light fa-trash-alt" />
        </div>
      </div>

      <div id="sizes" className={styles['demo-row']}>
        <div id="size-sm" className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Small"
            variant="primary"
            appearance="outline"
            size="sm"
            className="icon-df-bluetooth"
          />
        </div>
        <div id="size-md" className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Default"
            variant="primary"
            appearance="outline"
            size="md"
            className="icon-df-bluetooth"
          />
        </div>
        <div id="size-lg" className={styles['demo-cell']}>
          <DfIconButton
            aria-label="Large"
            variant="primary"
            appearance="outline"
            size="lg"
            className="icon-df-bluetooth"
          />
        </div>
      </div>
    </div>
  );
}
