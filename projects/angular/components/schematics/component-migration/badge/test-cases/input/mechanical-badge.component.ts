import { Component } from '@angular/core';

@Component({
  selector: 'app-mechanical-badge',
  template: `
    <span class="badge bg-success">Success</span>
    <span class="badge bg-info">Info</span>
    <span class="badge bg-warning">Warning</span>
    <span class="badge bg-danger">Danger</span>
    <span class="badge bg-neutral">Neutral</span>
    <span class="badge bg-tip">Tip</span>
    <span class="badge bg-chromatic1">Chromatic 1</span>
    <span class="badge bg-chromatic2">Chromatic 2</span>
    <span class="badge bg-white">White</span>
    <span class="badge bg-warning df-badge-dot">Dot</span>
    <span class="badge df-badge-dot">Default dot</span>
    <span class="badge bg-danger df-badge-sm">Small</span>
    <span class="badge bg-success df-badge-lg">Large</span>
    <span class="badge">Default</span>
    <span class="badge bg-danger"><span class="fa-light fa-minus-octagon df-badge-icon"></span>Error</span>
    <span class="badge bg-success"><i class="df-badge-icon"></i>Icon only class</span>
    <div class="badge bg-neutral custom-class ms-2" id="qa-badge" data-qa="badge" [title]="title">Custom</div>
    <span
      class="badge bg-tip df-badge-sm"
      [attr.aria-label]="label"
    >
      Multi-line
    </span>
    <span class="badge bg-success">Outer <span class="badge bg-info"><span class="fa-light fa-check df-badge-icon"></span>Inner</span></span>
    <df-badge type="info">Already migrated</df-badge>
  `,
  styleUrl: './mechanical-badge.component.scss'
})
export class MechanicalBadgeComponent {
  title = 'Title';
  label = 'Label';
}
