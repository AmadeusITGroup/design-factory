import { Component } from '@angular/core';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  imports: [DfSeparator],
  template: `
    <div>Above default</div>
    <df-separator />
    <div>Below default (no margin)</div>

    <div>Above with margin</div>
    <df-separator style="margin-block: 1rem" />
    <div>Below with margin</div>
  `
})
export class SeparatorHorizontal {}
