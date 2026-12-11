import { DfCheckbox } from '@design-factory/react/checkbox';
import { DfFormField } from '@design-factory/react/form-field';

export default function CheckboxBasic() {
  return (
    <div id="basic" className="df-nested-checkboxes" style={{ maxWidth: '900px', padding: '8px' }}>
      <div id="selected">
        <DfFormField>
          <DfCheckbox defaultChecked>Default checkbox</DfCheckbox>
        </DfFormField>
      </div>
      <div id="unselected">
        <DfFormField>
          <DfCheckbox>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </DfCheckbox>
        </DfFormField>
      </div>
      <div id="indeterminate">
        <DfFormField>
          <DfCheckbox indeterminate>Default partial checkbox</DfCheckbox>
        </DfFormField>
      </div>
    </div>
  );
}
