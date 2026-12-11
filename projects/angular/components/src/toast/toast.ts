import type { ToastAriaLive, ToastType, ToastWidget } from '@design-factory/core/components/toast';
import { createToast } from '@design-factory/core/components/toast';
import { booleanAttribute, Component, input, model, output, ViewEncapsulation } from '@angular/core';
import { DfIconButton } from '@design-factory/angular/button';
import {
  DfIcon,
  ɵcircleCheckSolid,
  ɵcircleInfoSolid,
  ɵoctagonXmarkSolid,
  ɵtriangleExclamationSolid,
  ɵxmark
} from '@design-factory/angular/icon';
import { AgnosWidgetDirective, callWidgetFactory, UseMultiDirective } from '@design-factory/angular/internals';
import type { SafeHtml } from '@angular/platform-browser';

const DF_TOAST_I18N_DEFAULTS = {
  ariaCloseButtonLabel: $localize`:@@df.toast.close:Close`
};

/** Available toast semantic types. */
export type DfToastType = ToastType;
/** Available toast announcement urgency values. */
export type DfToastAriaLive = ToastAriaLive;

/**
 * A lightweight, non-intrusive notification that provides temporary feedback about a recent action or system event without interrupting the user's workflow.
 *
 * A closed toast stays in place and can be reopened with `open()` or `[(visible)]`.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-toast',
  encapsulation: ViewEncapsulation.None,
  imports: [DfIcon, DfIconButton, UseMultiDirective],
  host: { style: 'display: contents;' },
  template: `
    @if (!state.hidden()) {
      <div
        [class]="'df-toast df-toast-' + state.type()"
        [class.df-toast-closable]="closable()"
        [dfUseMulti]="[directives.bodyDirective, directives.autoHideDirective, directives.transitionDirective]"
      >
        <df-icon class="df-toast-icon" [icon]="toastIcons[state.type()]" />
        <div class="df-toast-message"><ng-content /></div>
        <div class="df-toast-actions">
          <ng-content select="[dfToastAction]" />
          @if (closable()) {
            <button
              dfIconButton
              variant="neutral"
              appearance="text"
              size="sm"
              transparent
              class="df-toast-close-button"
              [icon]="xmarkIcon"
              [attr.aria-label]="state.ariaCloseButtonLabel()"
              (click)="api.close()"
            ></button>
          }
        </div>
      </div>
    }
  `,
  styles: "@use '@design-factory/components-styles/toast';"
})
export class DfToast extends AgnosWidgetDirective<ToastWidget> {
  private readonly toastIcons: Record<ToastType, SafeHtml> = {
    success: ɵcircleCheckSolid,
    info: ɵcircleInfoSolid,
    warning: ɵtriangleExclamationSolid,
    danger: ɵoctagonXmarkSolid
  } as const;
  private readonly xmarkIcon = ɵxmark;

  /** Controls declarative visibility and supports two-way binding. @defaultValue `true` */
  readonly visible = model(true);
  /** Enables opening and closing transitions. @defaultValue `true` */
  readonly animated = input(true, { transform: booleanAttribute });
  /** Renders the standard close button. @defaultValue `false` */
  readonly closable = input(false, { transform: booleanAttribute });
  /** Automatically closes the standalone toast after `delay`. @defaultValue `false` */
  readonly autoHide = input(false, { transform: booleanAttribute });
  /** Auto-hide delay in milliseconds. @defaultValue `5000` */
  readonly delay = input(5000);
  /** Semantic type controlling icon, styling, and default announcement urgency. @defaultValue `'info'` */
  readonly type = input<DfToastType>();
  /** Overrides the type-derived live-region urgency. */
  readonly ariaLive = input<DfToastAriaLive>();
  /** Accessible name for the standard close button. */
  readonly ariaCloseButtonLabel = input<string>();
  /** Emits after the opening transition completes. */
  readonly shown = output<void>();
  /** Emits after the closing transition completes. */
  readonly closed = output<void>();

  constructor() {
    super(
      callWidgetFactory(createToast, {
        defaultConfig: DF_TOAST_I18N_DEFAULTS,
        events: {
          onVisibleChange: (visible) => this.visible.set(visible),
          onShown: () => this.shown.emit(),
          onHidden: () => this.closed.emit()
        }
      })
    );
  }

  /**
   * Opens the toast programmatically and emits `visibleChange` with `true`.
   *
   * @param animated - whether the opening transition should be animated. If omitted, the component `animated` input or configured default is used.
   *
   * @returns A promise that resolves once the opening transition has finished.
   */
  open(animated?: boolean): Promise<void> {
    return this.api.open(animated);
  }

  /**
   * Closes the toast programmatically and emits `visibleChange` with `false`.
   *
   * @param animated - whether the closing transition should be animated. If omitted, the component `animated` input or configured default is used.
   *
   * @returns A promise that resolves once the closing transition has finished.
   */
  close(animated?: boolean): Promise<void> {
    return this.api.close(animated);
  }
}
