import { DfIcon } from '@design-factory/react/icon';
import styles from './icon.module.css';

export default function IconSizes() {
  return (
    <div className={styles['example']}>
      <DfIcon className="fa-light fa-plane" style={{ fontSize: 'var(--df-icons-sizing-small)' }} />
      <DfIcon className="fa-light fa-plane" style={{ fontSize: 'var(--df-icons-sizing-default)' }} />
      <DfIcon className="fa-light fa-plane" style={{ fontSize: 'var(--df-icons-sizing-large)' }} />
    </div>
  );
}
