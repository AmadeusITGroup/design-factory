import { useState } from 'react';
import { DfCardBody, DfCardCaption, DfCardHeader, DfCardRadio, DfCardRadioGroup } from '@design-factory/react/card';
import { DfError, DfFormField, DfLabel } from '@design-factory/react/form-field';
import styles from './card.module.css';

export default function CardRadio() {
  const [plan, setPlan] = useState('starter');
  const [requiredPlan, setRequiredPlan] = useState<string>();
  const [touches, setTouches] = useState(0);
  return (
    <>
      <div id="card-radio" className={styles['stage']}>
        <fieldset>
          <legend>Choose a plan</legend>
          <DfCardRadioGroup
            className={styles['choices']}
            aria-label="Plans"
            hideRadioButton
            value={plan}
            onValueChange={setPlan}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setTouches((count) => count + 1);
            }}
          >
            <DfCardRadio data-testid="radio-selected" value="starter" hideRadioButton={false}>
              <DfCardHeader>Starter</DfCardHeader>
              <DfCardBody>
                <DfCardCaption>For small projects. Free</DfCardCaption>
              </DfCardBody>
            </DfCardRadio>
            <DfCardRadio data-testid="radio-hidden" value="team">
              <DfCardHeader>Team</DfCardHeader>
              <DfCardBody>
                <DfCardCaption>For growing teams.</DfCardCaption>
              </DfCardBody>
            </DfCardRadio>
            <DfCardRadio data-testid="radio-disabled" value="enterprise" disabled hideRadioButton={false}>
              <DfCardHeader>Enterprise</DfCardHeader>
              <DfCardBody>
                <DfCardCaption>Currently unavailable.</DfCardCaption>
              </DfCardBody>
            </DfCardRadio>
          </DfCardRadioGroup>
        </fieldset>
      </div>
      <output id="selected-plan">Selected plan: {plan}</output>
      <DfFormField required invalid={!requiredPlan}>
        <DfLabel>Required choice</DfLabel>
        <DfCardRadioGroup data-testid="radio-invalid" value={requiredPlan} onValueChange={setRequiredPlan}>
          <DfCardRadio value="first">
            <DfCardHeader>Required plan</DfCardHeader>
          </DfCardRadio>
        </DfCardRadioGroup>
        {!requiredPlan && <DfError id="required-plan-error">Choose a plan.</DfError>}
      </DfFormField>
      <output id="touches">Radio touches: {touches}</output>
    </>
  );
}
