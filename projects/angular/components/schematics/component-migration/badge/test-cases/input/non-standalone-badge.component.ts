import { Component } from '@angular/core';

@Component({
  selector: 'app-non-standalone-badge',
  template: `
    <span class="badge bg-success">Success</span>
    <span class="badge df-closable" aria-label="Paris">Paris<button (click)="remove()">x</button></span>
  `,
  standalone: false
})
export class NonStandaloneBadgeComponent {
  remove() {}
}
