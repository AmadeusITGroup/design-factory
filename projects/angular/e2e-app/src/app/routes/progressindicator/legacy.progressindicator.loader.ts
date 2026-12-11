import { Component, input } from '@angular/core';

@Component({
  styles: `
    .button-matrix {
      grid-template-columns: repeat(4, max-content);
      align-items: center;
      justify-items: start;
    }
  `,
  template: `
    <div id="loader-examples" class="m-3">
      @if (scenario() === 'label') {
        <div id="loader-sizes" class="d-inline-flex align-items-center gap-3 p-2">
          <span class="spinner-border" role="status" aria-label="Loading flights"></span>
          <span class="spinner-border" role="status" aria-label="Loading booking"></span>
        </div>
      } @else {
        <div id="loader-sizes" class="d-inline-flex">
          @for (mirror of [false, true]; track mirror) {
            <div class="d-flex align-items-center gap-3 p-2" [class.bg-primary]="mirror">
              @for (size of spinnerSizes; track size) {
                <span class="spinner-border" [class]="size" [class.df-spinner-border-dark]="mirror" role="status">
                  <span class="visually-hidden">Loading...</span>
                </span>
              }
            </div>
          }
        </div>

        <div class="mt-4">
          <div id="loader-buttons" class="button-matrix d-inline-grid gap-2">
            @for (size of buttonSizes; track size) {
              @for (iconOnly of [false, true]; track iconOnly) {
                @for (primary of [true, false]; track primary) {
                  <button
                    type="button"
                    class="btn"
                    [class]="size"
                    [class.btn-primary]="primary"
                    [class.btn-outline-primary]="!primary"
                  >
                    @if (!iconOnly) {
                      Sign in
                    }
                    <span
                      class="spinner-border spinner-border-sm"
                      [class.df-spinner-border-dark]="primary"
                      [class.df-spinner-primary]="!primary"
                      [class.mx-0]="iconOnly"
                      aria-hidden="true"
                    ></span>
                    <span class="visually-hidden">Loading...</span>
                  </button>
                }
              }
            }
          </div>
        </div>
      }
    </div>
  `
})
export class LegacyProgressIndicatorLoader {
  readonly scenario = input<string>();
  private readonly spinnerSizes = ['spinner-border-sm', '', 'spinner-border-lg'];
  private readonly buttonSizes = ['btn-sm', '', 'btn-lg'];
}
