import { computed, readable } from '@amadeus-it-group/tansu';
import { fadeTransition } from '../../services/transitions/simpleClassTransition';
import { extendWidgetProps } from '../../services/extendWidget';
import type { ConfigValidator, Directive, PropsConfig, Widget, WidgetFactory } from '../../types';
import { createAttributesDirective } from '../../utils/directive';
import { stateStores } from '../../utils/stores';
import { createTypeEnum, typeBoolean, typeNumberInRangeFactory } from '../../utils/writables';
import type {
  CommonAlertApi,
  CommonAlertDirectives,
  CommonAlertProps,
  CommonAlertState,
  CommonAlertWidget
} from '../alert/common';
import { createCommonAlert, getCommonAlertDefaultConfig } from '../alert/common';
import { createWidgetFactory } from '../../utils/widget';

/** Available toast semantic types. */
export type ToastType = 'success' | 'info' | 'warning' | 'danger';
/** ARIA announcement urgency. */
export type ToastAriaLive = 'assertive' | 'polite';
/** ARIA role derived from announcement urgency. */
type ToastRole = 'alert' | 'status';

const toastAriaLiveByType: Record<ToastType, ToastAriaLive> = {
  success: 'polite',
  info: 'polite',
  warning: 'assertive',
  danger: 'assertive'
};

interface ToastExtraPropsAndState {
  /**
   * If `true` automatically hides the toast after the delay.
   * Defaults to `false`; a toast added to a `Toaster` without `autoHide` follows the toaster `duration` instead.
   */
  autoHide: boolean;
  /** Delay in milliseconds before hiding the toast. */
  delay: number;
  /** Semantic type that controls visual treatment and announcement urgency. */
  type: ToastType;
  /** Overrides the type-derived announcement urgency when provided. */
  ariaLive: ToastAriaLive | undefined;
}

interface ToastExtraState extends Omit<ToastExtraPropsAndState, 'ariaLive'> {
  /** Effective announcement urgency. */
  ariaLive: ToastAriaLive;
  /** Effective live-region role. */
  role: ToastRole;
}

interface ExtraDirectives {
  /** Directive that handles the autohide lifecycle of a standalone toast. */
  autoHideDirective: Directive;
  /** Directive that adds all necessary body attributes and pause handlers. */
  bodyDirective: Directive;
  /**
   * Directive that configures and handles the standard close button.
   *
   * @deprecated The closeButtonDirective was deprecated in 22.1, render the close button with an `aria-label` bound to `ariaCloseButtonLabel` and call `api.close()` on click instead
   */
  closeButtonDirective: Directive;
}

/** Represents the state of a toast component. The close button is left to the renderer, so `dismissible` is omitted. */
export interface ToastState extends Omit<CommonAlertState, 'dismissible'>, ToastExtraState {}

/** Represents the properties for a toast component. The close button is left to the renderer, so `dismissible` is omitted. */
export interface ToastProps extends Omit<CommonAlertProps, 'dismissible'>, ToastExtraPropsAndState {}

/** Represents the API for a toast component. */
export interface ToastApi extends CommonAlertApi {}

/** Interface representing the directives for a toast component. */
export interface ToastDirectives extends CommonAlertDirectives, ExtraDirectives {}

/** Represents a toast widget with specific properties, state, API, and directives. */
export type ToastWidget = Widget<ToastProps, ToastState, ToastApi, ToastDirectives>;

const toastDefaultConfig: ToastExtraPropsAndState = {
  autoHide: false,
  delay: 5000,
  type: 'info',
  ariaLive: undefined
};

const toastConfigValidator: ConfigValidator<ToastExtraPropsAndState> = {
  autoHide: typeBoolean,
  delay: typeNumberInRangeFactory(0, +Infinity, { strict: true }),
  type: createTypeEnum<ToastType>(['success', 'info', 'warning', 'danger']),
  ariaLive: createTypeEnum<ToastAriaLive | undefined>(['assertive', 'polite'])
};

const createExtendedToast = extendWidgetProps<CommonAlertWidget, ToastExtraPropsAndState, ExtraDirectives>(
  createCommonAlert,
  toastDefaultConfig,
  toastConfigValidator,
  {
    transition: fadeTransition
  }
);

/**
 * Retrieve a shallow copy of the default toast config.
 *
 * @returns the default toast config
 */
export function getToastDefaultConfig(): ToastProps {
  const { dismissible, ...commonAlertDefaultConfig } = getCommonAlertDefaultConfig();
  return {
    ...commonAlertDefaultConfig,
    ...toastDefaultConfig,
    transition: fadeTransition
  };
}

/**
 * Create a ToastWidget with given config props.
 *
 * @param config - an optional toast config
 * @returns a ToastWidget
 */
export const createToast: WidgetFactory<ToastWidget> = createWidgetFactory(
  'toast',
  (config?: PropsConfig<ToastProps>) => {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    let remainingDelay = 0;
    let startedAt = 0;
    let previousVisible: boolean | undefined;
    let previousAutoHide: boolean | undefined;
    let previousDelay: number | undefined;
    const pauseReasons = new Set<'focus' | 'pointer'>();

    const extendedAlert = createExtendedToast(config);
    const { ariaLive$: requestedAriaLive$, type$, dismissible$, ...extendedAlertStores } = extendedAlert.stores;
    const ariaLive$ = computed(() => requestedAriaLive$() ?? toastAriaLiveByType[type$()]);
    const role$ = computed<ToastRole>(() => (ariaLive$() === 'assertive' ? 'alert' : 'status'));

    const clearTimer = () => {
      if (timeout != null) {
        clearTimeout(timeout);
        timeout = undefined;
      }
    };

    const scheduleTimer = () => {
      clearTimer();
      if (
        !extendedAlert.stores.autoHide$() ||
        !extendedAlert.stores.visible$() ||
        pauseReasons.size > 0 ||
        remainingDelay <= 0
      ) {
        return;
      }

      startedAt = Date.now();
      timeout = setTimeout(() => {
        timeout = undefined;
        remainingDelay = 0;
        void extendedAlert.api.close();
      }, remainingDelay);
    };

    const restartTimer = () => {
      remainingDelay = extendedAlert.stores.delay$();
      scheduleTimer();
    };

    const pauseTimer = (reason: 'focus' | 'pointer') => {
      if (pauseReasons.has(reason)) {
        return;
      }
      pauseReasons.add(reason);
      if (timeout != null) {
        remainingDelay = Math.max(0, remainingDelay - (Date.now() - startedAt));
        clearTimer();
      }
    };

    const resumeTimer = (reason: 'focus' | 'pointer') => {
      if (!pauseReasons.delete(reason) || pauseReasons.size > 0) {
        return;
      }
      scheduleTimer();
    };

    const autoHideInputs$ = computed(() => ({
      visible: extendedAlert.stores.visible$(),
      autoHide: extendedAlert.stores.autoHide$(),
      delay: extendedAlert.stores.delay$()
    }));

    const syncTimer = ({ visible, autoHide, delay }: { visible: boolean; autoHide: boolean; delay: number }) => {
      const restartRequired =
        previousVisible === undefined ||
        previousVisible !== visible ||
        previousAutoHide !== autoHide ||
        previousDelay !== delay;

      previousVisible = visible;
      previousAutoHide = autoHide;
      previousDelay = delay;

      if (!visible || !autoHide) {
        clearTimer();
        // A hidden toast cannot be hovered or focused, and its element may be removed before
        // pointerleave/focusout fire, so stale pause reasons must not carry over to the next opening.
        if (!visible) {
          pauseReasons.clear();
        }
      } else if (restartRequired) {
        restartTimer();
      }
    };

    const autoHideDirective: Directive = () => {
      // subscribe() calls syncTimer immediately, so every attachment evaluates the current state.
      const unsubscribe = autoHideInputs$.subscribe(syncTimer);
      return {
        destroy: () => {
          clearTimer();
          unsubscribe();
          // The element is gone, so no pointerleave/focusout can resume the timer. Reset the tracked
          // values too, so attaching the directive again starts a fresh timer.
          pauseReasons.clear();
          previousVisible = undefined;
          previousAutoHide = undefined;
          previousDelay = undefined;
        }
      };
    };

    const bodyDirective = createAttributesDirective(() => ({
      attributes: {
        role: role$,
        'aria-live': ariaLive$,
        'aria-atomic': readable('true'),
        class: computed(() => extendedAlert.stores.className$())
      },
      events: {
        pointerenter: () => pauseTimer('pointer'),
        pointerleave: () => resumeTimer('pointer'),
        focusin: () => pauseTimer('focus'),
        // When focus moves between elements inside the toast, the browser fires focusin right after
        // focusout in the same task, so the timer is paused again with no time lost.
        focusout: () => resumeTimer('focus')
      }
    }));

    const closeButtonDirective = createAttributesDirective(() => ({
      attributes: {
        type: readable('button'),
        'aria-label': computed(() => extendedAlert.stores.ariaCloseButtonLabel$())
      },
      events: {
        click: () => void extendedAlert.api.close()
      }
    }));

    return {
      ...extendedAlert,
      ...stateStores({
        ...extendedAlertStores,
        type$,
        ariaLive$,
        role$
      }),
      directives: {
        ...extendedAlert.directives,
        autoHideDirective,
        bodyDirective,
        closeButtonDirective
      }
    };
  }
);
