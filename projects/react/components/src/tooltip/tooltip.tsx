import {
  cloneElement,
  createElement,
  useCallback,
  useState,
  useRef,
  type Ref,
  type ReactElement,
  type ReactNode
} from 'react';
import { createPortal } from 'react-dom';
import { createTooltip, type TooltipProps } from '@design-factory/core/components/tooltip';
import { resolveOverlayContainer } from '@design-factory/core/services/overlayContainer';
import { useDirective, useMergedRefs, useWidget } from '../utils/use-widget';
import { useDfTooltipConfig } from './tooltip.config';
import type { DfTooltipConfig } from './tooltip.config';
import './tooltip.scss';

/**
 * Placement of the tooltip, or a shortcut. Same values as the `@design-factory/core` `TooltipPlacement`.
 * `start` and `end` follow the text direction.
 *
 * - `'auto'` expands to `'vertical horizontal'`
 * - `'vertical'` expands to `'top top-start top-end bottom bottom-start bottom-end'`
 * - `'horizontal'` expands to `'end end-end end-start start start-end start-start'`
 */
export type DfTooltipPlacement =
  | 'auto'
  | 'vertical'
  | 'horizontal'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'top-start'
  | 'top-end'
  | 'bottom-start'
  | 'bottom-end'
  | 'left-start'
  | 'left-end'
  | 'right-start'
  | 'right-end'
  | 'start'
  | 'end'
  | 'start-start'
  | 'start-end'
  | 'end-start'
  | 'end-end';

/**
 * Placements in order of preference: an array or a space-separated string. The first placement that fits the viewport
 * is used.
 */
export type DfTooltipPlacementArray = readonly DfTooltipPlacement[] | `${DfTooltipPlacement}${string}`;

/** Size of the tooltip. */
export type DfTooltipSize = 'sm' | 'md' | 'lg';

/** Props shared by `DfTooltip` and `DfOverflowTooltip`. */
export interface DfTooltipCommonProps extends Pick<DfTooltipConfig, 'animated'> {
  /**
   * Size of the tooltip.
   * @defaultValue `'md'`
   */
  size?: DfTooltipSize;
  /**
   * Placements in order of preference. The first placement that fits the viewport is used.
   * @defaultValue `'auto'`
   */
  placement?: DfTooltipPlacementArray;
}

export interface DfTooltipProps extends DfTooltipCommonProps {
  /**
   * Text of the tooltip. No tooltip is shown when it is empty, `null` or `undefined`.
   */
  content: string | null | undefined;
  /**
   * When `true`, the tooltip is not shown, even if the trigger is hovered, focused or long-pressed.
   * @defaultValue `false`
   */
  disabled?: boolean;
  /**
   * The trigger: one focusable element that accepts a `ref`, for example a `button` or a `DfButton`.
   * `DfTooltip` renders no wrapper element.
   */
  children: ReactElement;
}

/**
 * Attaches a tooltip to its child element.
 *
 * The tooltip is shown when the trigger is hovered, receives keyboard focus or is long-pressed. It is hidden when the
 * mouse leaves, the trigger loses focus or the user presses `Escape`. The tooltip is rendered in `document.body`, or in
 * the closest open `dialog`, and positioned next to the trigger.
 */
export function DfTooltip({
  children,
  content,
  size = 'md',
  placement = 'auto',
  disabled = false,
  animated
}: DfTooltipProps): ReactNode {
  const config = useDfTooltipConfig({ animated });
  const props = {
    content: content ?? null,
    size,
    placement: placement as unknown as TooltipProps['placement'],
    disabled,
    animated: config.animated
  };
  const [widget] = useState(() => createTooltip({ props }));
  const state = useWidget(() => widget, props);
  const trigger = useRef<HTMLElement | null>(null);
  const referenceRef = useDirective(widget.directives.referenceDirective, undefined);
  const windowDirective = useCallback(
    (node: HTMLElement, size: DfTooltipSize) => {
      const floating = widget.directives.floatingDirective(node, undefined);
      const update = (size: DfTooltipSize) => {
        node.classList.toggle('df-tooltip-sm', size === 'sm');
        node.classList.toggle('df-tooltip-lg', size === 'lg');
      };
      update(size);
      return { update, destroy: () => floating?.destroy?.() };
    },
    [widget]
  );
  const floatingRef = useDirective(windowDirective, state.size);
  const directiveRef = useMergedRefs<HTMLElement>(trigger, referenceRef);
  const child = children as ReactElement<{ ref?: Ref<HTMLElement> }>;
  const ref = useMergedRefs(child.props.ref, directiveRef);
  return (
    <>
      {cloneElement(child, { ref })}
      {!state.hidden && trigger.current && typeof document !== 'undefined'
        ? createPortal(
            createElement(
              'df-tooltip-window',
              {
                ref: floatingRef,
                className: 'df-tooltip-window'
              },
              state.content
            ),
            resolveOverlayContainer(trigger.current, document.body)
          )
        : null}
    </>
  );
}
