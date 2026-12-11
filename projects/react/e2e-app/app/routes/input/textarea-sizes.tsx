import { DfFormField, DfLabel } from '@design-factory/react/form-field';
import { DfTextArea } from '@design-factory/react/input';
import { useInputRouteState } from './route-state';
import styles from './input.module.css';

export default function TextAreaSizes() {
  const field = useInputRouteState();
  return (
    <form className={styles['formLayout']}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <DfFormField key={size} size={size === 'md' ? undefined : size} invalid={field.invalid}>
          <DfLabel>{size === 'md' ? 'Default' : size === 'sm' ? 'Small' : 'Large'}</DfLabel>
          <DfTextArea
            {...field}
            id={`textarea-id${size === 'md' ? '' : `-${size}`}`}
            size={size === 'md' ? undefined : size}
            rows={3}
            placeholder="Tell us what you think"
          />
        </DfFormField>
      ))}
    </form>
  );
}
