import { AlertWidget, createAlert } from '@design-factory/core/components/alert';
import type { AlertAppearance, AlertSize, AlertType } from '@design-factory/core/components/alert';
import {
  booleanAttribute,
  Component,
  contentChild,
  ElementRef,
  input,
  model,
  output,
  ViewEncapsulation
} from '@angular/core';
import {
  AgnosWidgetDirective,
  UseDirective,
  callWidgetFactory,
  useDirectiveForElement
} from '@design-factory/angular/internals';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import {
  DfIcon,
  ɵcircleCheckSolid,
  ɵtriangleExclamationSolid,
  ɵoctagonXmarkSolid,
  ɵlightbulbSolid,
  ɵcircleInfoSolid,
  ɵxmark,
  ɵchevronUp,
  ɵchevronDown
} from '@design-factory/angular/icon';
import { SafeHtml } from '@angular/platform-browser';

/**
 * Available alert sizes.
 */
export type DfAlertSize = AlertSize;
/**
 * Available alert visual types.
 */
export type DfAlertType = AlertType;
/**
 * Available alert appearance variants.
 */
export type DfAlertAppearance = AlertAppearance;

const DF_ALERT_I18N_DEFAULTS = {
  ariaCloseButtonLabel: $localize`:@@df.alert.close:Close`,
  expandLabel: $localize`:@@df.alert.collapse.show:See more`,
  collapseLabel: $localize`:@@df.alert.collapse.hide:See less`
};

/**
 * Defines the title content inside a `<df-alert>`.
 *
 * @since 22.0
 */
@Component({
  selector: 'df-alert-title',
  host: { class: 'df-alert-title' },
  template: `<ng-content />`
})
export class DfAlertTitle {}

/**
 * Defines the details content inside a `<df-alert>`.
 *
 * @since 22.0
 */
@Component({
  selector: 'df-alert-details',
  host: { class: 'df-alert-details' },
  template: `<ng-content />`
})
export class DfAlertDetails {}

/**
 * Provides contextual feedback messages for the user.
 *
 * Supports several visual types, dismissal, and collapsible content.
 *
 * @since 22.0
 */
@Component({
  selector: 'df-alert',
  encapsulation: ViewEncapsulation.None,
  imports: [UseDirective, DfIcon, DfAlertTitle, DfButton, DfIconButton],
  host: {
    style: 'display: block;'
  },
  template: `
    @if (!state.hidden()) {
      <div
        [attr.role]="state.role()"
        [class]="'df-alert' + (state.type() ? ' df-alert-' + state.type() : '')"
        [class.df-alert-banner]="state.appearance() === 'banner'"
        [class.df-alert-dismissible]="state.dismissible()"
        [class.df-alert-sm]="state.size() === 'sm'"
        [class.df-alert-lg]="state.size() === 'lg'"
        [dfUse]="_agnosWidget.directives.transitionDirective"
      >
        <df-icon class="df-alert-icon" [icon]="alertIcons[state.type()]" />
        @if (title()) {
          <ng-content select="df-alert-title" />
        } @else {
          <df-alert-title>
            <ng-content />
          </df-alert-title>
        }
        @if ((details() && state.expandable()) || state.dismissible()) {
          <div class="df-alert-actions">
            @if (details() && state.expandable()) {
              <button
                dfButton
                appearance="text"
                transparent
                class="df-alert-collapse-button"
                [size]="state.size()"
                [dfUse]="directives.collapseTriggerDirective"
              >
                {{ state.expanded() ? state.collapseLabel() : state.expandLabel() }}
                <df-icon class="df-alert-collapse-icon" [icon]="state.expanded() ? chevronUpIcon : chevronDownIcon" />
              </button>
            }
            @if (state.dismissible()) {
              <button
                dfIconButton
                variant="neutral"
                appearance="text"
                transparent
                class="df-alert-close-button"
                [icon]="xmarkIcon"
                [size]="state.size()"
                [attr.aria-label]="state.ariaCloseButtonLabel()"
                (click)="api.close()"
              ></button>
            }
          </div>
        }
        @if (details()) {
          <ng-content select="df-alert-details" />
        }
      </div>
    }
  `,
  styles: "@use '@design-factory/components-styles/alert';"
})
export class DfAlert extends AgnosWidgetDirective<AlertWidget> {
  private readonly alertIcons: Record<AlertType, SafeHtml> = {
    success: ɵcircleCheckSolid,
    info: ɵcircleInfoSolid,
    warning: ɵtriangleExclamationSolid,
    danger: ɵoctagonXmarkSolid,
    tip: ɵlightbulbSolid
  } as const;
  private readonly xmarkIcon = ɵxmark;
  private readonly chevronUpIcon = ɵchevronUp;
  private readonly chevronDownIcon = ɵchevronDown;

  private readonly title = contentChild(DfAlertTitle);
  private readonly details = contentChild(DfAlertDetails, { read: ElementRef<HTMLElement> });

  /**
   * If `true`, closing and collapsible transitions are animated.
   *
   * @defaultValue `true`
   */
  readonly animated = input(true, { transform: booleanAttribute });

  /**
   * Alert appearance variant.
   *
   * - `'default'`: regular alert with rounded corners and leading border.
   * - `'banner'`: full-width alert with square corners and bottom border.
   *
   * @defaultValue `'default'`
   */
  readonly appearance = input<DfAlertAppearance>();

  /**
   * Size of the alert. Accepts `'sm'`, `'md'` or `'lg'`.
   *
   * @defaultValue `'md'`
   */
  readonly size = input<DfAlertSize>();

  /**
   * If `true`, collapsible content is expanded.
   *
   * Applies when `expandable` is enabled.
   *
   * Supports two-way binding with `[(expanded)]`.
   *
   * @defaultValue `false`
   */
  readonly expanded = model(false);

  /**
   * If `true`, alert details can be toggled with a "see more" control.
   *
   * When `false`, details are shown inline when present.
   *
   * @defaultValue `false`
   */
  readonly expandable = input(false, { transform: booleanAttribute });

  /**
   * If `true`, alert can be dismissed by the user.
   *
   * The close button (×) will be displayed and you can be notified
   * of the event with the `(closed)` output.
   *
   * @defaultValue `false`
   */
  readonly dismissible = input(false, { transform: booleanAttribute });

  /**
   * Type of the alert.
   *
   * Supported types: `'success'`, `'info'`, `'warning'`, `'danger'`, `'tip'`.
   *
   * @defaultValue `'warning'`
   */
  readonly type = input<DfAlertType>();

  /**
   * Emitted after the alert closing transition finishes, whether triggered by the close button or the `close()` method.
   */
  readonly closed = output<void>();

  constructor() {
    super(
      callWidgetFactory(createAlert, {
        defaultConfig: {
          ...DF_ALERT_I18N_DEFAULTS
        },
        events: {
          onHidden: () => this.closed.emit(),
          onCollapsed: () => this.expanded.set(false),
          onExpanded: () => this.expanded.set(true)
        }
      })
    );
    useDirectiveForElement(this.details, this.directives.collapseDirective);
  }
  /**
   * Triggers alert closing programmatically.
   *
   * @param animated - whether the transition should be animated. If omitted, the component `animated` input or configured default is used.
   *
   * @returns A promise that resolves once the closing transition has finished.
   */
  close(animated?: boolean): Promise<void> {
    return this.api.close(animated);
  }
}
