import { DfCheckbox } from '@design-factory/react/checkbox';

export default function CheckboxDisabled() {
  return (
    <>
      <a id="before" href="#">
        Before
      </a>
      <div id="disabled" className="df-nested-checkboxes" style={{ width: 'fit-content', padding: '8px' }}>
        <div id="disabled-unchecked">
          <DfCheckbox disabled>Disabled checkbox</DfCheckbox>
        </div>
        <div id="disabled-checked">
          <DfCheckbox disabled defaultChecked>
            Disabled checkbox
          </DfCheckbox>
        </div>
        <div id="disabled-indeterminate-unchecked">
          <DfCheckbox disabled indeterminate>
            Disabled partial checkbox
          </DfCheckbox>
        </div>
      </div>
      <a id="after" href="#">
        After
      </a>
    </>
  );
}
