import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { DfIcon } from '@design-factory/angular/icon';
import { DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-icon-custom-svg',
  imports: [DfIcon, DfIconButton],
  template: `
    <div class="d-flex align-items-center gap-3">
      <df-icon [icon]="customIcon" />
      <button dfIconButton appearance="outline" [icon]="customIcon" aria-label="Open shortcuts"></button>
    </div>
  `
})
export class DfDemoIconCustomSvg {
  protected readonly customIcon = inject(DomSanitizer).bypassSecurityTrustHtml(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path fill="currentColor" d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" />
    </svg>
  `);
}
