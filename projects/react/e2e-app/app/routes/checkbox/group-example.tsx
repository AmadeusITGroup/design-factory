import { useState } from 'react';
import { DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent } from '@design-factory/react/checkbox';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/react/form-field';

export function CheckboxGroupExample({
  containerId,
  optionPrefix,
  feedbackPrefix
}: {
  containerId: string;
  optionPrefix: string;
  feedbackPrefix: string;
}) {
  const [options, setOptions] = useState([true, false, true]);
  const [touched, setTouched] = useState(false);
  const invalid = touched && !options.some(Boolean);

  return (
    <div id={containerId} style={{ maxWidth: '900px', padding: '8px' }}>
      <div id="group-simple" className="mb-5">
        <form>
          <DfFormField>
            <DfLabel>Select your option(s)</DfLabel>
            <DfCheckboxGroup>
              <DfCheckbox defaultChecked>Option 1</DfCheckbox>
              <DfCheckbox defaultChecked>Option 2</DfCheckbox>
              <DfCheckbox defaultChecked>Option 3</DfCheckbox>
            </DfCheckboxGroup>
          </DfFormField>
        </form>
      </div>
      <div id="group-validation">
        <form noValidate>
          <DfFormField>
            <DfLabel>Select your option(s)</DfLabel>
            <DfCheckboxGroup invalid={invalid} onBlur={() => setTouched(true)}>
              <DfCheckboxGroupParent>Options summary</DfCheckboxGroupParent>
              {options.map((checked, index) => (
                <DfCheckbox
                  key={index}
                  id={`${optionPrefix}-option-${index}`}
                  checked={checked}
                  onCheckedChange={(value) =>
                    setOptions((current) => current.map((option, i) => (i === index ? value : option)))
                  }
                >
                  Option {index + 1}
                </DfCheckbox>
              ))}
            </DfCheckboxGroup>
            {invalid && <DfError id={`${feedbackPrefix}-validation-error`}>Error message goes here</DfError>}
            <DfHint id={`${feedbackPrefix}-validation-hint`}>Select at least 1 option. This is a help message.</DfHint>
          </DfFormField>
        </form>
      </div>
    </div>
  );
}
