import { Component } from '@angular/core';

const SHARED_IMPORTS = [] as const;

@Component({
  selector: 'app-indirect-breadcrumb',
  template: `
    <ul class="breadcrumb">
      <li class="breadcrumb-item"><a href="/home">Home</a></li>
      <li class="breadcrumb-item active" aria-current="page">Current Page</li>
    </ul>
  `,
  imports: SHARED_IMPORTS
})
export class IndirectBreadcrumbComponent {}
