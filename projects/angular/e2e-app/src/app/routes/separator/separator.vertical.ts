import { Component } from '@angular/core';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  imports: [DfSeparator],
  template: `
    <div style="display: flex; align-items: stretch; height: 40px">
      <div>Before (no margin)</div>
      <df-separator orientation="vertical" />
      <div>After (no margin)</div>
    </div>

    <div style="display: flex; align-items: stretch; height: 40px">
      <div>Before with margin</div>
      <df-separator orientation="vertical" style="margin-inline: 1rem" />
      <div>After with margin</div>
    </div>
  `
})
export class SeparatorVertical {}
