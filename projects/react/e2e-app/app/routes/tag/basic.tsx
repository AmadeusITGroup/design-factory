import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { DfIcon } from '@design-factory/react/icon';
import { DfTag, type DfTagType } from '@design-factory/react/tag';
import styles from './demo.module.css';

const types: DfTagType[] = [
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

export default function TagBasic() {
  const [params] = useSearchParams();
  const [actionText, setActionText] = useState('');

  function onClose(label: string) {
    setActionText(`The close action of the ${label} tag has been triggered`);
  }

  return (
    <div className={styles['container']} data-surface={params.get('surface') ?? 'visual'}>
      <section id="df-tag-soft" className={styles['group']}>
        {types.map((type) => (
          <div key={type} id={`df-tag-soft-${type}`} className={styles['cell']}>
            <DfTag
              type={type}
              appearance="soft"
              aria-label={`Close ${type}`}
              onCloseRequested={() => onClose(`${type} soft`)}
            >
              {type}
            </DfTag>
          </div>
        ))}
      </section>

      <section id="df-tag-outline" className={styles['group']}>
        {types.map((type) => (
          <div key={type} id={`df-tag-outline-${type}`} className={styles['cell']}>
            <DfTag
              type={type}
              appearance="outline"
              aria-label={`Close ${type}`}
              onCloseRequested={() => onClose(`${type} outline`)}
            >
              {type}
            </DfTag>
          </div>
        ))}
      </section>

      <section id="df-tag-icon" className={styles['group']}>
        <div id="df-tag-icon-soft" className={styles['cell']}>
          <DfTag
            type="warning"
            appearance="soft"
            aria-label="Close Warning"
            onCloseRequested={() => onClose('Warning soft')}
          >
            <DfIcon className="fa-light fa-exclamation-triangle" aria-hidden="true" /> Warning
          </DfTag>
        </div>
      </section>

      <output id="tag-action-output" className="d-block mt-4">
        {actionText}
      </output>
    </div>
  );
}
