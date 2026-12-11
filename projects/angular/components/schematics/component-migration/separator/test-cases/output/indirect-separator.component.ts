import { Component } from '@angular/core';

const componentImports = [];

@Component({
  selector: 'app-indirect-separator',
  template: `<!-- TODO(df-migration separator.review): This separator was migrated automatically. Verify spacing, appearance, semantics, and vertical height. -->
    <df-separator class="my-2" />`,
  // TODO(df-migration separator.indirect-component-imports): Component imports use an indirect value. Add DfSeparator after verifying that imports value.
  imports: componentImports
})
export class IndirectSeparatorComponent {}
