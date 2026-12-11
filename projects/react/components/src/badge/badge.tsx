import type { ComponentPropsWithRef, ReactNode } from 'react';
import clsx from 'clsx';
import './badge.scss';

/** Semantic types supported by DF badges. */
export type DfBadgeType =
  'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'tip' | 'chromatic1' | 'chromatic2' | 'white';

/** Sizes supported by DF badges. */
export type DfBadgeSize = 'sm' | 'md' | 'lg';

/** Visual appearances supported by DF badges. */
export type DfBadgeAppearance = 'solid' | 'dot';

export interface DfBadgeProps extends ComponentPropsWithRef<'span'> {
  /**
   * Semantic type of the badge.
   *
   * @defaultValue `'info'`
   */
  type?: DfBadgeType;
  /**
   * Badge size.
   *
   * @defaultValue `'md'`
   */
  size?: DfBadgeSize;
  /**
   * Visual appearance of the badge. The dot is decorative; projected content remains its accessible name.
   *
   * @defaultValue `'solid'`
   */
  appearance?: DfBadgeAppearance;
}

/** Read-only label for status, notification, or supplementary information. */
export function DfBadge({
  type = 'info',
  size = 'md',
  appearance = 'solid',
  className,
  children,
  ...props
}: DfBadgeProps): ReactNode {
  return (
    <span
      {...props}
      className={clsx(
        'df-badge',
        `df-badge-${type}`,
        size !== 'md' && `df-badge-${size}`,
        `df-badge-${appearance}`,
        className
      )}
    >
      {appearance === 'dot' && <span className="df-badge-dot-indicator" aria-hidden="true" />}
      {children}
    </span>
  );
}
