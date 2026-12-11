import { Component } from '@angular/core';

@Component({
  selector: 'app-control-flow-button',
  template: `
    @switch (kind) {
      @case ('primary') {
        <button class="btn btn-primary" type="button">Switch button</button>
      }
    }
    @if (visible) {
      <button class="btn btn-primary" type="button">If button</button>
    }
    @for (item of items; track item) {
      <span>{{ item }}</span>
    } @empty {
      <button class="btn btn-primary btn-sm" type="button">Empty button</button>
    }
    @defer {
      <span>Deferred content</span>
    } @placeholder {
      <button class="btn btn-primary" type="button">Placeholder button</button>
    }
  `
})
export class ControlFlowButtonComponent {
  kind = 'primary';
  visible = true;
  items = ['one'];
}
