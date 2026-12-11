import { DfIconButton } from '@design-factory/react/button';
import styles from './button.module.css';

export default function ButtonIconApi() {
  return (
    <div className="demo-grid">
      <div className={styles['demo-row']}>
        <div className={styles['demo-cell']}>
          <DfIconButton aria-label="Host class icon" className="icon-df-bluetooth" />
        </div>
        <div className={styles['demo-cell']}>
          <DfIconButton aria-label="DF icon class" className="icon-df-bluetooth" />
        </div>
      </div>
    </div>
  );
}
