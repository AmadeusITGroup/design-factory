import { DfButton } from '@design-factory/angular/button';
import { Component } from '@angular/core';

@Component({
  selector: 'app-control-flow-button',
  template: `
    @switch (kind) {
      @case ('primary') {
        <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
        <button dfButton>Switch button</button>
      }
    }
    @if (visible) {
      <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
      <button dfButton>If button</button>
    }
    @for (item of items; track item) {
      <span>{{ item }}</span>
    } @empty {
      <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
      <button dfButton size="sm">Empty button</button>
    }
    @defer {
      <span>Deferred content</span>
    } @placeholder {
      <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
      <button dfButton>Placeholder button</button>
    }
  `,
  imports: [DfButton]
})
export class ControlFlowButtonComponent {
  kind = 'primary';
  visible = true;
  items = ['one'];
}
