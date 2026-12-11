import { DfCheckbox } from '@design-factory/react/checkbox';

export default function CheckboxMandatory() {
  return (
    <div id="mandatory" style={{ width: 'fit-content', padding: '8px' }}>
      <DfCheckbox required>Mandatory checkbox</DfCheckbox>
    </div>
  );
}
