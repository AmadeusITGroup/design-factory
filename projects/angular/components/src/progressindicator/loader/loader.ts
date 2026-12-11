import { Component, computed, input, ViewEncapsulation } from '@angular/core';
import type { SafeHtml } from '@angular/platform-browser';
import { DfIcon } from '@design-factory/angular/icon';
import { generateId } from '@design-factory/core/utils/id';
import { injectLoaderOptions } from './loader-options';

/**
 * An indeterminate activity indicator with an optional visible label.
 *
 * Note that this component is in the `@design-factory/angular/progressindicator/loader` entry point.
 */
@Component({
  selector: 'df-loader',
  imports: [DfIcon],
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/progressindicator/loader';",
  host: {
    class: 'df-loader',
    role: 'progressbar',
    '[attr.aria-labelledby]': 'ariaLabelledby() ?? labelId',
    '[attr.aria-label]': 'options().ariaLabel'
  },
  template: `
    <span class="df-loader-icon" aria-hidden="true">
      <df-icon [icon]="options().icon" />
    </span>
    <span class="df-loader-label" [id]="labelId"><ng-content /></span>
  `
})
export class DfLoader {
  /** Decorative SVG icon; overrides the application default. */
  readonly icon = input<SafeHtml>();
  /** Accessible name when there is no projected label. */
  readonly ariaLabel = input<string>(undefined, { alias: 'aria-label' });
  /** Override the projected label's accessible-name reference. */
  readonly ariaLabelledby = input<string>(undefined, { alias: 'aria-labelledby' });

  private readonly labelId = generateId();
  private readonly resolveOptions = injectLoaderOptions();
  private readonly options = computed(() => this.resolveOptions({ ariaLabel: this.ariaLabel(), icon: this.icon() }));
}
