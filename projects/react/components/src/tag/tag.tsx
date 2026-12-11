import type { ComponentPropsWithRef, ReactNode } from 'react';
import { useRef } from 'react';
import clsx from 'clsx';
import type { DfBadgeSize, DfBadgeType } from '../badge/badge';
import { DfIcon } from '../icon/icon';
import { xmark } from '../icon/component-icons.gen';
import './tag.scss';

/** Semantic types supported by DF tags. */
export type DfTagType = DfBadgeType;

/** Sizes supported by DF tags. */
export type DfTagSize = Exclude<DfBadgeSize, 'sm'>;

/** Visual appearances supported by DF tags. */
export type DfTagAppearance = 'soft' | 'outline';

/** Shared visual properties for DF tag elements. */
interface DfTagVisualProps {
  /**
   * Semantic type of the tag.
   *
   * @defaultValue `'info'`
   */
  type?: DfTagType;
  /**
   * Tag size.
   *
   * @defaultValue `'md'`
   */
  size?: DfTagSize;
  /**
   * Visual appearance of the tag.
   *
   * @defaultValue `'soft'`
   */
  appearance?: DfTagAppearance;
}

export interface DfTagProps
  extends
    DfTagVisualProps,
    Omit<ComponentPropsWithRef<'span'>, 'role' | 'tabIndex' | 'aria-label' | 'aria-disabled' | 'aria-keyshortcuts'> {
  /**
   * Accessible name of the tag, announced by screen readers when it receives focus.
   * It should describe the available keyboard actions (for example "Warning. Press Delete to remove").
   */
  'aria-label': string;
  /**
   * Whether the tag is disabled (not focusable, close control inactive).
   *
   * @defaultValue `false`
   */
  disabled?: boolean;
  /**
   * Called when the close control is activated or when `Delete`/`Backspace` is pressed on the focused tag.
   * The parent owns removal.
   */
  onCloseRequested?: () => void;
}

/**
 * Primary activation uses the inherited native `onClick`: a pointer click on the action or `Enter`/`Space`
 * on the focused host. It is not called when disabled.
 */
export interface DfTagButtonProps
  extends DfTagVisualProps, Omit<ComponentPropsWithRef<'span'>, 'role' | 'tabIndex' | 'aria-label' | 'aria-disabled'> {
  /**
   * Accessible name of the tag button, announced by screen readers when it receives focus.
   * It should describe the available keyboard action (for example "Success. Press Enter to select").
   */
  'aria-label': string;
  /**
   * Whether the primary action is disabled.
   *
   * @defaultValue `false`
   */
  disabled?: boolean;
}

function visualClasses({ type = 'info', size = 'md', appearance = 'soft' }: DfTagVisualProps) {
  return clsx(`df-tag-${type}`, size === 'lg' && 'df-tag-lg', `df-tag-${appearance}`);
}

/** Passive label with a pointer-only close control. */
export function DfTag({
  type,
  size,
  appearance,
  disabled = false,
  onCloseRequested,
  onKeyDown,
  onFocus,
  className,
  children,
  ...props
}: DfTagProps): ReactNode {
  return (
    <span
      {...props}
      className={clsx('df-tag', visualClasses({ type, size, appearance }), className)}
      role="group"
      tabIndex={disabled ? undefined : 0}
      aria-disabled={disabled || undefined}
      aria-keyshortcuts="Delete Backspace"
      onKeyDown={(event) => {
        if (
          !disabled &&
          event.target === event.currentTarget &&
          (event.key === 'Delete' || event.key === 'Backspace')
        ) {
          event.preventDefault();
          onCloseRequested?.();
        }
        onKeyDown?.(event);
      }}
      onFocus={(event) => {
        if (event.target !== event.currentTarget) event.currentTarget.focus();
        onFocus?.(event);
      }}
    >
      <span className="df-tag-label">{children}</span>
      <span
        className="df-tag-close"
        aria-hidden="true"
        onClick={(event) => {
          event.stopPropagation();
          if (!disabled) {
            event.currentTarget.parentElement?.focus();
            onCloseRequested?.();
          }
        }}
      >
        <DfIcon icon={xmark} className="df-tag-close-icon" />
      </span>
    </span>
  );
}

/** Clickable tag button. */
export function DfTagButton({
  type,
  size,
  appearance,
  disabled = false,
  onKeyDown,
  onFocus,
  onClickCapture,
  className,
  children,
  ...props
}: DfTagButtonProps): ReactNode {
  const actionRef = useRef<HTMLSpanElement>(null);
  return (
    <span
      {...props}
      className={clsx('df-tag-button', visualClasses({ type, size, appearance }), className)}
      role="button"
      tabIndex={disabled ? undefined : 0}
      aria-disabled={disabled || undefined}
      onClickCapture={(event) => {
        if (disabled || event.target === event.currentTarget) {
          event.stopPropagation();
          return;
        }
        event.currentTarget.focus();
        onClickCapture?.(event);
      }}
      onKeyDown={(event) => {
        if (!disabled && event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          actionRef.current?.click();
        }
        onKeyDown?.(event);
      }}
      onFocus={(event) => {
        if (event.target !== event.currentTarget) event.currentTarget.focus();
        onFocus?.(event);
      }}
    >
      <span className="df-tag-action" aria-hidden="true" ref={actionRef}>
        {children}
      </span>
    </span>
  );
}
