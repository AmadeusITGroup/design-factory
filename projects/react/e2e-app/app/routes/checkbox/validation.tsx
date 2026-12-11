import { useState } from 'react';
import { DfCheckbox } from '@design-factory/react/checkbox';
import { DfError, DfFormField } from '@design-factory/react/form-field';

export default function CheckboxValidation() {
  const [accepted, setAccepted] = useState(false);

  return (
    <div id="validation" style={{ width: 'fit-content', padding: '5px' }}>
      <DfFormField invalid={!accepted}>
        <DfCheckbox required checked={accepted} onCheckedChange={setAccepted}>
          Checkbox with error helptext
        </DfCheckbox>
        {!accepted && <DfError>Error message goes here</DfError>}
      </DfFormField>
    </div>
  );
}
