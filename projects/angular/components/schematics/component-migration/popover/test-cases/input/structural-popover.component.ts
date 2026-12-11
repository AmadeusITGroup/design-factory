import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'app-structural-popover',
  imports: [CommonModule, NgbPopoverModule],
  template: `
    <button *ngIf="visible" ngbPopover="Visible content">NgIf</button>
    <button *ngFor="let item of items; let index = index" [ngbPopover]="item">
      {{ index }}: {{ item }}
    </button>
    <button *ngIf="selectedItem as selected" [ngbPopover]="selected">NgIf alias</button>
    @if (visible) {
      <button ngbPopover="Already inside an if block">Inside if</button>
    }
    @for (item of items; track item) {
      <button [ngbPopover]="item">Inside for</button>
    }
  `
})
export class StructuralPopoverComponent {
  visible = true;
  items = ['first', 'second'];
  selectedItem?: string;
}
