import { Component } from '@angular/core';
import { DfDisabledLink } from '@design-factory/angular/link';

@Component({
  imports: [DfDisabledLink],
  styleUrls: ['./link.demo.scss'],
  template: `
    <div class="demo-grid">
      <p test-id="default" class="demo-cell">Visit the <a href="/destination">documentation</a> for more details.</p>

      <p test-id="disabled" class="demo-cell">
        Visit the <a href="/destination" [dfDisabledLink]="true">documentation</a> for more details.
      </p>
    </div>
  `
})
export class LinkBasic {}
