import clsx from 'clsx';
import type { DfButtonAppearance, DfButtonSize, DfButtonVariant } from './button';

export function buttonClasses({
  variant,
  appearance,
  size,
  transparent,
  mirror,
  iconOnly,
  hasIcon
}: {
  variant: DfButtonVariant;
  appearance: DfButtonAppearance;
  size: DfButtonSize;
  transparent?: boolean;
  mirror: boolean;
  iconOnly?: boolean;
  hasIcon?: boolean;
}): string {
  return clsx('df-btn', `df-btn-${appearance}`, `df-btn-${variant}`, {
    'df-btn-transparent': transparent && appearance !== 'solid',
    'df-btn-mirror': mirror,
    'df-btn-sm': size === 'sm',
    'df-btn-lg': size === 'lg',
    'df-btn-icononly': iconOnly,
    'df-icon': iconOnly,
    'df-icon-svg': iconOnly && hasIcon
  });
}
