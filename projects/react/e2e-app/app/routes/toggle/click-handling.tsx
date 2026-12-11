import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { DfLabel } from '@design-factory/react/form-field';
import { DfToggle } from '@design-factory/react/toggle';

export default function ToggleClickHandling() {
  const [searchParams] = useSearchParams();
  const [checked, setChecked] = useState(false);
  const disabled = searchParams.get('disabled') === '1';

  return (
    <div
      id="click-handling"
      style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: 'fit-content', padding: '5px' }}
    >
      <DfLabel id="click-handling-label">Connection</DfLabel>
      <DfToggle
        id="click-handling-input"
        aria-labelledby="click-handling-label"
        checked={checked}
        disabled={disabled}
        onCheckedChange={setChecked}
      >
        {checked ? 'On' : 'Off'}
      </DfToggle>
    </div>
  );
}
