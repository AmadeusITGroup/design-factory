import { Component } from '@angular/core';

@Component({
  selector: 'app-skipped-breadcrumb',
  template: `
    <ul class="breadcrumb">
      <li class="breadcrumb-item"><a href="/home">Home</a></li>
      @for (item of items; track item) {
        <li class="breadcrumb-item">{{ item }}</li>
      }
    </ul>

    <ul class="breadcrumb">
      <li class="breadcrumb-item"><a href="/home">Home</a></li>
      @for (item of items; track item) {
        <li class="breadcrumb-item"><a [href]="item.url">{{ item.label }}</a></li>
      }
      <li class="breadcrumb-item active" aria-current="page">{{ menuLabel() }}</li>
    </ul>

    <ul class="breadcrumb">
      <li class="breadcrumb-item" [class.active]="last"><a href="/level1">Level 1</a></li>
    </ul>

    <ul class="breadcrumb">
      <li class="breadcrumb-item" [ngClass]="{ active: last, disabled: isDisabled }"><a href="/level2">Level 2</a></li>
    </ul>

    <ul class="breadcrumb">
      <li class="breadcrumb-item disabled">Search</li>
      <li class="breadcrumb-item active">Select</li>
    </ul>

    <ul class="breadcrumb" [ngClass]="containerClass">
      <li class="breadcrumb-item"><a href="/home">Home</a></li>
    </ul>

    <ul [class]="'breadcrumb' + extraClass">
      <li class="breadcrumb-item"><a href="/home">Home</a></li>
    </ul>
  `,
  imports: []
})
export class SkippedBreadcrumbComponent {
  items: string[] = [];
  last = true;
  isDisabled = false;
  containerClass = '';
  extraClass = '';
  menuLabel = () => 'Current';
}
