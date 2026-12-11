import { useState, type ComponentPropsWithRef, type ReactNode } from 'react';
import clsx from 'clsx';
import { createRating, type RatingDirectives } from '@design-factory/core/components/rating';
import { useDfFormFieldControl } from '../form-field/form-field';
import { DfIcon } from '../icon/icon';
import { star, starSolid } from '../icon/component-icons.gen';
import { useDirective, useMergedRefs, useWidget } from '../utils/use-widget';
import { useDfRatingConfig } from './rating.config';
import './rating.scss';

/** Size of the rating and its associated label. */
export type DfRatingSize = 'sm' | 'md' | 'lg';

/**
 * Props of `DfRating`.
 *
 * Native `div` attributes and `ref` are forwarded to the root `<div role="slider" class="df-rating">`.
 * `aria-label` defaults to the configured label, then `'Rating'`. `aria-labelledby` defaults to the `DfFormField`
 * label id. `tabIndex` defaults to `0`; disabled ratings use `-1`. Use `onBlur` to mark the control as touched.
 */
export interface DfRatingProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'defaultValue' | 'onChange' | 'children' | 'role'
> {
  /** Controlled value. `null` is no rating. Decimal values render partially filled stars. */
  value?: number | null;
  /**
   * Initial value when uncontrolled.
   *
   * @defaultValue `null`
   */
  defaultValue?: number | null;
  /** Called on a user click or keyboard change. Clearing the rating reports `null`. */
  onValueChange?: (value: number | null) => void;
  /**
   * Maximum rating. Normalized to a non-negative integer.
   *
   * @defaultValue `5`
   */
  max?: number;
  /**
   * Shows the committed value before the stars. Hover preview does not change this text.
   *
   * @defaultValue `false`
   */
  showValue?: boolean;
  /**
   * Prevents user changes without removing the rating from the tab order.
   *
   * @defaultValue `false`
   */
  readOnly?: boolean;
  /**
   * Prevents user changes and forces `tabIndex` to `-1`.
   *
   * @defaultValue `false`
   */
  disabled?: boolean;
  /**
   * Clicking the selected star clears the rating to `null`.
   *
   * @defaultValue `false`
   */
  resettable?: boolean;
  /**
   * Size of the rating. When not set, the `DfFormField` size is used.
   *
   * @defaultValue `'md'`
   */
  size?: DfRatingSize;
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
  /**
   * Formats the exposed value, including hover preview, and maximum for `aria-valuetext`.
   * Uses the configured formatter when not set, then defaults to `${value} out of ${max}`.
   */
  ariaValueText?: (value: number, max: number) => string;
  /** Called with the previewed star value when the pointer enters a star on an interactive rating. */
  onHover?: (value: number) => void;
  /** Called with the last previewed value, or committed value without a preview, when the pointer leaves. */
  onLeave?: (value: number) => void;
}

/** Displays or selects a rating with stars. */
export function DfRating({
  value,
  defaultValue = null,
  onValueChange,
  max = 5,
  showValue = false,
  readOnly = false,
  disabled = false,
  resettable = false,
  size,
  invalid,
  required,
  ariaValueText,
  onHover,
  onLeave,
  id,
  tabIndex = 0,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  ref,
  ...rest
}: DfRatingProps): ReactNode {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const control = useDfFormFieldControl({
    id,
    size,
    invalid,
    required,
    'aria-describedby': ariaDescribedBy,
    labelAssociation: 'aria-labelledby'
  });
  const config = useDfRatingConfig({ ariaLabel, ariaValueText });
  const props = {
    value: (value === undefined ? uncontrolledValue : value) ?? 0,
    max,
    readonly: readOnly,
    disabled,
    resettable,
    tabindex: tabIndex,
    ariaLabel: config.ariaLabel,
    ariaLabelledBy: ariaLabelledBy ?? control.labelId ?? '',
    ariaValueText: config.ariaValueText,
    className: clsx(
      'df-rating',
      control.size === 'sm' && 'df-rating-sm',
      control.size === 'lg' && 'df-rating-lg',
      control.invalid && 'df-rating-invalid',
      className
    ),
    onValueChange: (nextValue: number) => {
      const next = nextValue || null;
      if (value === undefined) setUncontrolledValue(next);
      onValueChange?.(next);
    },
    onHover: (preview: number) => onHover?.(preview),
    onLeave: (preview: number) => onLeave?.(preview)
  };
  const [widget] = useState(() => createRating({ props }));
  const state = useWidget(() => widget, props);
  const containerRef = useDirective(widget.directives.containerDirective, undefined);
  const rootRef = useMergedRefs<HTMLDivElement>(ref, containerRef);

  return (
    <div
      {...rest}
      ref={rootRef}
      id={control.id}
      className={props.className}
      role="slider"
      tabIndex={state.tabindex}
      aria-valuemin={0}
      aria-valuemax={state.max}
      aria-valuenow={state.visibleValue}
      aria-valuetext={state.ariaValueText}
      aria-label={state.ariaLabel}
      aria-labelledby={state.ariaLabelledBy || undefined}
      aria-readonly={state.readonly && !state.disabled ? true : undefined}
      aria-disabled={state.disabled || undefined}
      aria-required={control.required || undefined}
      aria-invalid={control.invalid || undefined}
      aria-describedby={control['aria-describedby']}
    >
      {showValue && <span className="df-rating-value">{state.value}</span>}
      {state.stars.map((fill, index) => (
        <RatingStar key={index} fill={fill} index={index} directive={widget.directives.starDirective} />
      ))}
    </div>
  );
}

interface RatingStarProps {
  fill: number;
  index: number;
  directive: RatingDirectives['starDirective'];
}

function RatingStar({ fill, index, directive }: RatingStarProps) {
  const ref = useDirective(directive, index);
  return (
    <span className="df-rating-star" ref={ref}>
      <DfIcon className="df-rating-star-icon" icon={star} />
      <DfIcon className="df-rating-star-icon-filled" icon={starSolid} style={{ width: `${fill}%` }} />
    </span>
  );
}
