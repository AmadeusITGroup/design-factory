import { useId, useRef, type ComponentPropsWithRef, type ReactNode } from 'react';
import clsx from 'clsx';
import { useDfFormFieldControl } from '../form-field/form-field';
import { mergeRefs } from '../utils/refs';
import './toggle.scss';

/** Size of the toggle switch and its content. */
export type DfToggleSize = 'sm' | 'md' | 'lg';

/**
 * Props of `DfToggle`.
 *
 * `className` and `style` are applied to the root `.df-toggle` element. Other native `input` attributes (`id`, `name`,
 * `value`, `form`, `disabled`, `onChange`, `onBlur`, `aria-label`...) and `ref` are forwarded to the
 * `<input type="checkbox" role="switch" class="df-toggle-input">` element.
 */
export interface DfToggleProps extends Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'role' | 'size' | 'required' | 'checked' | 'defaultChecked' | 'children'
> {
  /** Controlled checked state. Use it with `onCheckedChange`. */
  checked?: boolean;
  /**
   * Initial checked state when `checked` is not set.
   *
   * @defaultValue `false`
   */
  defaultChecked?: boolean;
  /** Called when the user turns the toggle on or off. */
  onCheckedChange?: (checked: boolean) => void;
  /**
   * Size of the toggle. When not set, the `DfFormField` size is used.
   *
   * @defaultValue `'md'`
   */
  size?: DfToggleSize;
  /**
   * Shows the mandatory indicator on the associated `DfLabel` of the `DfFormField`. When not set, the `DfFormField`
   * state is used. No `required` or `aria-required` attribute is rendered on the `<input>`, like Angular.
   *
   * @defaultValue `false`
   */
  required?: boolean;
  /**
   * Content displayed next to the switch, typically the on/off state text. Clicking it toggles the switch.
   * It describes the switch through `aria-describedby`. It is never the accessible name.
   */
  children?: ReactNode;
}

/** Switch to turn an option on or off. Renders a native `<input type="checkbox" role="switch">`. */
export function DfToggle({
  id,
  size,
  required,
  className,
  style,
  checked,
  defaultChecked,
  onCheckedChange,
  onChange,
  children,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
  ref,
  ...rest
}: DfToggleProps): ReactNode {
  const contentId = useId();
  const control = useDfFormFieldControl({
    id,
    size,
    required,
    'aria-describedby': [contentId, ariaDescribedby].filter(Boolean).join(' '),
    labelAssociation: 'aria-labelledby'
  });
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div
      className={clsx(
        'df-toggle',
        control.size === 'sm' && 'df-toggle-sm',
        control.size === 'lg' && 'df-toggle-lg',
        className
      )}
      style={style}
      onClick={(event) => {
        if (event.target !== inputRef.current) inputRef.current?.click();
      }}
    >
      <input
        {...rest}
        ref={mergeRefs(ref, inputRef)}
        type="checkbox"
        role="switch"
        className="df-toggle-input"
        id={control.id}
        {...(checked === undefined ? { defaultChecked } : { checked })}
        aria-labelledby={ariaLabelledby ?? control.labelId}
        aria-describedby={control['aria-describedby']}
        onChange={(event) => {
          onChange?.(event);
          onCheckedChange?.(event.currentTarget.checked);
        }}
      />
      <div className="df-toggle-content" id={contentId}>
        {children}
      </div>
    </div>
  );
}
