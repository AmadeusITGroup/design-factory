import { useState } from 'react';
import {
  DfCardBody,
  DfCardCaption,
  DfCardCheckbox,
  DfCardCheckboxGroup,
  DfCardHeader
} from '@design-factory/react/card';
import { DfError, DfFormField, DfLabel } from '@design-factory/react/form-field';
import styles from './card.module.css';

export default function CardCheckbox() {
  const [analytics, setAnalytics] = useState(true);
  const [backups, setBackups] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [insurance, setInsurance] = useState(false);
  const [support, setSupport] = useState(false);
  const [touches, setTouches] = useState(0);
  const extrasInvalid = !insurance && !support;
  return (
    <>
      <div id="card-checkbox" className={styles['stage']}>
        <fieldset>
          <legend>Choose features</legend>
          <DfCardCheckboxGroup className={styles['choices']} aria-label="Features" hideCheckboxButton>
            <DfCardCheckbox
              data-testid="checkbox-selected"
              hideCheckboxButton={false}
              checked={analytics}
              onCheckedChange={setAnalytics}
              onBlur={() => setTouches((count) => count + 1)}
            >
              <DfCardHeader>Analytics</DfCardHeader>
              <DfCardBody>
                <DfCardCaption>Usage reports.</DfCardCaption>
              </DfCardBody>
            </DfCardCheckbox>
            <DfCardCheckbox data-testid="checkbox-hidden" checked={backups} onCheckedChange={setBackups}>
              <DfCardHeader>Backups</DfCardHeader>
              <DfCardBody>
                <DfCardCaption>Keep a copy of your data.</DfCardCaption>
              </DfCardBody>
            </DfCardCheckbox>
            <DfCardCheckbox data-testid="checkbox-disabled" checked={false} disabled hideCheckboxButton={false}>
              <DfCardHeader>Exports</DfCardHeader>
              <DfCardBody>
                <DfCardCaption>Currently unavailable.</DfCardCaption>
              </DfCardBody>
            </DfCardCheckbox>
          </DfCardCheckboxGroup>
        </fieldset>
      </div>
      <output id="selected-features">
        Analytics: {String(analytics)}; Backups: {String(backups)}
      </output>
      <DfFormField invalid={!accepted}>
        <DfLabel>Required confirmation</DfLabel>
        <DfCardCheckbox data-testid="checkbox-invalid" checked={accepted} onCheckedChange={setAccepted}>
          <DfCardHeader>Accept terms</DfCardHeader>
        </DfCardCheckbox>
        {!accepted && <DfError id="required-checkbox-error">Accept the terms.</DfError>}
      </DfFormField>
      <DfFormField invalid={extrasInvalid}>
        <DfLabel>Required extras</DfLabel>
        <DfCardCheckboxGroup data-testid="checkbox-group-invalid" className={styles['choices']}>
          <DfCardCheckbox checked={insurance} onCheckedChange={setInsurance}>
            <DfCardHeader>Insurance</DfCardHeader>
          </DfCardCheckbox>
          <DfCardCheckbox checked={support} onCheckedChange={setSupport} hideCheckboxButton>
            <DfCardHeader>Support</DfCardHeader>
          </DfCardCheckbox>
        </DfCardCheckboxGroup>
        {extrasInvalid && <DfError id="required-extras-error">Choose at least one extra.</DfError>}
      </DfFormField>
      <output id="touches">Checkbox touches: {touches}</output>
    </>
  );
}
