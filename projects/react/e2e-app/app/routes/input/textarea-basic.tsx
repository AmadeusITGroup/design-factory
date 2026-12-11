import { DfFormField, DfLabel } from '@design-factory/react/form-field';
import { DfTextArea } from '@design-factory/react/input';
import { useInputRouteState } from './route-state';
import styles from './input.module.css';

export default function TextAreaBasic() {
  const field = useInputRouteState();
  return (
    <form className={styles['formLayout']}>
      <DfFormField invalid={field.invalid}>
        <DfLabel>Label</DfLabel>
        <DfTextArea {...field} id="textarea-id" rows={3} placeholder="Tell us what you think" />
      </DfFormField>
    </form>
  );
}
