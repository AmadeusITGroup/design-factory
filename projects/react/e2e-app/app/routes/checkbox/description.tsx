import { DfCheckbox } from '@design-factory/react/checkbox';
import { DfFormField, DfHint, DfLabel } from '@design-factory/react/form-field';

export default function CheckboxDescription() {
  return (
    <div id="checkbox-description" style={{ maxWidth: '900px', padding: '8px' }}>
      <div id="description-without-df-label" className="mb-4">
        <DfFormField>
          <DfCheckbox>Receive product updates</DfCheckbox>
          <DfHint>We will only send product news and release notes.</DfHint>
        </DfFormField>
      </div>
      <div id="description-with-df-label">
        <DfFormField>
          <DfLabel>Product updates</DfLabel>
          <DfCheckbox>Receive product updates</DfCheckbox>
          <DfHint>We will only send product news and release notes.</DfHint>
        </DfFormField>
      </div>
    </div>
  );
}
