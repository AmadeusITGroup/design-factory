import { DfAlert, type DfAlertType } from '@design-factory/react/alert';
import { DfSeparator } from '@design-factory/react/separator';
import styles from './alert.module.css';

const types: DfAlertType[] = ['success', 'danger', 'info', 'warning', 'tip'];

export default function AlertTypes() {
  return (
    <>
      {types.map((type) => (
        <div id={type} key={type}>
          <DfAlert className={styles['alert']} type={type} dismissible title={`${type} alert`} />
          <DfAlert
            className={styles['alert']}
            type={type}
            title={
              <>
                <div>{type} alert</div>
                <DfSeparator />
                <div>{type} alert</div>
              </>
            }
          />
        </div>
      ))}
    </>
  );
}
