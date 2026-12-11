import { Component } from '@angular/core';

@Component({
  template: `
    <div id="card-focusable" class="d-inline-flex gap-5 p-3">
      <button type="button" class="card btn btn-outline-primary p-0" style="width: 280px">
        <div class="card-body">
          <h3 class="card-title">Card title</h3>
          <p class="card-text">This card has supporting text below as a natural lead-in to additional content.</p>
          <p class="card-text"><small class="text-muted">Last updated 3 mins ago</small></p>
        </div>
      </button>
      <button type="button" class="card btn btn-outline-primary p-0" style="width: 280px" disabled>
        <div class="card-body">
          <h3 class="card-title">Disabled card</h3>
          <p class="card-text">This card has supporting text below as a natural lead-in to additional content.</p>
          <p class="card-text"><small class="text-muted">Last updated 3 mins ago</small></p>
        </div>
      </button>
    </div>
  `
})
export class LegacyCardFocusable {}
