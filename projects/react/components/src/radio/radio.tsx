import {
  createContext,
  createElement,
  use,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type ReactNode,
  type Ref
} from 'react';
import clsx from 'clsx';
import { useDfFormFieldControl, type DfFormFieldSize } from '../form-field';
import './radio.scss';

const RadioGroupContext = createContext<{
  name: string;
  disabled: boolean;
  value: unknown;
  select: (value: unknown) => void;
} | null>(null);

export interface DfRadioGroupHandle {
  /** Focuses the selected enabled radio, or the first enabled radio. */
  focus(options?: FocusOptions): void;
}

/** Native div attributes apply to the group. Selection belongs to the group, not to individual radios. */
export interface DfRadioGroupProps<TValue = unknown> extends Omit<
  ComponentPropsWithRef<'div'>,
  'aria-invalid' | 'aria-required' | 'dangerouslySetInnerHTML' | 'defaultValue' | 'onChange' | 'ref' | 'role'
> {
  /** Controlled selection. Pass `undefined` explicitly for no selection, or omit `value` for uncontrolled use. */
  value?: TValue | undefined;
  /** Initial uncontrolled selection. The default is no selection. */
  defaultValue?: TValue;
  /** Called with the new value when the user selects a different radio. */
  onValueChange?: (value: TValue) => void;
  /** Shared input name. Generated when omitted. */
  name?: string;
  /** Disables every radio in the group. The default is `false`. */
  disabled?: boolean;
  /** Group size. Inherits from `DfFormField`, or defaults to `md`. */
  size?: DfFormFieldSize;
  /** Sets `aria-required` on the group. Inherits from `DfFormField`, or defaults to `false`. */
  required?: boolean;
  /** Shows the invalid style and sets `aria-invalid`. Inherits from `DfFormField`, or defaults to `false`. */
  invalid?: boolean;
  /** Gives access to the group's focus method. */
  ref?: Ref<DfRadioGroupHandle>;
  /** Radio options, which can be nested inside wrapper elements. */
  children?: ReactNode;
}

/** Native input attributes and the ref apply to the radio input. `className` and `style` apply to the wrapper. */
export interface DfRadioProps<TValue = unknown> extends Omit<
  ComponentPropsWithRef<'input'>,
  | 'aria-checked'
  | 'checked'
  | 'children'
  | 'dangerouslySetInnerHTML'
  | 'defaultChecked'
  | 'defaultValue'
  | 'form'
  | 'name'
  | 'onChange'
  | 'readOnly'
  | 'required'
  | 'role'
  | 'size'
  | 'type'
  | 'value'
> {
  /** Option value. It matches the group selection with strict equality. Do not use `undefined`. */
  value: TValue;
  /** Disables this option. The default is `false`. A disabled group disables all of its options. */
  disabled?: boolean;
  /** Content of the label for this radio. */
  children?: ReactNode;
}

/** Groups mutually exclusive native radio inputs. */
export function DfRadioGroup<TValue>(props: DfRadioGroupProps<TValue>): ReactNode {
  return <RadioGroupControl props={props} />;
}

export function RadioGroupControl<TValue>({
  props,
  card = false,
  button = false
}: {
  props: DfRadioGroupProps<TValue>;
  button?: boolean;
  card?: boolean;
}): ReactNode {
  const {
    value,
    defaultValue,
    onValueChange,
    name,
    disabled = false,
    size,
    invalid,
    required,
    id,
    className,
    children,
    ref,
    'aria-labelledby': ariaLabelledBy,
    'aria-describedby': ariaDescribedBy,
    ...rest
  } = props;
  const controlled = Object.hasOwn(props, 'value');
  const [uncontrolledValue, setUncontrolledValue] = useState(() => defaultValue);
  const selected = controlled ? value : uncontrolledValue;
  const generatedName = useId();
  const control = useDfFormFieldControl({
    id,
    required,
    invalid,
    size,
    'aria-describedby': ariaDescribedBy,
    labelAssociation: 'aria-labelledby'
  });
  const groupRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(
    ref,
    () => ({
      focus(options) {
        const group = groupRef.current;
        if (!group) return;
        const selector = button ? '.df-radio-btn > input:not(:disabled)' : '.df-radio-input:not(:disabled)';
        const enabled = Array.from(group.querySelectorAll<HTMLInputElement>(selector)).filter(
          (input) => input.closest(card ? '.df-radio-group, .df-card-radio-group' : '[role="radiogroup"]') === group
        );
        (enabled.find((input) => input.checked) ?? enabled[0])?.focus(options);
      }
    }),
    [button, card]
  );

  return (
    <RadioGroupContext
      value={{
        name: name ?? generatedName,
        disabled,
        value: selected,
        select(next) {
          if (next === selected) return;
          if (!controlled) setUncontrolledValue(() => next as TValue);
          onValueChange?.(next as TValue);
        }
      }}
    >
      <div
        {...rest}
        id={control.id}
        ref={groupRef}
        role="radiogroup"
        className={clsx(
          card && 'df-card-radio-group',
          !button &&
            !card && [
              'df-radio-group',
              control.size === 'sm' && 'df-radio-group-sm',
              control.size === 'lg' && 'df-radio-group-lg',
              control.invalid && 'df-radio-group-invalid'
            ],
          className
        )}
        aria-labelledby={ariaLabelledBy ?? control.labelId}
        aria-describedby={control['aria-describedby']}
        aria-required={control.required || undefined}
        aria-invalid={control.invalid || undefined}
      >
        {children}
      </div>
    </RadioGroupContext>
  );
}

/** One option in a `DfRadioGroup`. */
export function DfRadio<TValue>(props: DfRadioProps<TValue>): ReactNode {
  return <RadioControl props={props} />;
}

export function RadioControl<TValue>({
  props: { value, disabled = false, id, className, style, children, ...rest },
  button = false
}: {
  props: DfRadioProps<TValue>;
  button?: boolean;
}): ReactNode {
  const input = useRadioInput(value, disabled, id, button);
  return createElement(
    button ? 'df-radio-button' : 'df-radio',
    { className: clsx(button ? 'df-radio-btn' : 'df-radio', className), style },
    <input {...rest} {...input} />,
    <label
      className={button ? undefined : 'df-radio-content'}
      htmlFor={input.id}
      onMouseDown={(event) => event.preventDefault()}
    >
      {children}
    </label>
  );
}

export function useRadioInput<TValue>(value: TValue, disabled: boolean, id?: string, button = false) {
  const group = use(RadioGroupContext);
  const generatedId = useId();
  if (!group) {
    throw new Error(
      button ? 'DfRadioButton must be used inside a DfRadioButtonGroup.' : 'DfRadio must be used inside a DfRadioGroup.'
    );
  }
  return {
    id: id ?? generatedId,
    className: button ? undefined : 'df-radio-input',
    type: 'radio',
    name: group.name,
    checked: value === group.value,
    disabled: disabled || group.disabled,
    onChange(event) {
      if (event.currentTarget.checked) group.select(value);
    }
  } satisfies ComponentPropsWithRef<'input'>;
}
