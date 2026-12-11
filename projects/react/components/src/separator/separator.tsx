import type { ComponentPropsWithRef } from 'react';
import clsx from 'clsx';
import './separator.scss';

/** Orientation of a `DfSeparator`. */
export type DfSeparatorOrientation = 'horizontal' | 'vertical';

export interface DfSeparatorProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'dangerouslySetInnerHTML' | 'role' | 'aria-orientation'
> {
  /**
   * Separator orientation.
   *
   * @defaultValue `'horizontal'`
   */
  orientation?: DfSeparatorOrientation;
}

/**
 * Visual separator between two regions of content.
 */
export function DfSeparator({ orientation = 'horizontal', className, ...props }: DfSeparatorProps) {
  return (
    <div
      {...props}
      role="separator"
      aria-orientation={orientation}
      className={clsx('df-separator', `df-separator-${orientation}`, className)}
    />
  );
}
