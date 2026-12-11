import { Component, input, ViewEncapsulation } from '@angular/core';
import { DfWavesOfProgressDirective } from '@design-factory/design-factory/waves';

@Component({
  selector: 'df-portal-common-header',
  imports: [DfWavesOfProgressDirective],
  encapsulation: ViewEncapsulation.None,
  host: { class: 'd-block' },
  styleUrl: './header.component.scss',
  template: `
    <header class="d-block title">
      <div class="py-6 pb-xs-0 px-6 px-lg-9 py-lg-9 rounded-4 text-neutral-alt" dfWavesOfProgress="circleDiagonal">
        <div class="d-flex justify-content-between">
          <div>
            <h1 class="me-auto me-md-none mb-0">{{ title() }}</h1>
            @if (description()) {
              <p class=" mt-5 mb-0 d-none d-sm-block">
                {{ description() }}
              </p>
            }
          </div>
          <ng-content />
        </div>
        <p class="mb-0 mt-5 d-block d-sm-none">
          {{ description() }}
        </p>
      </div>
    </header>
  `
})
export class HeaderComponent {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
}
