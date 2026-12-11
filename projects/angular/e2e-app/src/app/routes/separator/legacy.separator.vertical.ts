import { Component } from '@angular/core';

@Component({
  template: `
    <div class="d-flex align-items-stretch" style="height: 40px">
      <div>Before zero margin</div>
      <div role="separator" aria-orientation="vertical" class="vertical-separator mx-0"></div>
      <div>After zero margin</div>
    </div>

    <div class="d-flex align-items-stretch" style="height: 40px">
      <div>Before default</div>
      <div role="separator" aria-orientation="vertical" class="vertical-separator mx-3"></div>
      <div>After default</div>
    </div>
  `
})
export class LegacySeparatorVertical {}
