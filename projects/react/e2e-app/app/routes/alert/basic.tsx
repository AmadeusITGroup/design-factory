import { useState } from 'react';
import { DfAlert } from '@design-factory/react/alert';
import styles from './alert.module.css';

export default function AlertBasic() {
  const [closed, setClosed] = useState(false);

  return (
    <>
      {!closed && (
        <DfAlert className={styles['alert']} dismissible title="Alert basic" onClosed={() => setClosed(true)} />
      )}
    </>
  );
}
