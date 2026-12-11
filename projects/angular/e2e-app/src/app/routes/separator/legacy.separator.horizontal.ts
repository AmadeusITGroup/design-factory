import { Component } from '@angular/core';

@Component({
  template: `
    <div>Above default</div>
    <hr />
    <div>Below default</div>

    <div>Above zero margin</div>
    <hr class="my-0" />
    <div>Below zero margin</div>
  `
})
export class LegacySeparatorHorizontal {}
