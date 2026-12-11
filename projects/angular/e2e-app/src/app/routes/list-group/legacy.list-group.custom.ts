import { Component, signal } from '@angular/core';

@Component({
  template: `
    <div id="container" class="p-3">
      <div id="list-group-custom" class="list-group">
        @for (item of items; track item; let index = $index) {
          <a
            href="javascript:void(0);"
            class="list-group-item list-group-item-action flex-column align-items-start"
            [class.active]="selected() === index"
            [attr.aria-current]="selected() === index ? true : null"
            (click)="selected.set(index)"
          >
            <div class="d-flex w-100 justify-content-between">
              <h3 class="mb-1">List group item heading {{ item }}</h3>
              <small>3 days ago</small>
            </div>
            <p class="mb-1">
              Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit.
            </p>
            <small>Donec id elit non mi porta.</small>
          </a>
        }
      </div>
    </div>
  `
})
export class LegacyListGroupCustom {
  readonly items = [1, 2, 3];
  readonly selected = signal(0);
}
