import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { DfIcon } from '@design-factory/react/icon';
import { DfTagButton, type DfTagType } from '@design-factory/react/tag';
import styles from '../tag/demo.module.css';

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

export default function TagButtonBasic() {
  const [params] = useSearchParams();
  const [actionText, setActionText] = useState('');
  const [ancestorClicks, setAncestorClicks] = useState(0);
  const actionCount = useRef(0);

  function onPrimary(label: string) {
    actionCount.current++;
    setActionText(`The primary action of the ${label} tag button has been triggered (${actionCount.current})`);
  }

  return (
    <div className={styles['container']} data-surface={params.get('surface') ?? 'visual'}>
      <section id="df-tag-button-soft" className={styles['group']}>
        {types.map((type) => (
          <div key={type} id={`df-tag-button-soft-${type}`} className={styles['cell']}>
            <DfTagButton
              type={type}
              appearance="soft"
              aria-label={`${type} tag button`}
              onClick={() => onPrimary(`${type} soft`)}
            >
              {type}
            </DfTagButton>
          </div>
        ))}
      </section>

      <section id="df-tag-button-outline" className={styles['group']}>
        {types.map((type) => (
          <div key={type} id={`df-tag-button-outline-${type}`} className={styles['cell']}>
            <DfTagButton
              type={type}
              appearance="outline"
              aria-label={`${type} tag button`}
              onClick={() => onPrimary(`${type} outline`)}
            >
              {type}
            </DfTagButton>
          </div>
        ))}
      </section>

      <section id="df-tag-button-icon" className={styles['group']}>
        <div id="df-tag-button-icon-soft" className={styles['cell']}>
          <DfTagButton
            type="success"
            appearance="soft"
            aria-label="Success"
            onClick={() => onPrimary('Success with icon in soft')}
          >
            <DfIcon className="fa-light fa-check-circle" aria-hidden="true" /> Success
          </DfTagButton>
        </div>
      </section>

      <section id="df-tag-button-propagation" className={styles['group']}>
        <div
          id="df-tag-button-propagation-ancestor"
          className={styles['cell']}
          onClick={() => setAncestorClicks((value) => value + 1)}
        >
          <DfTagButton
            id="df-tag-button-propagation-target"
            type="info"
            appearance="soft"
            aria-label="Info"
            onClick={() => onPrimary('propagation')}
          >
            Info
          </DfTagButton>
        </div>
      </section>

      <output id="tag-action-output" className="d-block mt-4">
        {actionText}
      </output>
      <output id="tag-ancestor-output" className="d-block mt-2">
        Ancestor clicks: {ancestorClicks}
      </output>
    </div>
  );
}
