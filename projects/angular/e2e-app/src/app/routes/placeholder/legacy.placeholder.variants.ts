import { Component } from '@angular/core';

@Component({
  template: `
    <div id="placeholder-example" class="p-3" style="max-width: 600px">
      <h2>Widths</h2>
      <div><span class="placeholder col-6"></span></div>
      <div><span class="placeholder w-75"></span></div>

      <h2>Sizes</h2>
      <span class="placeholder col-12 placeholder-xs"></span>
      <span class="placeholder col-12 placeholder-sm"></span>
      <span class="placeholder col-12"></span>
      <span class="placeholder col-12 placeholder-lg"></span>

      <h2>Colors</h2>
      <span class="placeholder col-12"></span>
      <span class="placeholder col-12 bg-primary"></span>
      <span class="placeholder col-12 bg-neutral"></span>
      <span class="placeholder col-12 bg-success"></span>
      <span class="placeholder col-12 bg-danger"></span>
      <span class="placeholder col-12 bg-warning"></span>
      <span class="placeholder col-12 bg-info"></span>
    </div>
  `
})
export class LegacyPlaceholderVariants {}
