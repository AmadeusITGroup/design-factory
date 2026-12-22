import { booleanAttribute, Component, input, ViewEncapsulation } from '@angular/core';
import type { SafeHtml } from '@angular/platform-browser';
import { DfLoader } from './loader';

/**
 * Backdrop color of a loader overlay: `alt` is light in the light theme, `main` is the dark page backdrop.
 */
export type DfLoaderOverlayBackdrop = 'alt' | 'main';

/**
 * Covers the host element with a backdrop and a centered loader while active.
 * The host content stays in place and is inert while the overlay is shown.
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: '[dfLoaderOverlay]',
  imports: [DfLoader],
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/progressindicator/loader';",
  host: {
    class: 'df-loader-overlay'
  },
  template: `
    <div class="df-loader-overlay-content" [inert]="active()"><ng-content /></div>
    @if (active()) {
      <div class="df-loader-overlay-backdrop" [class.df-loader-overlay-backdrop-main]="backdrop() === 'main'">
        <df-loader [icon]="icon()">{{ label() }}</df-loader>
      </div>
    }
  `
})
export class DfLoaderOverlay {
  /** Whether the overlay is shown. */
  readonly active = input.required({ alias: 'dfLoaderOverlay', transform: booleanAttribute });

  /**
   * Backdrop color.
   *
   * @defaultValue `'alt'`
   */
  readonly backdrop = input<DfLoaderOverlayBackdrop>('alt', { alias: 'dfLoaderOverlayBackdrop' });

  /** Visible label; the loader falls back to the configured accessible name when empty. */
  readonly label = input<string>(undefined, { alias: 'dfLoaderOverlayLabel' });

  /** Decorative SVG icon; overrides the application default. */
  readonly icon = input<SafeHtml>(undefined, { alias: 'dfLoaderOverlayIcon' });
}
