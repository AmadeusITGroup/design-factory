import {
  Children,
  createContext,
  createElement,
  isValidElement,
  use,
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type ReactElement,
  type ReactNode,
  type Ref
} from 'react';
import clsx from 'clsx';
import { useDfFormFieldControl } from '../form-field/form-field';
import { DfFormFieldContext } from '../form-field/form-field-context';
import { mergeRefs } from '../utils/refs';
import './checkbox.scss';

/** Visual size of the checkbox and its label. */
export type DfCheckboxSize = 'sm' | 'md' | 'lg';

/**
 * Props of `DfCheckbox`.
 *
 * `className` and `style` apply to the root. Other native input props and `ref` apply to the checkbox input.
 */
export interface DfCheckboxProps extends Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'role' | 'size' | 'readOnly' | 'children' | 'checked' | 'defaultChecked' | 'required'
> {
  /** Controlled checked state. Use it with `onCheckedChange`. */
  checked?: boolean;
  /** Initial checked state when uncontrolled. Defaults to `false`. */
  defaultChecked?: boolean;
  /** Called when user interaction or the group's select-all checkbox changes the checked state. */
  onCheckedChange?: (checked: boolean) => void;
  /** Shows the mixed state independently of `checked`. Defaults to `false`. A user change clears it. */
  indeterminate?: boolean;
  /** Visual size. Defaults to the form-field size or `'md'`. */
  size?: DfCheckboxSize;
  /** Marks the native checkbox as required. Defaults to the form-field state or `false`. */
  required?: boolean;
  /** Marks the checkbox as invalid. Defaults to the form-field state or `false`. */
  invalid?: boolean;
  /** Content of the native label. */
  children?: ReactNode;
}

/** Props of `DfCheckboxGroup`. Native div props and `ref` apply to the group container. */
export interface DfCheckboxGroupProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'role' | 'children' | 'aria-required' | 'defaultChecked' | 'defaultValue'
> {
  /** Visual size of the group and its associated field label. Defaults to the form-field size or `'md'`. */
  size?: DfCheckboxSize;
  /** Disables every checkbox in the group. Defaults to `false`. */
  disabled?: boolean;
  /** Shows the required mark on the field label. Defaults to the form-field state or `false`. The application validates the group. */
  required?: boolean;
  /** Marks the group and its checkboxes as invalid. Defaults to the form-field state or `false`. */
  invalid?: boolean;
  /** Option checkboxes and an optional `DfCheckboxGroupParent` as direct children. */
  children?: ReactNode;
}

/** Props of the select-all checkbox in a `DfCheckboxGroup`. */
export interface DfCheckboxGroupParentProps {
  /** Content of the select-all checkbox label. */
  children?: ReactNode;
}

interface CheckboxSelection {
  checked: boolean;
  indeterminate: boolean;
}

interface CheckboxGroupContextValue extends CheckboxSelection {
  disabled: boolean;
  invalid: boolean;
  size: DfCheckboxSize | undefined;
  labelId: string | undefined;
  describedBy: string | undefined;
  register: (input: HTMLInputElement, setChecked: (checked: boolean) => void) => () => void;
  updateSelection: () => void;
  setAllChecked: (checked: boolean) => void;
}

const CheckboxGroupContext = createContext<CheckboxGroupContextValue | null>(null);

function getSelection(values: boolean[]): CheckboxSelection {
  const checked = values.length > 0 && values.every(Boolean);
  return { checked, indeterminate: !checked && values.some(Boolean) };
}

function useIndeterminate(indeterminate: boolean) {
  const [state, setState] = useState({ prop: indeterminate, applied: indeterminate });
  if (state.prop !== indeterminate) setState({ prop: indeterminate, applied: indeterminate });
  return [state.applied, () => setState({ prop: indeterminate, applied: false })] as const;
}

export function CheckboxControl({
  id,
  size,
  required,
  invalid,
  disabled,
  className,
  style,
  checked,
  defaultChecked,
  indeterminate = false,
  onChange,
  onCheckedChange,
  children,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': describedBy,
  ref,
  form,
  groupParent,
  button = false,
  renderInput,
  ...rest
}: DfCheckboxProps & {
  groupParent?: boolean;
  button?: boolean;
  renderInput?: (input: ComponentPropsWithRef<'input'>) => ReactNode;
}) {
  const checkboxGroup = use(CheckboxGroupContext);
  const group = button ? null : checkboxGroup;
  const register = groupParent ? undefined : group?.register;
  const updateSelection = group?.updateSelection;
  const control = useDfFormFieldControl({
    id,
    size: size ?? group?.size,
    required,
    invalid: group?.invalid || invalid,
    'aria-describedby': [describedBy, group?.describedBy].filter(Boolean).join(' '),
    labelAssociation: 'aria-labelledby'
  });
  const contentId = `${control.id}-content`;
  const inputRef = useRef<HTMLInputElement>(null);
  const inputRefs = useMemo(() => mergeRefs(inputRef, ref), [ref]);
  const [mixed, clearMixed] = useIndeterminate(indeterminate);
  const disabledApplied = disabled || group?.disabled;

  useLayoutEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = mixed;
  }, [mixed]);

  useLayoutEffect(() => {
    const input = inputRef.current;
    if (!input || !register) return;
    return register(input, (nextChecked) => {
      if (input.checked === nextChecked) return;
      if (checked === undefined) input.checked = nextChecked;
      onCheckedChange?.(nextChecked);
    });
  }, [register, checked, onCheckedChange]);

  useLayoutEffect(() => {
    const owner = inputRef.current?.form;
    if (!owner || !register || !updateSelection) return;
    let frame: number | undefined;
    const handleReset = () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateSelection);
    };
    owner.addEventListener('reset', handleReset);
    return () => {
      owner.removeEventListener('reset', handleReset);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [register, updateSelection, form]);

  const input: ComponentPropsWithRef<'input'> = {
    ...rest,
    className: button ? undefined : 'df-checkbox-input',
    type: 'checkbox',
    id: control.id,
    ref: inputRefs,
    form,
    disabled: disabledApplied,
    required: control.required,
    'aria-label': ariaLabel || undefined,
    'aria-labelledby': renderInput
      ? ariaLabelledby || control.labelId
      : ariaLabel
        ? undefined
        : ariaLabelledby || (control.labelId ? `${control.labelId} ${contentId}` : undefined),
    'aria-describedby': control['aria-describedby'],
    'aria-invalid': control.invalid || rest['aria-invalid'],
    ...(checked === undefined ? { defaultChecked } : { checked }),
    onChange(event) {
      const nextChecked = event.currentTarget.checked;
      if (mixed) clearMixed();
      if (checked === undefined) updateSelection?.();
      onChange?.(event);
      onCheckedChange?.(nextChecked);
    }
  };

  if (renderInput) return renderInput(input);

  return (
    <div
      className={clsx(
        button
          ? 'df-checkbox-button'
          : [
              'df-checkbox',
              control.size !== 'md' && `df-checkbox-${control.size}`,
              control.invalid && 'df-checkbox-invalid',
              disabledApplied && 'df-checkbox-disabled',
              mixed && 'df-checkbox-indeterminate'
            ],
        className
      )}
      style={style}
    >
      <input {...input} />
      <label
        className={button ? undefined : 'df-checkbox-content'}
        id={contentId}
        htmlFor={control.id}
        onMouseDown={(event) => event.preventDefault()}
      >
        {children}
        {!button && control.required && !control.labelId && !group?.labelId && (
          <span className="df-checkbox-mandatory-indicator" aria-hidden="true">
            *
          </span>
        )}
      </label>
    </div>
  );
}

/** A native checkbox and its associated label. */
export function DfCheckbox(props: DfCheckboxProps): ReactNode {
  return <CheckboxControl {...props} />;
}

/** Groups checkbox options and coordinates an optional select-all checkbox. */
export function DfCheckboxGroup(props: DfCheckboxGroupProps): ReactNode {
  return <CheckboxGroup {...props} />;
}

export function CheckboxGroup({
  id,
  size,
  disabled = false,
  required,
  invalid,
  className,
  children,
  card,
  ref,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': describedBy,
  ...rest
}: Omit<DfCheckboxGroupProps, 'ref'> & { card?: boolean; ref?: Ref<HTMLElement> }): ReactNode {
  const field = use(DfFormFieldContext);
  const control = useDfFormFieldControl({
    id,
    size,
    required,
    invalid,
    'aria-describedby': describedBy,
    labelAssociation: 'aria-labelledby'
  });
  const childElements = Children.toArray(children).filter(isValidElement);
  const parent = childElements.find((child) => child.type === DfCheckboxGroupParent);
  const checkboxes = childElements.filter((child): child is ReactElement<DfCheckboxProps> => child.type === DfCheckbox);
  const [selection, setSelection] = useState(() =>
    getSelection(checkboxes.map(({ props }) => props.checked ?? props.defaultChecked ?? false))
  );
  const options = useRef(new Map<HTMLInputElement, (checked: boolean) => void>());
  const updateSelection = useCallback(() => {
    const next = getSelection(Array.from(options.current.keys(), (input) => input.checked));
    setSelection((current) =>
      current.checked === next.checked && current.indeterminate === next.indeterminate ? current : next
    );
  }, []);
  const register = useCallback(
    (input: HTMLInputElement, setChecked: (checked: boolean) => void) => {
      options.current.set(input, setChecked);
      updateSelection();
      return () => {
        options.current.delete(input);
        updateSelection();
      };
    },
    [updateSelection]
  );

  return createElement(
    card ? 'df-card-checkbox-group' : 'div',
    {
      ...rest,
      id: control.id,
      ref,
      className: clsx(
        'df-checkbox-group',
        control.size !== 'md' && `df-checkbox-group-${control.size}`,
        control.invalid && 'df-checkbox-group-invalid',
        disabled && 'df-checkbox-group-disabled',
        card && 'df-card-checkbox-group',
        className
      ),
      role: 'group',
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledby ?? (ariaLabel ? undefined : control.labelId),
      'aria-describedby': control['aria-describedby'],
      'aria-invalid': control.invalid ? 'true' : rest['aria-invalid'],
      'aria-required': undefined
    },
    <CheckboxGroupContext
      value={{
        ...selection,
        disabled,
        invalid: control.invalid,
        size: field?.size,
        labelId: field?.labelId,
        describedBy: field?.describedBy,
        register,
        updateSelection,
        setAllChecked: (nextChecked) => {
          for (const setChecked of options.current.values()) setChecked(nextChecked);
          updateSelection();
        }
      }}
    >
      <DfFormFieldContext value={null}>
        {card ? (
          children
        ) : (
          <>
            {parent}
            {parent ? <div className="df-nested-checkboxes">{checkboxes}</div> : checkboxes}
          </>
        )}
      </DfFormFieldContext>
    </CheckboxGroupContext>
  );
}

/** Select-all checkbox for a checkbox group. */
export function DfCheckboxGroupParent({ children }: DfCheckboxGroupParentProps): ReactNode {
  const group = use(CheckboxGroupContext);
  if (!group) return null;

  return (
    <div>
      <CheckboxControl
        groupParent
        checked={group.checked}
        indeterminate={group.indeterminate}
        onCheckedChange={group.setAllChecked}
      >
        {children}
      </CheckboxControl>
    </div>
  );
}
