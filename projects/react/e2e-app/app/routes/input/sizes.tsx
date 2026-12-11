import { DfFormField, DfLabel } from '@design-factory/react/form-field';
import { DfIcon } from '@design-factory/react/icon';
import { DfAddonText, DfInput, DfInputClear, DfInputGroup } from '@design-factory/react/input';
import { useInputRouteState } from './route-state';
import styles from './input.module.css';

export default function InputSizes() {
  const field = useInputRouteState();
  return (
    <form className={styles['formLayout']}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div className={styles['innerLayout']} key={size}>
          <DfFormField size={size}>
            <DfLabel>{size === 'md' ? 'Medium' : size === 'sm' ? 'Small' : 'Large'}</DfLabel>
            <DfInputGroup>
              <DfIcon className="fal fa-search" />
              <DfInput {...field} id="input-id-sm" type="search" placeholder="Placeholder" />
              <DfInputClear />
            </DfInputGroup>
          </DfFormField>
          <DfInput
            {...field}
            type="search"
            aria-label={`input-standalone${size === 'md' ? '' : `-${size}`}`}
            placeholder="Placeholder"
            size={size === 'md' ? undefined : size}
          />
          <DfInputGroup
            size={size}
            startAddon={
              <DfAddonText id={`inputgroup-basic-label-append${size === 'md' ? '' : `-${size}`}`}>
                https://example.com/users/
              </DfAddonText>
            }
          >
            <DfInput
              {...field}
              id="input-id-sm"
              placeholder="pmokorok"
              aria-label="Example input group"
              aria-describedby={`inputgroup-basic-label-append${size === 'md' ? '' : `-${size}`}`}
            />
          </DfInputGroup>
        </div>
      ))}
    </form>
  );
}
