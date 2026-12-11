import { Component, signal } from '@angular/core';

@Component({
  template: `
    <div id="container" class="p-3">
      <h3>As links</h3>
      <div id="list-group-links" class="list-group">
        @for (item of items; track item; let index = $index) {
          <a
            href="javascript:void(0);"
            class="list-group-item list-group-item-action"
            [class.active]="selectedLink() === index"
            [class.disabled]="disabled === index"
            [attr.aria-disabled]="disabled === index ? true : null"
            [attr.tabindex]="disabled === index ? -1 : 0"
            [attr.aria-current]="selectedLink() === index ? true : null"
            (click)="selectLink(index)"
            >{{ item }}</a
          >
        }
      </div>

      <h3 class="mt-4">As buttons</h3>
      <div id="list-group-buttons" class="list-group">
        @for (item of items; track item; let index = $index) {
          <button
            type="button"
            class="list-group-item list-group-item-action"
            [class.active]="selectedButton() === index"
            [disabled]="disabled === index"
            [attr.aria-current]="selectedButton() === index ? true : null"
            (click)="selectedButton.set(index)"
          >
            {{ item }}
          </button>
        }
      </div>
    </div>
  `
})
export class LegacyListGroupButton {
  readonly items = [
    'Paris - All Airports',
    'Beauvais Tille',
    'Chalons Vatry',
    'Charles De Gaulle',
    'Le Bourget',
    'Orly'
  ];
  readonly disabled = 4;
  readonly selectedLink = signal(0);
  readonly selectedButton = signal(0);

  selectLink(index: number) {
    if (index !== this.disabled) {
      this.selectedLink.set(index);
    }
  }
}
