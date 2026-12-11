import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  use,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentPropsWithRef,
  type ReactNode,
  type RefObject
} from 'react';
import clsx from 'clsx';
import { DfIconButton } from '../button/button';
import { useDfFormFieldControl } from '../form-field/form-field';
import { useDfFormFieldSize } from '../form-field/form-field-context';
import { xmark } from '../icon/component-icons.gen';
import { mergeRefs } from '../utils/refs';
import './input.scss';

/** Visual size of an input, a textarea or an input group. */
export type DfInputSize = 'sm' | 'md' | 'lg';

/** Text input types supported by `DfInput`. */
export type DfInputType =
  | 'date'
  | 'datetime-local'
  | 'email'
  | 'month'
  | 'number'
  | 'password'
  | 'search'
  | 'tel'
  | 'text'
  | 'time'
  | 'url'
  | 'week';

/** Props shared by `DfInput`, `DfNumberInput` and `DfTextArea`. */
export interface DfInputControlProps {
  /**
   * Size of the control. When not set, the `DfInputGroup` size, then the `DfFormField` size, is used.
   *
   * @defaultValue `'md'`
   */
  size?: DfInputSize;
  /**
   * Shows the invalid style and sets `aria-invalid="true"`. When not set, the `DfFormField` state is used.
   *
   * @defaultValue `false`
   */
  invalid?: boolean;
  /**
   * Marks the control as required with `aria-required="true"`. When not set, the `DfFormField` state is used.
   *
   * @defaultValue `false`
   */
  required?: boolean;
}

/**
 * Props of `DfInput`.
 *
 * Other native `input` attributes (`value`, `defaultValue`, `onChange`, `onBlur`, `name`, `disabled`, `readOnly`...)
 * and `ref` are forwarded to the `<input class="df-input">` element.
 */
export interface DfInputProps
  extends Omit<ComponentPropsWithRef<'input'>, 'size' | 'type' | 'required'>, DfInputControlProps {
  /**
   * Type of the native input.
   *
   * @defaultValue `'text'`
   */
  type?: DfInputType;
}

/**
 * Props of `DfNumberInput`.
 *
 * Other native `input` attributes (`onChange`, `onBlur`, `name`, `disabled`, `readOnly`...) and `ref` are forwarded
 * to the `<input class="df-input">` element.
 */
export interface DfNumberInputProps
  extends
    Omit<ComponentPropsWithRef<'input'>, 'size' | 'type' | 'required' | 'value' | 'defaultValue' | 'inputMode'>,
    DfInputControlProps {
  /** Controlled value. `null` is an empty input. */
  value?: number | null;
  /**
   * Initial value when uncontrolled.
   *
   * @defaultValue `null`
   */
  defaultValue?: number | null;
  /** Called on each user edit with the parsed value. The value is `null` when the input is empty or cannot be parsed. */
  onValueChange?: (value: number | null) => void;
  /**
   * Called when the parse error state changes. `parseError` is `true` when the text is not empty and is not a valid
   * number. Called before `onValueChange`.
   */
  onParseErrorChange?: (parseError: boolean) => void;
  /**
   * Type of the native input.
   *
   * @defaultValue `'text'`
   */
  type?: 'number' | 'text';
  /**
   * Virtual keyboard displayed on mobile devices.
   *
   * @defaultValue `'decimal'`
   */
  inputMode?: 'numeric' | 'decimal';
}

/**
 * Props of `DfTextArea`.
 *
 * Other native `textarea` attributes (`value`, `defaultValue`, `onChange`, `onBlur`, `name`, `disabled`,
 * `readOnly`...) and `ref` are forwarded to the `<textarea class="df-textarea">` element.
 */
export interface DfTextAreaProps extends Omit<ComponentPropsWithRef<'textarea'>, 'required'>, DfInputControlProps {}

/**
 * Props of `DfInputGroup`.
 *
 * Other native `div` attributes and `ref` are forwarded to the root `.df-input-group` element.
 */
export interface DfInputGroupProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  /**
   * Size of the group, its addons and its input. When not set, the `DfFormField` size is used.
   *
   * @defaultValue `'md'`
   */
  size?: DfInputSize;
  /** Addons rendered before the input. Each element receives the `df-addon` class. */
  startAddon?: ReactNode;
  /** Addons rendered after the input. Each element receives the `df-addon` class. */
  endAddon?: ReactNode;
  /**
   * Content of the `.df-input-container`: exactly one `DfInput` or `DfNumberInput`, with optional icons and one
   * `DfInputClear`. Clicking the container focuses the input.
   */
  children?: ReactNode;
}

/**
 * Props of `DfAddonText`.
 *
 * Other native `div` attributes and `ref` are forwarded to the `.df-addon-text` element.
 */
export interface DfAddonTextProps extends ComponentPropsWithRef<'div'> {
  children?: ReactNode;
}

/**
 * Props of `DfInputClear`.
 *
 * Other native `button` attributes and `ref` are forwarded to the clear button.
 */
export interface DfInputClearProps extends Omit<ComponentPropsWithRef<'button'>, 'children' | 'type'> {
  /**
   * Accessible name of the clear button.
   *
   * @defaultValue `'Clear input'`
   */
  'aria-label'?: string;
}

type GroupControl = {
  inputRef: RefObject<HTMLInputElement | null>;
  empty: boolean;
  disabled: boolean;
  readOnly: boolean;
};
interface GroupContextValue {
  size: DfInputSize;
  control: GroupControl | undefined;
  setControl: (control: GroupControl | undefined) => void;
}
const DfInputGroupContext = createContext<GroupContextValue | null>(null);

function useInputControl({
  id,
  size,
  invalid,
  required,
  describedBy,
  group,
  empty,
  disabled,
  readOnly
}: {
  id: string | undefined;
  size: DfInputSize | undefined;
  invalid: boolean | undefined;
  required: boolean | undefined;
  describedBy: string | undefined;
  group: GroupContextValue | null;
  empty: boolean;
  disabled: boolean | undefined;
  readOnly: boolean | undefined;
}) {
  const control = useDfFormFieldControl({
    id,
    size: size ?? group?.size,
    invalid,
    required,
    'aria-describedby': describedBy,
    labelAssociation: 'for'
  });
  const inputRef = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    if (!group) return;
    group.setControl({ inputRef, empty, disabled: !!disabled, readOnly: !!readOnly });
    return () => group.setControl(undefined);
  }, [group?.setControl, empty, disabled, readOnly]);
  return { control, inputRef };
}

function inputClasses(prefix: 'df-input' | 'df-textarea', size: DfInputSize, invalid: boolean, className?: string) {
  return clsx(
    prefix,
    size === 'sm' && `${prefix}-sm`,
    size === 'lg' && `${prefix}-lg`,
    invalid && `${prefix}-invalid`,
    className
  );
}

/** Native `<input>` with DF styles, connected to the enclosing `DfFormField` and `DfInputGroup`. */
export function DfInput({
  id,
  size,
  invalid,
  required,
  className,
  'aria-describedby': describedBy,
  value,
  defaultValue,
  onChange,
  type = 'text',
  disabled,
  readOnly,
  ref,
  ...rest
}: DfInputProps): ReactNode {
  const group = use(DfInputGroupContext);
  const [uncontrolledEmpty, setUncontrolledEmpty] = useState(() => defaultValue == null || defaultValue === '');
  const { control, inputRef } = useInputControl({
    id,
    size,
    invalid,
    required,
    describedBy,
    group,
    empty: value !== undefined ? value == null || value === '' : uncontrolledEmpty,
    disabled,
    readOnly
  });
  useLayoutEffect(() => {
    if (value === undefined) setUncontrolledEmpty(inputRef.current?.value === '');
  }, [value]);
  return (
    <input
      {...rest}
      ref={mergeRefs(ref, inputRef)}
      type={type}
      id={control.id}
      value={value}
      defaultValue={defaultValue}
      disabled={disabled}
      readOnly={readOnly}
      onChange={(event) => {
        if (value === undefined) setUncontrolledEmpty(event.currentTarget.value === '');
        onChange?.(event);
      }}
      className={inputClasses('df-input', control.size, !!control.invalid, className)}
      aria-required={control.required || undefined}
      aria-invalid={control.invalid || undefined}
      aria-describedby={control['aria-describedby']}
    />
  );
}

/** Native `<input>` editing a `number | null` value. */
export function DfNumberInput({
  id,
  size,
  invalid,
  required,
  className,
  'aria-describedby': describedBy,
  value,
  defaultValue,
  onValueChange,
  onParseErrorChange,
  onChange,
  type = 'text',
  inputMode = 'decimal',
  disabled,
  readOnly,
  ref,
  ...rest
}: DfNumberInputProps): ReactNode {
  const group = use(DfInputGroupContext);
  const [text, setText] = useState(() => (value ?? defaultValue ?? null)?.toString() ?? '');
  const [previousValue, setPreviousValue] = useState(value);
  const parsed = text ? Number(text) : null;
  if (value !== previousValue) {
    setPreviousValue(value);
    if (value !== (Number.isNaN(parsed) ? null : parsed)) setText(value?.toString() ?? '');
  }
  const parseErrorRef = useRef(false);
  useEffect(() => {
    const parseError = text !== '' && Number.isNaN(Number(text));
    if (parseErrorRef.current !== parseError) {
      parseErrorRef.current = parseError;
      onParseErrorChange?.(parseError);
    }
  }, [text, onParseErrorChange]);
  const { control, inputRef } = useInputControl({
    id,
    size,
    invalid,
    required,
    describedBy,
    group,
    empty: text === '',
    disabled,
    readOnly
  });
  return (
    <input
      {...rest}
      ref={mergeRefs(ref, inputRef)}
      type={type}
      inputMode={inputMode}
      id={control.id}
      value={text}
      disabled={disabled}
      readOnly={readOnly}
      onChange={(event: ChangeEvent<HTMLInputElement>) => {
        const nextText = event.currentTarget.value;
        const number = nextText ? Number(nextText) : null;
        const parseError = Number.isNaN(number);
        setText(nextText);
        if (parseErrorRef.current !== parseError) {
          parseErrorRef.current = parseError;
          onParseErrorChange?.(parseError);
        }
        onValueChange?.(parseError ? null : number);
        onChange?.(event);
      }}
      className={inputClasses('df-input', control.size, !!control.invalid, className)}
      aria-required={control.required || undefined}
      aria-invalid={control.invalid || undefined}
      aria-describedby={control['aria-describedby']}
    />
  );
}

/** Native `<textarea>` with DF styles, connected to the enclosing `DfFormField`. Not supported in `DfInputGroup`. */
export function DfTextArea({
  id,
  size,
  invalid,
  required,
  className,
  'aria-describedby': describedBy,
  ref,
  ...rest
}: DfTextAreaProps): ReactNode {
  const control = useDfFormFieldControl({
    id,
    size,
    invalid,
    required,
    'aria-describedby': describedBy,
    labelAssociation: 'for'
  });
  return (
    <textarea
      {...rest}
      ref={ref}
      id={control.id}
      className={inputClasses('df-textarea', control.size, !!control.invalid, className)}
      aria-required={control.required || undefined}
      aria-invalid={control.invalid || undefined}
      aria-describedby={control['aria-describedby']}
    />
  );
}

function addons(children: ReactNode): ReactNode {
  return Children.map(children, (child) =>
    isValidElement<{ className?: string }>(child)
      ? cloneElement(child, { className: clsx(child.props.className, 'df-addon') })
      : child
  );
}

/** Groups one input with addons, icons and a clear button. */
export function DfInputGroup({
  size,
  startAddon,
  endAddon,
  children,
  className,
  ...rest
}: DfInputGroupProps): ReactNode {
  const fieldSize = useDfFormFieldSize();
  const appliedSize = size ?? fieldSize ?? 'md';
  const [control, setControl] = useState<GroupControl>();
  return (
    <DfInputGroupContext value={{ size: appliedSize, control, setControl }}>
      <div
        {...rest}
        className={clsx(
          'df-input-group',
          appliedSize === 'sm' && 'df-input-group-sm',
          appliedSize === 'lg' && 'df-input-group-lg',
          className
        )}
      >
        {addons(startAddon)}
        <div className="df-input-container" onClick={() => control?.inputRef.current?.focus()}>
          {children}
        </div>
        {addons(endAddon)}
      </div>
    </DfInputGroupContext>
  );
}

/** Text addon of a `DfInputGroup`, for example a prefix, a suffix or a unit. */
export function DfAddonText({ children, className, ref, ...rest }: DfAddonTextProps): ReactNode {
  const size = use(DfInputGroupContext)?.size ?? 'md';
  return (
    <div
      {...rest}
      ref={ref}
      className={clsx(
        'df-addon-text',
        size === 'sm' && 'df-addon-text-sm',
        size === 'lg' && 'df-addon-text-lg',
        className
      )}
    >
      {children}
    </div>
  );
}

/** Button that clears the input of its `DfInputGroup`. Visible when the input has a value. */
export function DfInputClear(props: DfInputClearProps): ReactNode {
  const group = use(DfInputGroupContext);
  const { 'aria-label': ariaLabel, onClick, ref, ...rest } = props;
  const control = group?.control;
  return (
    <div className="df-input-clear">
      {control && !control.empty && (
        <DfIconButton
          {...rest}
          ref={ref}
          variant="neutral"
          appearance="text"
          transparent
          size={group.size}
          icon={xmark}
          aria-label={ariaLabel ?? 'Clear input'}
          disabled={control.disabled || control.readOnly || rest.disabled}
          onClick={(event) => {
            onClick?.(event);
            const input = control.inputRef.current;
            if (!input) return;
            Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, '');
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.focus();
          }}
        />
      )}
    </div>
  );
}
