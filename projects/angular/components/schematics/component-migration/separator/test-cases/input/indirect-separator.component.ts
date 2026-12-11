import { Component } from '@angular/core';

const componentImports = [];

@Component({
  selector: 'app-indirect-separator',
  template: `<hr class="my-2" />`,
  imports: componentImports
})
export class IndirectSeparatorComponent {}
