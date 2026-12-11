import { DfFormField, DfLabel } from '@design-factory/react/form-field';
import { DfSeparator } from '@design-factory/react/separator';
import { CustomCheckbox } from './custom-checkbox';
import { DfInput } from '@design-factory/react/input';
import styles from './form-field.module.css';

export default function LabelAssociations() {
  return (
    <div className={styles['gridLayout']}>
      <h3>Label Associations without a form field</h3>
      <div>
        <DfLabel required htmlFor="custom-input" size="lg">
          Custom input
        </DfLabel>
        <input type="text" aria-required="true" id="custom-input" />
      </div>
      <div>
        <DfLabel htmlFor="df-input-standalone" required size="lg">
          DF input
        </DfLabel>
        <DfInput id="df-input-standalone" required size="lg" />
      </div>
      <div>
        <DfLabel htmlFor="df-input-form-control" required size="lg">
          DF input FormControl
        </DfLabel>
        <DfInput id="df-input-form-control" required size="lg" />
      </div>
      <div>
        <DfLabel htmlFor="df-input-signal-form" required size="lg">
          DF input SignalForm
        </DfLabel>
        <DfInput id="df-input-signal-form" required size="lg" />
      </div>
      <div>
        <DfLabel id="custom-checkbox-label" required size="lg">
          Custom checkbox
        </DfLabel>
        <CustomCheckbox aria-labelledby="custom-checkbox-label" required size="lg">
          Do you accept the terms?
        </CustomCheckbox>
      </div>
      <div>
        <DfLabel id="custom-checkbox-form-control-label" required size="lg">
          Custom checkbox FormControl
        </DfLabel>
        <CustomCheckbox aria-labelledby="custom-checkbox-form-control-label" required size="lg">
          Do you accept the terms?
        </CustomCheckbox>
      </div>
      <div>
        <DfLabel id="custom-checkbox-signal-form-label" required size="lg">
          Custom checkbox SignalForm
        </DfLabel>
        <CustomCheckbox aria-labelledby="custom-checkbox-signal-form-label" required size="lg">
          Do you accept the terms?
        </CustomCheckbox>
      </div>
      <DfSeparator />
      <h3>Label Associations with a form field</h3>
      <DfFormField size="lg" required>
        <DfLabel>DF input</DfLabel>
        <DfInput />
      </DfFormField>
      <DfFormField size="lg" required>
        <DfLabel>DF input Form Control</DfLabel>
        <DfInput />
      </DfFormField>
      <DfFormField size="lg" required>
        <DfLabel>DF input SignalForm</DfLabel>
        <DfInput />
      </DfFormField>
      <DfFormField size="lg" required>
        <DfLabel>Custom checkbox</DfLabel>
        <CustomCheckbox>Do you accept the terms?</CustomCheckbox>
      </DfFormField>
      <DfFormField size="lg" required>
        <DfLabel>Custom checkbox FormControl</DfLabel>
        <CustomCheckbox>Do you accept the terms?</CustomCheckbox>
      </DfFormField>
      <DfFormField size="lg" required>
        <DfLabel>Custom checkbox SignalForm</DfLabel>
        <CustomCheckbox>Do you accept the terms?</CustomCheckbox>
      </DfFormField>
    </div>
  );
}
