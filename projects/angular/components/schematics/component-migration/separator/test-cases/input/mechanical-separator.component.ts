import { Component } from '@angular/core';

@Component({
  selector: 'app-mechanical-separator',
  template: `
    <hr />
    <hr class="my-3" />
    <hr class="mt-7" />
    <hr class="mb-2" />
    <hr class="mx-2" />
    <hr class="dropdown-divider" />

    <div role="separator" aria-orientation="vertical" class="vertical-separator mx-2"></div>
    <hr class="vertical-separator custom-vertical" aria-orientation="vertical" style="height: 1rem" />
    <div role="separator" class="my-2"></div>
    <hr class="my-3 border border-info opacity-100" />
  `,
  styleUrl: './mechanical-separator.component.scss',
  imports: []
})
export class MechanicalSeparatorComponent {}
