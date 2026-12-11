import {
  cloneElement,
  Children,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type ReactElement,
  type ReactNode,
  type SVGProps
} from 'react';
import clsx from 'clsx';
import {
  chevronDown,
  chevronUp,
  circleCheckSolid,
  circleInfoSolid,
  lightbulbSolid,
  octagonXmarkSolid,
  triangleExclamationSolid,
  xmark
} from '../icon/component-icons.gen';
import { DfButton, DfIconButton } from '../button/button';
import { DfIcon } from '../icon/icon';
import { useCollapse } from '../utils/use-collapse';
import { whenTransitionsEnd } from '../utils/transitions';
import { useDfAlertConfig, type DfAlertConfig } from './alert.config';
import './alert.scss';

/** Size of the alert text, paddings and buttons. */
export type DfAlertSize = 'sm' | 'md' | 'lg';

/** Semantic type of the alert. It sets the color, the icon and the ARIA role. */
export type DfAlertType = 'success' | 'info' | 'warning' | 'danger' | 'tip';

/** `banner` removes the border radius and the side borders, for page-level messages. */
export type DfAlertAppearance = 'default' | 'banner';

export interface DfAlertProps extends DfAlertConfig, Omit<ComponentPropsWithRef<'div'>, 'role' | 'title'> {
  /**
   * Concise main message. Use short text. A fragment with inline markup is accepted.
   */
  title: ReactNode;
  /**
   * Optional rich details shown below the title.
   */
  children?: ReactNode;
  /**
   * Semantic type. `warning` and `danger` use the `alert` role. `success`, `info` and `tip` use the `status` role.
   * @defaultValue `'warning'`
   */
  type?: DfAlertType;
  /** @defaultValue `'default'` */
  appearance?: DfAlertAppearance;
  /** @defaultValue `'md'` */
  size?: DfAlertSize;
  /**
   * Show a close button.
   * @defaultValue `false`
   */
  dismissible?: boolean;
  /**
   * Show a button that expands and collapses the details. Without it, the details are always visible.
   * @defaultValue `false`
   */
  expandable?: boolean;
  /** Controlled expanded state of the details. Use it with `onExpandedChange`. */
  expanded?: boolean;
  /**
   * Initial expanded state of the details when `expanded` is not set.
   * @defaultValue `false`
   */
  defaultExpanded?: boolean;
  /** Called when the user expands or collapses the details. */
  onExpandedChange?: (expanded: boolean) => void;
  /** Called after the close transition ends and the alert DOM is removed. */
  onClosed?: () => void;
}

function withFit(icon: ReactElement<SVGProps<SVGSVGElement>, 'svg'>) {
  return cloneElement(icon, { ...({ fit: '' } as SVGProps<SVGSVGElement>) }) as ReactElement<
    SVGProps<SVGSVGElement>,
    'svg'
  >;
}

/** Shows a concise title with optional details, an expand button and a close button. */
export function DfAlert({
  animated,
  ariaCloseButtonLabel,
  appearance = 'default',
  children,
  className,
  collapseLabel,
  defaultExpanded = false,
  dismissible = false,
  expandLabel,
  expandable = false,
  expanded,
  onClosed,
  onExpandedChange,
  ref,
  size = 'md',
  title,
  type = 'warning',
  ...rest
}: DfAlertProps) {
  const {
    animated: resolvedAnimated,
    ariaCloseButtonLabel: resolvedAriaCloseButtonLabel,
    expandLabel: resolvedExpandLabel,
    collapseLabel: resolvedCollapseLabel
  } = useDfAlertConfig({ animated, ariaCloseButtonLabel, expandLabel, collapseLabel });
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const isControlled = expanded !== undefined;
  const isExpanded = isControlled ? expanded : internalExpanded;
  const hasDetails = Children.toArray(children).length > 0;
  const detailsId = useId();
  const detailsTransition = useCollapse<HTMLDivElement>(expandable ? isExpanded : true, resolvedAnimated);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [closing, setClosing] = useState(false);
  const [closed, setClosed] = useState(false);
  const closeTriggered = useRef(false);
  const closedCallbackCalled = useRef(false);
  const setRootRef = useCallback(
    (element: HTMLDivElement | null) => {
      rootRef.current = element;
      if (typeof ref === 'function') {
        ref(element);
      } else if (ref) {
        ref.current = element;
      }
    },
    [ref]
  );

  useLayoutEffect(() => {
    if (!closing) {
      return;
    }
    const element = rootRef.current;
    if (!element) {
      return;
    }
    return whenTransitionsEnd(element, 'opacity', () => setClosed(true));
  }, [closing]);

  useEffect(() => {
    if (closed && !closedCallbackCalled.current) {
      closedCallbackCalled.current = true;
      onClosed?.();
    }
  }, [closed, onClosed]);

  const toggleExpanded = () => {
    const nextExpanded = !isExpanded;
    if (!isControlled) {
      setInternalExpanded(nextExpanded);
    }
    onExpandedChange?.(nextExpanded);
  };

  const close = () => {
    if (closeTriggered.current) {
      return;
    }
    closeTriggered.current = true;
    if (resolvedAnimated) {
      setClosing(true);
    } else {
      setClosed(true);
    }
  };

  if (closed) {
    return null;
  }

  const alertClassName = clsx(
    'df-alert',
    `df-alert-${type}`,
    appearance === 'banner' && 'df-alert-banner',
    dismissible && 'df-alert-dismissible',
    size === 'sm' && 'df-alert-sm',
    size === 'lg' && 'df-alert-lg',
    'df-fade',
    !closing && 'df-show',
    className
  );
  const role = type === 'warning' || type === 'danger' ? 'alert' : 'status';

  return (
    <div {...rest} ref={setRootRef} role={role} className={alertClassName}>
      <DfIcon
        className="df-alert-icon"
        icon={withFit(
          {
            success: circleCheckSolid,
            info: circleInfoSolid,
            warning: triangleExclamationSolid,
            danger: octagonXmarkSolid,
            tip: lightbulbSolid
          }[type]
        )}
      />
      <div className="df-alert-title">{title}</div>
      {((hasDetails && expandable) || dismissible) && (
        <div className="df-alert-actions">
          {hasDetails && expandable && (
            <DfButton
              appearance="text"
              transparent
              size={size}
              className="df-alert-collapse-button"
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              onClick={toggleExpanded}
            >
              {' '}
              {isExpanded ? resolvedCollapseLabel : resolvedExpandLabel}{' '}
              <DfIcon className="df-alert-collapse-icon" icon={withFit(isExpanded ? chevronUp : chevronDown)} />
            </DfButton>
          )}
          {dismissible && (
            <DfIconButton
              variant="neutral"
              appearance="text"
              transparent
              size={size}
              className="df-alert-close-button"
              icon={xmark}
              aria-label={resolvedAriaCloseButtonLabel}
              onClick={close}
            />
          )}
        </div>
      )}
      {hasDetails && (
        <div
          ref={detailsTransition.ref}
          id={detailsId}
          className={clsx('df-alert-details', detailsTransition.className)}
        >
          {children}
        </div>
      )}
    </div>
  );
}
