import { useRef, useState } from 'react';
import { DfLabel } from '@design-factory/react/form-field';
import { DfToggle } from '@design-factory/react/toggle';

export default function ToggleSignalForms() {
  const [connected, setConnected] = useState(false);
  const [touched, setTouched] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <a id="before" href="#">
        Before
      </a>

      <div
        id="signal-forms"
        style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: 'fit-content', padding: '5px' }}
      >
        <DfLabel id="signal-forms-label">Connection</DfLabel>
        <DfToggle
          ref={inputRef}
          id="signal-forms-toggle"
          aria-labelledby="signal-forms-label"
          checked={connected}
          disabled={disabled}
          onBlur={() => setTouched(true)}
          onCheckedChange={setConnected}
        >
          {connected ? 'On' : 'Off'}
        </DfToggle>

        <output id="field-value">{connected ? 'on' : 'off'}</output>
        <output id="field-touched">{touched ? 'touched' : 'untouched'}</output>
      </div>

      <button id="toggle-disabled" type="button" onClick={() => setDisabled((value) => !value)}>
        Toggle disabled
      </button>

      <button id="focus-field" type="button" onClick={() => inputRef.current?.focus()}>
        Focus field
      </button>

      <a id="after" href="#">
        After
      </a>
    </>
  );
}
