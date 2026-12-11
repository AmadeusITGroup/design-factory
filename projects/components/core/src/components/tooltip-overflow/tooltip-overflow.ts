import { asWritable, computed, derived } from '@amadeus-it-group/tansu';
import { createResizeObserver } from '../../services/resizeObserver';
import type { ConfigValidator, Directive, PropsConfig, Widget, WidgetFactory } from '../../types';
import { createBrowserStoreDirective, mergeDirectives } from '../../utils/directive';
import { noop } from '../../utils/func';
import { stateStores, writablesForProps } from '../../utils/stores';
import { createWidgetFactory } from '../../utils/widget';
import { createTypeEnum, typeBoolean, typeString, typeStringOrNull } from '../../utils/writables';
import {
  defaultPlacement,
  TooltipCommonPropsAndState,
  tooltipPlacementValidator,
  TooltipSize
} from '../tooltip/tooltip';

export interface OverflowTooltipCommonPropsAndState extends Omit<TooltipCommonPropsAndState, 'disabled'> {
  /**
   * Text content to be displayed inside the tooltip.
   * When empty, defaults to the element's textContent.
   */
  content: string | null;

  /**
   * Aria label for the tooltip ellipsis icon.
   */
  iconAriaLabel: string;
}

export interface OverflowTooltipState extends OverflowTooltipCommonPropsAndState {
  /**
   * Whether the element is currently overflowing.
   */
  overflowing: boolean;
}

export interface OverflowTooltipProps extends OverflowTooltipCommonPropsAndState {}

export interface OverflowTooltipDirectives {
  /**
   * Directive to apply to the reference element.
   */
  referenceDirective: Directive;
}

export type OverflowTooltipWidget = Widget<
  OverflowTooltipProps,
  OverflowTooltipState,
  Record<string, never>,
  OverflowTooltipDirectives
>;

const defaultOverflowTooltipConfig: OverflowTooltipProps = {
  animated: true,
  content: '',
  placement: defaultPlacement,
  size: 'md',
  iconAriaLabel: 'Show full text'
};

const overflowTooltipConfigValidator: ConfigValidator<OverflowTooltipProps> = {
  animated: typeBoolean,
  content: typeStringOrNull,
  placement: tooltipPlacementValidator,
  size: createTypeEnum<TooltipSize>(['sm', 'md', 'lg']),
  iconAriaLabel: typeString
};

/**
 * Create a OverflowTooltipWidget with given config props
 * @param config - an optional overflow-tooltip config
 * @returns a OverflowTooltipWidget
 */
export const createOverflowTooltip: WidgetFactory<OverflowTooltipWidget> = createWidgetFactory(
  'tooltip', // reuses the same config as the tooltip widget
  (config?: PropsConfig<OverflowTooltipProps>): OverflowTooltipWidget => {
    const [{ content$, ...stateProps }, patch] = writablesForProps(
      defaultOverflowTooltipConfig,
      config,
      overflowTooltipConfigValidator
    );

    // Capture the DOM element
    const { directive: elementDirective, element$ } = createBrowserStoreDirective();

    // Track text content changes with MutationObserver
    const textContent$ = derived(
      element$,
      (el, set) => {
        if (!el) {
          set('');
          return noop;
        }
        set(el.textContent?.trim() ?? '');
        const observer = new MutationObserver(() => set(el.textContent?.trim() ?? ''));
        observer.observe(el, { childList: true, characterData: true, subtree: true });
        return () => observer.disconnect();
      },
      ''
    );

    // Track element dimensions with ResizeObserver
    const { directive: resizeDirective, dimensions$ } = createResizeObserver();

    // Compute overflow state
    const overflowing$ = computed(() => {
      dimensions$(); // subscribe to trigger re-evaluation on resize
      textContent$(); // subscribe to trigger re-evaluation on text change
      const el = element$();
      if (!el) {
        return false;
      }
      return el.offsetWidth < el.scrollWidth;
    });

    const resolvedContent$ = asWritable(
      computed(() => content$() || textContent$()),
      content$.set
    );

    // Host element: capture element and track resize
    const referenceDirective = mergeDirectives(elementDirective, resizeDirective);

    return {
      ...stateStores({
        ...stateProps,
        content$: resolvedContent$,
        overflowing$
      }),
      patch,
      api: {},
      directives: {
        referenceDirective
      }
    };
  }
);
