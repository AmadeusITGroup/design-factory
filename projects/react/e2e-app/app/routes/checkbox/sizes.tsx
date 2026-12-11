import { Fragment } from 'react';
import { DfCheckbox, DfCheckboxGroup } from '@design-factory/react/checkbox';
import { DfFormField, DfLabel } from '@design-factory/react/form-field';

export default function CheckboxSizes() {
  return (
    <div id="sizes" style={{ maxWidth: '900px', padding: '8px' }}>
      {(['sm', 'lg'] as const).map((size) => (
        <Fragment key={size}>
          <h3>{size === 'sm' ? 'Small' : 'Large'}</h3>
          <div id={`size-${size}`}>
            <DfFormField size={size}>
              <DfLabel>Legend</DfLabel>
              <DfCheckboxGroup>
                <DfCheckbox defaultChecked>Default checkbox</DfCheckbox>
                <DfCheckbox>Default checkbox</DfCheckbox>
                <DfCheckbox indeterminate>Default partial checkbox</DfCheckbox>
              </DfCheckboxGroup>
            </DfFormField>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
