import {
  Children,
  cloneElement,
  isValidElement,
  use,
  useId,
  useLayoutEffect,
  useState,
  type ComponentPropsWithRef,
  type ReactElement,
  type ReactNode
} from 'react';
import clsx from 'clsx';
import { DfFormFieldContext, type DfFormFieldControlRegistration } from './form-field-context';
import { circleInfo, circleMinus } from '../icon/component-icons.gen';
import { DfIcon } from '../icon/icon';
import { DfTooltip } from '../tooltip';
import './form-field.scss';

/** Visual size shared by a form field, its label and its control. */
export type DfFormFieldSize = 'sm' | 'md' | 'lg';

/** Layout of a form field: label above the control, or label and control on the same row. */
export type DfFormFieldOrientation = 'horizontal' | 'vertical';

/**
 * Props of `DfFormField`.
 *
 * Other native `div` attributes and `ref` are forwarded to the root `.df-form-field` element.
 */
export interface DfFormFieldProps extends ComponentPropsWithRef<'div'> {
  /**
   * Layout of the field.
   *
   * @defaultValue `'vertical'`
   */
  orientation?: DfFormFieldOrientation;
  /**
   * Size applied to the label and to the control, unless they define their own `size`.
   *
   * @defaultValue `'md'`
   */
  size?: DfFormFieldSize;
  /**
   * Marks the control as required: the label shows the mandatory indicator and the control
   * sets `aria-required="true"` (no native `required`, like Angular), unless they define their own `required`.
   *
   * @defaultValue `false`
   */
  required?: boolean;
  /**
   * Marks the control as invalid (`aria-invalid` and invalid styles), unless it defines its own `invalid`.
   *
   * Set it from your form state, typically when the value is invalid and the control was touched.
   *
   * @defaultValue `false`
   */
  invalid?: boolean;
  /** One label, one control, and any number of `DfError` and `DfHint` as direct children. */
  children?: ReactNode;
}

/**
 * Props of `DfLabel`.
 *
 * Other native `label` attributes and `ref` are forwarded to the `<label class="df-label">` element.
 */
export interface DfLabelProps extends ComponentPropsWithRef<'label'> {
  /**
   * Id of the `<label>` element. Generated when not set.
   */
  id?: string;
  /**
   * Id of the labelled control. Inside a `DfFormField`, the field control is used when not set.
   */
  htmlFor?: string;
  /**
   * Shows the mandatory indicator. Inside a `DfFormField`, the field state is used when not set.
   *
   * @defaultValue `false`
   */
  required?: boolean;
  /**
   * Size of the label. Inside a `DfFormField`, the field size is used when not set.
   *
   * @defaultValue `'md'`
   */
  size?: DfFormFieldSize;
  /**
   * Text of the information tooltip displayed next to the label. No icon is rendered when not set.
   * The tooltip opens on hover or keyboard focus and uses the label size.
   */
  infoTooltip?: string;
  /**
   * Accessible name of the information icon.
   *
   * @defaultValue `'More information'`
   */
  infoAriaLabel?: string;
  children?: ReactNode;
}

/**
 * Props of `DfHint`.
 *
 * Other native `div` attributes and `ref` are forwarded to the `.df-hint` element.
 */
export interface DfHintProps extends ComponentPropsWithRef<'div'> {
  /** Id of the hint, referenced by the control `aria-describedby`. Generated when not set. */
  id?: string;
  children?: ReactNode;
}

/**
 * Props of `DfError`.
 *
 * A `DfError` is visible when rendered: render it conditionally from your form state.
 * Other native `div` attributes and `ref` are forwarded to the `.df-error` element.
 */
export interface DfErrorProps extends ComponentPropsWithRef<'div'> {
  /** Id of the error, referenced by the control `aria-describedby`. Generated when not set. */
  id?: string;
  children?: ReactNode;
}

/** Options of `useDfFormFieldControl`. Values set here take precedence over the `DfFormField` ones. */
export interface DfFormFieldControlOptions {
  /** Id of the control element. Generated when not set. */
  id?: string;
  required?: boolean;
  invalid?: boolean;
  size?: DfFormFieldSize;
  /** Ids added before the field error and hint ids. */
  'aria-describedby'?: string;
  /**
   * How the field label is associated with the control:
   * - `'for'`: the label gets `htmlFor` (native labelable element, clicking the label focuses or activates the control).
   * - `'aria-labelledby'`: the label has no `htmlFor`, the control references the label id.
   *
   * @defaultValue `'for'`
   */
  labelAssociation?: 'for' | 'aria-labelledby';
}

/** State returned by `useDfFormFieldControl`, to apply on the control element. */
export interface DfFormFieldControlState {
  id: string;
  /** Id of the field label, to use as `aria-labelledby` when `labelAssociation` is `'aria-labelledby'`. */
  labelId: string | undefined;
  required: boolean;
  invalid: boolean;
  size: DfFormFieldSize;
  /** Visible error ids then hint ids, after the ids passed in options. */
  'aria-describedby': string | undefined;
}

type FeedbackElement = ReactElement<DfErrorProps | DfHintProps>;

function isElementOfType<P>(node: ReactNode, type: (props: P) => ReactNode): node is ReactElement<P> {
  return isValidElement(node) && node.type === type;
}

/**
 * Groups a label, a control, hints and errors, and links them together (ids, `aria-describedby`,
 * size, required and invalid state).
 */
export function DfFormField({
  orientation = 'vertical',
  size,
  required,
  invalid,
  className,
  children,
  ...rest
}: DfFormFieldProps) {
  const baseId = useId();
  const [control, setControl] = useState<DfFormFieldControlRegistration>();
  const generatedLabelId = `${baseId}label`;
  const content: ReactNode[] = [];
  const errors: FeedbackElement[] = [];
  const hints: FeedbackElement[] = [];
  let labelId: string | undefined;

  Children.toArray(children).forEach((child) => {
    if (isElementOfType(child, DfError) || isElementOfType(child, DfHint)) {
      const isError = child.type === DfError;
      const list = isError ? errors : hints;
      const id = child.props.id ?? `${baseId}${isError ? 'error' : 'hint'}${list.length}`;
      list.push(cloneElement(child, { id }));
    } else {
      if (labelId === undefined && isElementOfType(child, DfLabel)) {
        labelId = child.props.id ?? generatedLabelId;
      }
      content.push(child);
    }
  });

  const describedBy = [...errors, ...hints].map((element) => element.props.id).join(' ') || undefined;

  return (
    <DfFormFieldContext
      value={{
        controlId: `${baseId}control`,
        labelId,
        generatedLabelId,
        size,
        required,
        invalid,
        describedBy,
        control,
        setControl
      }}
    >
      <div
        {...rest}
        className={clsx(
          'df-form-field',
          orientation === 'horizontal' && 'df-form-field-horizontal',
          size === 'sm' && 'df-form-field-sm',
          size === 'lg' && 'df-form-field-lg',
          className
        )}
      >
        {content}
        {(errors.length > 0 || hints.length > 0) && (
          <div aria-atomic="true" aria-live="polite" className="df-form-field-feedback">
            {errors}
            {hints.length > 0 && <div>{hints}</div>}
          </div>
        )}
      </div>
    </DfFormFieldContext>
  );
}

/** Label of a form control, with optional mandatory indicator and information icon. */
export function DfLabel({
  id,
  htmlFor,
  required,
  size,
  infoTooltip,
  infoAriaLabel = 'More information',
  className,
  children,
  ...rest
}: DfLabelProps) {
  const field = use(DfFormFieldContext);
  const control = field?.control;
  const controlId = control?.id ?? field?.controlId;
  const forApplied = htmlFor ?? (field && (control?.labelAssociation ?? 'for') === 'for' ? controlId : undefined);
  const requiredApplied = required ?? control?.required ?? field?.required ?? false;
  const sizeApplied = size ?? control?.size ?? field?.size ?? 'md';

  return (
    <div className="df-label-container">
      <label
        {...rest}
        id={id ?? field?.generatedLabelId}
        htmlFor={forApplied}
        className={clsx(
          'df-label',
          sizeApplied === 'sm' && 'df-label-sm',
          sizeApplied === 'lg' && 'df-label-lg',
          className
        )}
      >
        {children}
      </label>
      {requiredApplied && (
        <span className="df-label-mandatory-indicator" aria-hidden="true">
          *
        </span>
      )}
      {infoTooltip && (
        <DfTooltip content={infoTooltip} size={sizeApplied}>
          <span
            role="button"
            tabIndex={0}
            className={clsx(
              'df-label-info-tooltip-icon',
              sizeApplied === 'sm' && 'df-label-info-tooltip-icon-sm',
              sizeApplied === 'lg' && 'df-label-info-tooltip-icon-lg'
            )}
            aria-label={infoAriaLabel}
          >
            <DfIcon icon={circleInfo} />
          </span>
        </DfTooltip>
      )}
    </div>
  );
}

/** Helper text of a form control. */
export function DfHint({ id, className, children, ...rest }: DfHintProps) {
  const generatedId = useId();
  return (
    <div {...rest} id={id ?? generatedId} className={clsx('df-hint', className)}>
      {children}
    </div>
  );
}

/** Error message of a form control. */
export function DfError({ id, className, children, ...rest }: DfErrorProps) {
  const generatedId = useId();
  return (
    <div {...rest} id={id ?? generatedId} className={clsx('df-error', className)}>
      <DfIcon className="df-error-icon" icon={circleMinus} />
      {children}
    </div>
  );
}

/**
 * Connects a control to its enclosing `DfFormField`. Used by DF controls (input, checkbox, toggle...)
 * and by custom controls. Works outside a `DfFormField` with the given options only.
 */
export function useDfFormFieldControl(options: DfFormFieldControlOptions = {}): DfFormFieldControlState {
  const field = use(DfFormFieldContext);
  const generatedId = useId();
  const id = options.id ?? field?.controlId ?? generatedId;
  const labelAssociation = options.labelAssociation ?? 'for';
  const required = options.required ?? field?.required ?? false;
  const invalid = options.invalid ?? field?.invalid ?? false;
  const size = options.size ?? field?.size ?? 'md';
  const describedBy = [options['aria-describedby'], field?.describedBy].filter(Boolean).join(' ') || undefined;
  const setControl = field?.setControl;

  useLayoutEffect(() => {
    if (!setControl) {
      return;
    }
    setControl({ id, labelAssociation, required, size });
    return () => setControl(undefined);
  }, [setControl, id, labelAssociation, required, size]);

  return {
    id,
    labelId: field?.labelId,
    required,
    invalid,
    size,
    'aria-describedby': describedBy
  };
}
