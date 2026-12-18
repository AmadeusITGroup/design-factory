import { cloneElement, useState, type ComponentPropsWithRef, type ReactElement, type ReactNode } from 'react';
import clsx from 'clsx';
import { createOverflowTooltip, type OverflowTooltipProps } from '@design-factory/core/components/tooltip-overflow';
import { DfIcon, circleEllipsis } from '../../icon';
import { useDirective, useMergedRefs, useWidget } from '../../utils/use-widget';
import { DfTooltip } from '../tooltip';
import { useDfTooltipConfig } from '../tooltip.config';
import type { DfTooltipCommonProps, DfTooltipPlacementArray } from '../tooltip';
import type { DfTooltipConfig } from '../tooltip.config';
import './overflow-tooltip.scss';

/** Element that `DfOverflowTooltip` renders instead of its default `div`. */
export type DfOverflowTooltipRender =
  ReactElement | ((props: Omit<ComponentPropsWithRef<'div'>, 'content'>) => ReactElement);

export interface DfOverflowTooltipProps
  extends DfTooltipCommonProps, DfTooltipConfig, Omit<ComponentPropsWithRef<'div'>, 'content'> {
  /**
   * Text of the tooltip. When empty, the text content of `children` is used.
   */
  content?: string | null;
  /**
   * Element to render instead of the default `div`, for example `<p />`. The element receives the `className`, the
   * other native attributes and the `ref`. Its own children are replaced.
   */
  render?: DfOverflowTooltipRender;
  /** Text that can overflow. */
  children?: ReactNode;
}

/**
 * Shows the text on one line. When the text overflows, an icon is shown after the text, with a tooltip that shows the
 * full text.
 */
export function DfOverflowTooltip({
  children,
  content,
  render,
  size = 'md',
  placement = 'auto',
  animated,
  iconAriaLabel,
  className,
  style,
  ref,
  ...nativeProps
}: DfOverflowTooltipProps): ReactNode {
  const config = useDfTooltipConfig({ animated, iconAriaLabel });
  const props = {
    ...config,
    content: content ?? null,
    size,
    placement: placement as unknown as OverflowTooltipProps['placement']
  };
  const [widget] = useState(() => createOverflowTooltip({ props }));
  const state = useWidget(() => widget, props);
  const referenceRef = useDirective(widget.directives.referenceDirective, undefined);
  const element = typeof render === 'object' ? (render as ReactElement<ComponentPropsWithRef<'div'>>) : undefined;
  const mergedRef = useMergedRefs(element?.props.ref, ref);
  const inner = (
    <>
      <span
        className={clsx('df-tooltip-overflow-content', { 'df-tooltip-overflow-overflowing': state.overflowing })}
        ref={referenceRef}
      >
        {children}
      </span>
      {state.overflowing && (
        <DfTooltip
          content={state.content}
          size={state.size}
          placement={state.placement as DfTooltipPlacementArray}
          animated={state.animated}
        >
          <span role="button" tabIndex={0} className="df-tooltip-overflow-icon" aria-label={state.iconAriaLabel}>
            <DfIcon icon={circleEllipsis} />
          </span>
        </DfTooltip>
      )}
    </>
  );
  const domProps: ComponentPropsWithRef<'div'> = {
    ...element?.props,
    ...nativeProps,
    className: clsx('df-tooltip-overflow', element?.props.className, className),
    style: { ...element?.props.style, ...style },
    ref: mergedRef,
    children: inner
  };
  for (const key of Object.keys(nativeProps) as (keyof typeof nativeProps)[]) {
    const first = nativeProps[key];
    const second = element?.props[key];
    if (key.startsWith('on') && typeof first === 'function' && typeof second === 'function') {
      Object.assign(domProps, {
        [key]: (...args: unknown[]) => {
          (first as (...args: unknown[]) => void)(...args);
          (second as (...args: unknown[]) => void)(...args);
        }
      });
    }
  }
  if (typeof render === 'function') return render(domProps);
  if (element) return cloneElement(element, domProps);
  return <div {...domProps} />;
}
