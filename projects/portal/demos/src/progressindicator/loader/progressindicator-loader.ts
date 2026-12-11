import { Component, DestroyRef, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { DfButton } from '@design-factory/angular/button';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';
import { DfLoader } from '@design-factory/angular/progressindicator/loader';

@Component({
  selector: 'df-demo-progressindicator-loader',
  imports: [DfButton, DfCard, DfCardBody, DfCardHeader, DfLoader],
  templateUrl: './progressindicator-loader.html',
  styles: `
    .seat-availability {
      display: grid;
      place-items: center;
      min-block-size: 5rem;
    }
  `
})
export class DfDemoProgressindicatorLoader {
  protected readonly loading = signal(false);
  protected readonly customIcon = inject(DomSanitizer).bypassSecurityTrustHtml(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
      <circle class="df-loader-icon-background" cx="24" cy="24" r="22" />
      <path class="df-loader-icon-foreground" d="M24 9 39 24 24 39 9 24Z" />
    </svg>
  `);
  private reloadTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.reloadTimer));
  }

  protected refreshAvailability(): void {
    this.loading.set(true);
    this.reloadTimer = setTimeout(() => this.loading.set(false), 2000);
  }
}
