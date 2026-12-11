import { computed } from '@amadeus-it-group/tansu';
import type {
  CommonAlertApi,
  CommonAlertDirectives,
  CommonAlertProps,
  CommonAlertState,
  CommonAlertWidget
} from './common';
import { createCommonAlert } from './common';
import { createCollapse } from '../collapse';
import { createCollapseTransition } from '../../services/transitions/collapse';
import { fadeTransition } from '../../services/transitions/simpleClassTransition';
import type { ConfigValidator, Directive, PropsConfig, Widget, WidgetFactory } from '../../types';
import { extendWidgetProps } from '../../services/extendWidget';
import { noop } from '../../utils/func';
import { stateStores } from '../../utils/stores';
import { createTypeEnum, typeBoolean, typeFunction, typeString } from '../../utils/writables';
import { createWidgetFactory } from '../../utils/widget';

export type AlertSize = 'sm' | 'md' | 'lg';
export type AlertType = 'success' | 'info' | 'warning' | 'danger' | 'tip';
export type AlertRole = 'alert' | 'status';
export type AlertAppearance = 'default' | 'banner';

const alertRoles: Record<AlertType, AlertRole> = {
  success: 'status',
  info: 'status',
  tip: 'status',
  warning: 'alert',
  danger: 'alert'
};

const alertCollapseTransition = createCollapseTransition({
  showClasses: ['df-collapse-show'],
  hideClasses: ['df-collapse-hide'],
  animationPendingClasses: ['df-collapse-collapsing']
});

interface AlertExtraPropsAndState {
  /**
   * Type of the alert.
   */
  type: AlertType;
  /**
   * Visual appearance variant for alert chrome.
   */
  appearance: AlertAppearance;
  /**
   * Size of the alert.
   */
  size: AlertSize;
  /**
   * Label shown when alert details can be expanded.
   */
  expandLabel: string;
  /**
   * Label shown when alert details can be collapsed.
   */
  collapseLabel: string;
  /**
   * If `true`, alert details can be toggled with a collapse trigger.
   */
  expandable: boolean;
  /**
   * If `true`, the collapsible content is shown.
   */
  expanded: boolean;
}

interface AlertExtraProps extends AlertExtraPropsAndState {
  /**
   * Callback called when collapsible content is hidden.
   */
  onCollapsed: () => void;
  /**
   * Callback called when collapsible content is shown.
   */
  onExpanded: () => void;
}

/**
 * Represents the state of an alert component.
 */
export interface AlertState extends CommonAlertState, AlertExtraPropsAndState {
  /**
   * Computed ARIA live region role for current alert type.
   */
  role: AlertRole;
}

/**
 * Represents the properties for the alert component.
 */
export interface AlertProps extends CommonAlertProps, AlertExtraProps {
  /**
   * If `true`, alert can be dismissed by the user.
   *
   * @defaultValue `false`
   */
  dismissible: boolean;
}

/**
 * Represents the API for an alert component.
 */
export interface AlertApi extends CommonAlertApi {}
/**
 * Represents the directives for an alert component.
 */
export interface AlertDirectives extends CommonAlertDirectives {
  /**
   * Directive to apply the collapse animation to alert details.
   */
  collapseDirective: Directive;
  /**
   * Directive to apply on the collapse trigger element.
   */
  collapseTriggerDirective: Directive;
}
/**
 * Represents an alert widget with specific properties, state, API, and directives.
 */
export type AlertWidget = Widget<AlertProps, AlertState, AlertApi, AlertDirectives>;

const alertDefaultConfig: AlertExtraProps = {
  type: 'warning',
  appearance: 'default',
  size: 'md',
  expandLabel: 'Show more',
  collapseLabel: 'See less',
  expandable: false,
  expanded: false,
  onCollapsed: noop,
  onExpanded: noop
};

const alertConfigValidator: ConfigValidator<AlertExtraProps> = {
  type: createTypeEnum<AlertType>(['success', 'info', 'warning', 'danger', 'tip']),
  appearance: createTypeEnum<AlertAppearance>(['default', 'banner']),
  size: createTypeEnum<AlertSize>(['sm', 'md', 'lg']),
  expandLabel: typeString,
  collapseLabel: typeString,
  expandable: typeBoolean,
  expanded: typeBoolean,
  onCollapsed: typeFunction,
  onExpanded: typeFunction
};

const createExtendedAlert = extendWidgetProps<CommonAlertWidget, AlertExtraProps>(
  createCommonAlert,
  alertDefaultConfig,
  alertConfigValidator,
  {
    dismissible: false,
    transition: fadeTransition
  }
);

/**
 * Create an AlertWidget with given config props
 * @param config - an optional alert config
 * @returns an AlertWidget
 */
export const createAlert: WidgetFactory<AlertWidget> = createWidgetFactory(
  'alert',
  (config?: PropsConfig<AlertProps>) => {
    const extendedAlert = createExtendedAlert(config);
    const { onCollapsed$, onExpanded$, ...extendedAlertStores } = extendedAlert.stores;
    const { type$, animated$, expandable$, expanded$: requestedExpanded$ } = extendedAlertStores;

    // Collapse transition
    const collapse = createCollapse({
      config: {
        visible: computed(() => (expandable$() ? requestedExpanded$() : true)),
        animated: animated$,
        animatedOnInit: false,
        transition: alertCollapseTransition,
        onHidden: () => {
          if (expandable$()) {
            onCollapsed$()();
          }
        },
        onShown: () => {
          if (expandable$()) {
            onExpanded$()();
          }
        }
      }
    });

    // Computed state
    const expanded$ = computed(() => (expandable$() ? collapse.stores.visible$() : false));
    const role$ = computed(() => alertRoles[type$()]);

    return {
      ...extendedAlert,
      ...stateStores({
        ...extendedAlertStores,
        expanded$,
        role$
      }),
      directives: {
        ...extendedAlert.directives,
        collapseDirective: collapse.directives.collapseDirective,
        collapseTriggerDirective: collapse.directives.triggerDirective
      }
    };
  }
);
