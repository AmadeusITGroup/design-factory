import { useRef, useState } from 'react';
import { DfTag } from '@design-factory/react/tag';
import styles from './demo.module.css';

export default function TagDisabled() {
  const [isDisabled, setIsDisabled] = useState(true);
  const [actionText, setActionText] = useState('');
  const actionCount = useRef(0);
  const softTag = useRef<HTMLSpanElement>(null);

  function onClose(label: string) {
    actionCount.current++;
    setActionText(`The close action of the ${label} tag has been triggered (${actionCount.current})`);
  }

  return (
    <>
      <button id="before" type="button">
        Before
      </button>

      <section id="df-tag-disabled" className={`${styles['group']} my-4`}>
        <div id="df-tag-disabled-soft" className={styles['cell']}>
          <DfTag
            ref={softTag}
            type="success"
            appearance="soft"
            aria-label="Close Success"
            disabled={isDisabled}
            onCloseRequested={() => onClose('soft')}
          >
            Success
          </DfTag>
        </div>
        <div id="df-tag-disabled-outline" className={styles['cell']}>
          <DfTag
            type="success"
            appearance="outline"
            aria-label="Close Success"
            disabled={isDisabled}
            onCloseRequested={() => onClose('outline')}
          >
            Success
          </DfTag>
        </div>
      </section>

      <button id="after" type="button">
        After
      </button>
      <button id="toggle-disabled" type="button" onClick={() => setIsDisabled((value) => !value)}>
        Toggle Disable
      </button>
      <button id="focus-tag" type="button" onClick={() => softTag.current?.focus()}>
        Focus Tag
      </button>

      <output id="tag-action-output" className="d-block mt-4">
        {actionText}
      </output>
    </>
  );
}
