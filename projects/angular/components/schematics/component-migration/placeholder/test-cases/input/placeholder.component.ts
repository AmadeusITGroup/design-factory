import { Component } from '@angular/core';

@Component({
  template: `
    <div class="placeholder-glow mb-2" aria-busy="true">
      <span class="placeholder col-6" data-qa="name"></span>
    </div>
    <span class="placeholder w-75 placeholder-sm"></span>
    <button type="button" class="placeholder btn btn-primary btn-sm disabled col-4 d-inline-flex me-2" disabled></button>
    <input type="text" class="placeholder form-control form-control-lg w-100" readonly />
  `,
  styleUrl: './placeholder.component.scss',
  imports: []
})
export class PlaceholderComponent {}
