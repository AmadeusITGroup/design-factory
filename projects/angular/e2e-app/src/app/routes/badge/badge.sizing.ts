import { Component } from '@angular/core';
import { DfBadge } from '@design-factory/angular/badge';
import type { DfBadgeSize } from '@design-factory/angular/badge';

@Component({
  selector: 'app-df-badge-sizing',
  imports: [DfBadge],
  styleUrls: ['./badge.demo.scss'],
  template: `
    <div class="demo-container">
      @for (size of sizes; track size) {
        <section [id]="'df-badge-sizing-' + size" class="demo-group">
          <div [id]="'df-badge-sizing-' + size + '-solid'" class="demo-cell">
            <df-badge type="info" [size]="size" appearance="solid">Info</df-badge>
          </div>
          <div [id]="'df-badge-sizing-' + size + '-dot'" class="demo-cell">
            <df-badge type="info" [size]="size" appearance="dot">Info</df-badge>
          </div>
        </section>
      }
    </div>
  `
})
export class DfBadgeSizing {
  readonly sizes: DfBadgeSize[] = ['sm', 'md', 'lg'];
}
