import { DfBadge, type DfBadgeSize } from '@design-factory/react/badge';
import styles from './demo.module.css';

const sizes: DfBadgeSize[] = ['sm', 'md', 'lg'];

export default function BadgeSizing() {
  return (
    <div className={styles['container']}>
      {sizes.map((size) => (
        <section key={size} id={`df-badge-sizing-${size}`} className={styles['group']}>
          <div id={`df-badge-sizing-${size}-solid`} className={styles['cell']}>
            <DfBadge type="info" size={size} appearance="solid">
              Info
            </DfBadge>
          </div>
          <div id={`df-badge-sizing-${size}-dot`} className={styles['cell']}>
            <DfBadge type="info" size={size} appearance="dot">
              Info
            </DfBadge>
          </div>
        </section>
      ))}
    </div>
  );
}
