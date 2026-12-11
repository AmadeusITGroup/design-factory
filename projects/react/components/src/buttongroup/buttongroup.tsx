import { use, type ComponentPropsWithRef, type ReactNode } from 'react';
import clsx from 'clsx';
import { buttonClasses } from '../button/button-classes';
import { ButtonGroupContext } from '../button/button-group-context';
import type { DfButtonAppearance, DfButtonSize } from '../button/button';
import { CheckboxControl, type DfCheckboxProps } from '../checkbox/checkbox';
import { useDfFormFieldControl } from '../form-field/form-field';
import { DfFormFieldContext, useDfFormFieldSize } from '../form-field/form-field-context';
import { RadioControl, RadioGroupControl, type DfRadioGroupProps, type DfRadioProps } from '../radio/radio';
import '../button/button.scss';
import './buttongroup.scss';

/** Props of a group of joined actions. Native div props and the ref apply to the group. */
export interface DfButtonGroupProps extends Omit<ComponentPropsWithRef<'div'>, 'dangerouslySetInnerHTML' | 'role'> {
  /** Group size. Defaults to `md`. */
  size?: DfButtonSize;
  /** Group appearance. Defaults to `outline`. */
  appearance?: Exclude<DfButtonAppearance, 'text'>;
  /** Styles the group for an inverse surface. Defaults to `false`. */
  mirror?: boolean;
  /** Layout direction. Defaults to `horizontal`. */
  orientation?: 'horizontal' | 'vertical';
}

/** Props of a group of independently checked buttons. */
export interface DfCheckboxButtonGroupProps extends DfButtonGroupProps {
  /** Group size. Inherits from the form field or defaults to `md`. */
  size?: DfButtonSize;
  /** Group appearance. Defaults to `solid`. */
  appearance?: DfButtonGroupProps['appearance'];
  /** Separates the options with gaps. Defaults to `false`. */
  spaced?: boolean;
}

/** Checkbox props with size and appearance set by the group. */
export type DfCheckboxButtonProps = Omit<DfCheckboxProps, 'size' | 'indeterminate'>;

/** Radio group props with button appearance and layout. */
export interface DfRadioButtonGroupProps<TValue = unknown> extends DfRadioGroupProps<TValue> {
  /** Group appearance. Defaults to `solid`. */
  appearance?: DfButtonGroupProps['appearance'];
  /** Styles the group for an inverse surface. Defaults to `false`. */
  mirror?: boolean;
  /** Layout direction. Defaults to `horizontal`. */
  orientation?: DfButtonGroupProps['orientation'];
  /** Separates the options with gaps. Defaults to `false`. */
  spaced?: boolean;
}

/** Radio option props with button appearance and size set by the group. */
export type DfRadioButtonProps<TValue = unknown> = DfRadioProps<TValue>;

function groupClasses(
  orientation: NonNullable<DfButtonGroupProps['orientation']>,
  spaced: boolean,
  className?: string
) {
  return clsx(spaced ? 'df-btn-group-detached' : 'df-btn-group', `df-btn-group-${orientation}`, className);
}

export function DfButtonGroup({
  size = 'md',
  appearance = 'outline',
  mirror = false,
  orientation = 'horizontal',
  className,
  children,
  ...rest
}: DfButtonGroupProps): ReactNode {
  return (
    <ButtonGroupContext value={{ size, appearance, mirror }}>
      <div {...rest} role="group" className={groupClasses(orientation, false, className)}>
        {children}
      </div>
    </ButtonGroupContext>
  );
}

export function DfCheckboxButtonGroup({
  id,
  size,
  appearance = 'solid',
  mirror = false,
  orientation = 'horizontal',
  spaced = false,
  className,
  children,
  'aria-label': ariaLabel,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  ...rest
}: DfCheckboxButtonGroupProps): ReactNode {
  const control = useDfFormFieldControl({
    id,
    size,
    'aria-describedby': describedBy,
    labelAssociation: 'aria-labelledby'
  });
  return (
    <ButtonGroupContext value={{ size: control.size, appearance, mirror }}>
      <div
        {...rest}
        id={control.id}
        role="group"
        className={groupClasses(orientation, spaced, className)}
        aria-label={ariaLabel || undefined}
        aria-labelledby={ariaLabel ? undefined : (labelledBy ?? control.labelId)}
        aria-describedby={control['aria-describedby']}
      >
        {children}
      </div>
    </ButtonGroupContext>
  );
}

export function DfCheckboxButton({
  className,
  required,
  invalid,
  'aria-describedby': describedBy,
  ...rest
}: DfCheckboxButtonProps): ReactNode {
  const group = use(ButtonGroupContext);
  const field = use(DfFormFieldContext);
  const size = group?.size ?? field?.size ?? 'md';
  const option = (
    <CheckboxControl
      {...rest}
      button
      size={size}
      required={required ?? field?.required}
      invalid={invalid ?? field?.invalid}
      aria-describedby={group ? [describedBy, field?.describedBy].filter(Boolean).join(' ') || undefined : describedBy}
      className={clsx(
        buttonClasses({
          size,
          appearance: group?.appearance ?? 'solid',
          mirror: group?.mirror ?? false,
          variant: 'primary'
        }),
        className
      )}
    />
  );
  return group ? <DfFormFieldContext value={null}>{option}</DfFormFieldContext> : option;
}

export function DfRadioButtonGroup<TValue>({
  size,
  appearance = 'solid',
  mirror = false,
  orientation = 'horizontal',
  spaced = false,
  className,
  ...rest
}: DfRadioButtonGroupProps<TValue>): ReactNode {
  const fieldSize = useDfFormFieldSize();
  const effectiveSize = size ?? fieldSize ?? 'md';
  return (
    <ButtonGroupContext value={{ size: effectiveSize, appearance, mirror }}>
      <RadioGroupControl
        button
        props={{ ...rest, size: effectiveSize, className: groupClasses(orientation, spaced, className) }}
      />
    </ButtonGroupContext>
  );
}

export function DfRadioButton<TValue>({ className, ...rest }: DfRadioButtonProps<TValue>): ReactNode {
  const group = use(ButtonGroupContext);
  return (
    <RadioControl
      button
      props={{
        ...rest,
        className: clsx(
          buttonClasses({
            size: group?.size ?? 'md',
            appearance: group?.appearance ?? 'solid',
            mirror: group?.mirror ?? false,
            variant: 'primary'
          }),
          className
        )
      }}
    />
  );
}
