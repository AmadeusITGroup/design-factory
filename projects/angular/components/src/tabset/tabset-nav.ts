import { useDfTabSetStyles } from './tabset-styles';
import { Component, computed, contentChildren, effect, forwardRef, input, Signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DfTabSetNavPanel } from './tabset-nav-panel';
import { DfTabLink } from './tab-link';
import { useTabSetFocus } from './tabset-focus';
import { ɵuseDfButtonStyles } from '@design-factory/angular/button';

/**
 * Displays links to related views as tabs, with the current view shown in a panel. The router determines
 * which link is active and supplies its content through a router outlet instead of a `selected` model.
 * Define destinations as child routes and supply the default redirect and route guards in the application.
 * When no tab matches, none is selected. Content lifecycle and transitions belong to the application router.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-tabset-nav',
  imports: [DfTabSetNavPanel, RouterOutlet],
  host: {
    class: 'df-tabset',
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null'
  },
  template: `
    <div
      class="df-tabset-list"
      role="tablist"
      [class.df-tabset-justified]="alignment() === 'justified'"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-labelledby]="ariaLabelledBy()"
      (focusout)="focus.onFocusOut($event)"
    >
      <ng-content select="a[dfTabLink]" />
    </div>
    @if (!panel()) {
      <df-tabset-nav-panel>
        <router-outlet />
      </df-tabset-nav-panel>
    }
  `
})
export class DfTabSetNav {
  /** Aligns content-sized links to the start, or gives links equal widths across the row. Defaults to `start`. */
  readonly alignment = input<'start' | 'justified'>('start');

  /** Optional external panel containing an application-owned router outlet. Defaults to an internal panel and outlet. */
  readonly panel = input<DfTabSetNavPanel>();

  /** Accessible name of the tab list. */
  readonly ariaLabel = input<string>(undefined, { alias: 'aria-label' });

  /** ID of the visible label for the tab list. Takes precedence over `aria-label`. */
  // eslint-disable-next-line @angular-eslint/no-input-rename -- Exposes the native ARIA attribute name.
  readonly ariaLabelledBy = input<string>(undefined, { alias: 'aria-labelledby' });

  private readonly links = contentChildren<DfTabLink>(forwardRef(() => DfTabLink));
  /** @internal */
  readonly selectedTab: Signal<DfTabLink | undefined> = computed(() => this.links().find((link) => link.active()));
  private readonly internalPanel = viewChild(DfTabSetNavPanel);
  private readonly renderedPanel = computed(() => this.panel() ?? this.internalPanel());
  /** @internal */
  readonly panelId = computed(() => this.renderedPanel()?.id());
  /** @internal */
  readonly focus = useTabSetFocus({
    items: this.links,
    selected: this.selectedTab,
    disabled: (link) => link.disabled(),
    element: (link) => link.element
  });

  constructor() {
    effect((onCleanup) => {
      const panel = this.renderedPanel();
      if (panel) {
        panel.labelledBy.set(this.selectedTab()?.id());
        // An external panel and its outlet can outlive the tab strip.
        onCleanup(() => panel.labelledBy.set(undefined));
      }
    });
    ɵuseDfButtonStyles();
    useDfTabSetStyles();
  }
}
