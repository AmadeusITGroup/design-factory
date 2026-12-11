import { useSearchParams } from 'react-router';
import { DfBadge, type DfBadgeType } from '@design-factory/react/badge';
import { DfIcon } from '@design-factory/react/icon';
import styles from './demo.module.css';

const types: DfBadgeType[] = [
  'success',
  'info',
  'warning',
  'danger',
  'neutral',
  'tip',
  'chromatic1',
  'chromatic2',
  'white'
];
const dotTypes = types.filter((type) => type !== 'white');

export default function BadgeBasic() {
  const [params] = useSearchParams();
  return (
    <div className={styles['container']} data-surface={params.get('surface') ?? 'visual'}>
      <section id="df-badge-solid" className={styles['group']}>
        {types.map((type) => (
          <div key={type} id={`df-badge-solid-${type}`} className={styles['cell']}>
            <DfBadge type={type} appearance="solid">
              {type}
            </DfBadge>
          </div>
        ))}
      </section>

      <section id="df-badge-dot" className={styles['group']}>
        {dotTypes.map((type) => (
          <div key={type} id={`df-badge-dot-${type}`} className={styles['cell']}>
            <DfBadge type={type} appearance="dot">
              {type}
            </DfBadge>
          </div>
        ))}
      </section>
      <section id="df-badge-icon" className={styles['group']}>
        <div className={styles['cell']}>
          <DfBadge type="info" appearance="solid">
            <DfIcon className="fa-light fa-info-circle" aria-hidden="true" /> Info
          </DfBadge>
        </div>
      </section>
    </div>
  );
}
