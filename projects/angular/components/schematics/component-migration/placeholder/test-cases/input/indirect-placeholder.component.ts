import { Component } from '@angular/core';

const sharedImports = [];

@Component({
  template: '<span class="placeholder col-3"></span>',
  imports: sharedImports
})
export class IndirectPlaceholderComponent {}
