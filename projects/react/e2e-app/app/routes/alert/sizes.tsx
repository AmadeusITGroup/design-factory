import { DfAlert } from '@design-factory/react/alert';
import styles from './alert.module.css';

export default function AlertSizes() {
  return (
    <>
      <DfAlert className={styles['alert']} size="sm" dismissible title="Alert" />
      <DfAlert className={styles['alert']} dismissible title="Alert" />
      <DfAlert className={styles['alert']} size="lg" dismissible title="Alert" />
    </>
  );
}
