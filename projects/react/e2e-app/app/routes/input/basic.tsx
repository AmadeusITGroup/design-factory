import { DfFormField, DfLabel } from '@design-factory/react/form-field';
import { DfIcon } from '@design-factory/react/icon';
import { DfInput, DfInputClear, DfInputGroup } from '@design-factory/react/input';
import { useInputRouteState } from './route-state';
import styles from './input.module.css';

export default function InputBasic() {
  const field = useInputRouteState();
  return (
    <form className={styles['formLayout']}>
      <DfFormField invalid={field.invalid}>
        <DfLabel>Label</DfLabel>
        <DfInputGroup>
          <DfIcon className="fal fa-search" />
          <DfInput {...field} id="input-id" type="search" placeholder="Placeholder" />
          <DfInputClear />
        </DfInputGroup>
      </DfFormField>
    </form>
  );
}
