import { DfFormField, DfLabel } from '@design-factory/react/form-field';
import { DfInput, type DfInputType } from '@design-factory/react/input';
import { useInputRouteState } from './route-state';
import styles from './input.module.css';

const types: DfInputType[] = [
  'date',
  'datetime-local',
  'email',
  'month',
  'number',
  'password',
  'search',
  'tel',
  'text',
  'time',
  'url',
  'week'
];

export default function InputVariants() {
  const field = useInputRouteState();
  return (
    <form className={styles['formLayout']}>
      {types.map((type) => (
        <DfFormField key={type} invalid={field.invalid}>
          <DfLabel>Input type="{type}"</DfLabel>
          <DfInput {...field} type={type} placeholder="Placeholder" />
        </DfFormField>
      ))}
    </form>
  );
}
