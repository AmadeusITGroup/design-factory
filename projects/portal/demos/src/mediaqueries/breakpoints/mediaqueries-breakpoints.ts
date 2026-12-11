import { Component } from '@angular/core';
import { DfBadge } from '@design-factory/angular/badge';
import { trackWindow } from '@design-factory/angular/breakpoints';

@Component({
  selector: 'df-demo-mediaqueries-breakpoints',
  imports: [DfBadge],
  template: `
    <div class="d-flex flex-wrap gap-3">
      <df-badge size="sm" [type]="isSm() ? 'success' : 'danger'">sm: 576px</df-badge>
      <df-badge size="sm" [type]="isMd() ? 'success' : 'danger'">md: 768px</df-badge>
      <df-badge size="sm" [type]="isLg() ? 'success' : 'danger'">lg: 992px</df-badge>
      <df-badge size="sm" [type]="isXl() ? 'success' : 'danger'">xl: 1200px</df-badge>
      <df-badge size="sm" [type]="isXxl() ? 'success' : 'danger'">xxl: 1400px</df-badge>
    </div>
  `
})
export class DfDemoMediaqueriesBreakpoints {
  readonly isSm = trackWindow('sm');
  readonly isMd = trackWindow('md');
  readonly isLg = trackWindow('lg');
  readonly isXl = trackWindow('xl');
  readonly isXxl = trackWindow('xxl');
}
