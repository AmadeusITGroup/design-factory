import { DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent } from '@design-factory/react/checkbox';
import { DfFormField, DfHint, DfLabel } from '@design-factory/react/form-field';

export default function CheckboxGroupDisabled() {
  return (
    <div id="group-disabled" style={{ maxWidth: '900px', padding: '8px' }}>
      <div id="group-disabled-simple" className="mb-5">
        <DfFormField>
          <DfLabel>Select your option(s)</DfLabel>
          <DfCheckboxGroup disabled>
            <DfCheckbox defaultChecked>Option 1</DfCheckbox>
            <DfCheckbox defaultChecked>Option 2</DfCheckbox>
            <DfCheckbox defaultChecked>Option 3</DfCheckbox>
          </DfCheckboxGroup>
        </DfFormField>
      </div>
      <div id="group-disabled-parent">
        <DfFormField>
          <DfLabel>Select your option(s)</DfLabel>
          <DfCheckboxGroup disabled>
            <DfCheckboxGroupParent>Options summary</DfCheckboxGroupParent>
            <DfCheckbox defaultChecked>Option 1</DfCheckbox>
            <DfCheckbox>Option 2</DfCheckbox>
            <DfCheckbox defaultChecked>Option 3</DfCheckbox>
          </DfCheckboxGroup>
          <DfHint>Select at least 1 option. This is a help message.</DfHint>
        </DfFormField>
      </div>
    </div>
  );
}
