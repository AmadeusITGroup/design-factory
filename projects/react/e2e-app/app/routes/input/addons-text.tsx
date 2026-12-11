import { DfFormField, DfLabel } from '@design-factory/react/form-field';
import { DfAddonText, DfInput, DfInputGroup } from '@design-factory/react/input';
import { useInputRouteState } from './route-state';
import styles from './input.module.css';

export default function InputAddonsText() {
  const field = useInputRouteState();
  return (
    <form className={styles['formLayout']}>
      <DfFormField invalid={field.invalid}>
        <DfLabel>Your vanity URL</DfLabel>
        <DfInputGroup
          startAddon={<DfAddonText id="inputgroup-basic-label-append">https://example.com/users/</DfAddonText>}
        >
          <DfInput
            {...field}
            id="input-id"
            placeholder="Type an input"
            aria-describedby="inputgroup-basic-label-append"
          />
        </DfInputGroup>
      </DfFormField>
      <DfFormField invalid={field.invalid}>
        <DfLabel>Your vanity URL</DfLabel>
        <DfInputGroup
          endAddon={
            <DfAddonText id="inputgroup-basic-label-append-end" aria-hidden="true">
              @
            </DfAddonText>
          }
        >
          <DfInput
            {...field}
            id="input-id-end"
            placeholder="Type an input"
            aria-describedby="inputgroup-basic-label-append-end"
          />
        </DfInputGroup>
      </DfFormField>
    </form>
  );
}
