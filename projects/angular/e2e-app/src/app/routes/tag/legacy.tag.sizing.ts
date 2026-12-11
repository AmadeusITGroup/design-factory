import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-tag-sizing',
  template: `
    <section id="tag-sizing" class="d-flex flex-column gap-4">
      @for (size of sizes; track size.id) {
        <div>
          <div [id]="'tag-sizing-' + size.id" class="d-inline-flex flex-wrap gap-3">
            <span [id]="'tag-sizing-' + size.id + '-closable'" class="d-inline-flex"
              ><div class="badge rounded-pill df-closable bg-info" [class]="size.cssClass">
                Info
                <button aria-label="Close badge info" type="button">
                  <span aria-hidden="true" class="fa-light fa-times"></span>
                </button></div
            ></span>
            <span [id]="'tag-sizing-' + size.id + '-interactive'" class="d-inline-flex"
              ><span class="badge bg-info" [class]="size.cssClass" role="button" tabindex="0">Info</span></span
            >
            <span [id]="'tag-sizing-' + size.id + '-interactive-closable'" class="d-inline-flex">
              <div
                class="badge df-closable bg-info"
                [class]="size.cssClass"
                role="group"
                tabindex="0"
                aria-label="Interactive badge Info. Press Enter to trigger the interactive action or Backspace or Del to trigger the close action"
              >
                <span aria-hidden="true" role="button">Info</span>
                <button aria-hidden="true" tabindex="-1" type="button">
                  <span class="fa-light fa-times"></span>
                </button>
              </div>
            </span>
          </div>
        </div>
      }
    </section>
  `
})
export class LegacyTagSizing {
  readonly sizes = [
    { id: 'default', cssClass: '' },
    { id: 'large', cssClass: 'df-badge-lg' },
    { id: 'extra-large', cssClass: 'df-badge-xl' }
  ];
}
