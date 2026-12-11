import { useRef, useState } from 'react';
import { DfTagButton } from '@design-factory/react/tag';
import styles from '../tag/demo.module.css';

export default function TagButtonDisabled() {
  const [isDisabled, setIsDisabled] = useState(true);
  const [actionText, setActionText] = useState('');
  const actionCount = useRef(0);
  const basicButton = useRef<HTMLSpanElement>(null);

  function onPrimary(label: string) {
    actionCount.current++;
    setActionText(`The primary action of the ${label} tag button has been triggered (${actionCount.current})`);
  }

  return (
    <>
      <button id="before" type="button">
        Before
      </button>

      <section id="df-tag-button-disabled" className={`${styles['group']} my-4`}>
        <div id="df-tag-button-disabled-basic" className={styles['cell']}>
          <DfTagButton
            ref={basicButton}
            type="success"
            aria-label="Success"
            appearance="soft"
            disabled={isDisabled}
            onClick={() => onPrimary('basic')}
          >
            Success
          </DfTagButton>
        </div>
      </section>

      <button id="after" type="button">
        After
      </button>
      <button id="toggle-disabled" type="button" onClick={() => setIsDisabled((value) => !value)}>
        Toggle Disable
      </button>
      <button id="focus-tag-button" type="button" onClick={() => basicButton.current?.focus()}>
        Focus Tag Button
      </button>

      <output id="tag-action-output" className="d-block mt-4">
        {actionText}
      </output>
    </>
  );
}
