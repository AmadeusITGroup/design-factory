import { Component, computed, inject, input, PLATFORM_ID } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'df-md-iframe',
  host: { class: 'd-block position-relative' },
  template: `
    <iframe
      [title]="title()"
      sandbox="allow-scripts allow-same-origin"
      [src]="safeUrl()"
      class="d-block w-100 position-relative"
      [style.height.px]="height()"
    ></iframe>
  `,
  styles: `
    :host {
      &:after {
        content: '';
        position: absolute;
        inset: 0;
        pointer-events: none;
        border: 1px solid var(--df-border-color);
      }
    }
  `
})
export class MdIframeComponent {
  private sanitizer = inject(DomSanitizer);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly url = input.required<string>();
  readonly title = input.required<string>();
  readonly height = input<string | undefined>(undefined);

  readonly safeUrl = computed(() => this.sanitizer.bypassSecurityTrustResourceUrl(this.isBrowser ? this.url() : ''));
}
