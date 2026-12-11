import type { ComponentPropsWithRef, ReactElement, SVGProps } from 'react';
import clsx from 'clsx';
import { normalizeIconSvg } from './icon-svg';
import './icon.scss';

export interface DfIconProps extends Omit<ComponentPropsWithRef<'span'>, 'children' | 'dangerouslySetInnerHTML'> {
  /** A decorative SVG element. Omit this property when using icon font classes. */
  icon?: ReactElement<SVGProps<SVGSVGElement>, 'svg'>;
}

/** Renders a decorative font icon or SVG with the shared DF icon styles. */
export function DfIcon({ icon, className, ...props }: DfIconProps) {
  return (
    <span {...props} className={clsx('df-icon', icon && 'df-icon-svg', className)} aria-hidden="true">
      {icon && normalizeIconSvg(icon)}
    </span>
  );
}
