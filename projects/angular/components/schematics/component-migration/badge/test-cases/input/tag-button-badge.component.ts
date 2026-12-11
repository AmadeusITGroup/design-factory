import { Component } from '@angular/core';

@Component({
  selector: 'app-tag-button-badge',
  template: `
    <span class="badge bg-info-soft" role="button" tabindex="0" aria-label="Filter" (click)="select()">Filter</span>
    <span class="badge bg-success" role="button" tabindex="0" (click)="select()" (keyup.enter)="select()">Enter</span>
    <span class="badge bg-neutral disabled" role="button" aria-disabled="true" (click)="select()">Disabled</span>
    <span class="badge df-badge-outline-danger df-badge-lg" role="button" tabindex="0" aria-label="Outline" (keydown.space)="select()">Space only</span>
    <span class="badge bg-warning-soft df-badge-sm" role="button" tabindex="0" [attr.aria-label]="label" (click)="select()" (keyup)="onKey($event)">Custom keys</span>
    <span class="badge bg-tip-soft df-badge-xl" role="button" [attr.tabindex]="disabled ? -1 : 0" [class.disabled]="disabled" [attr.aria-disabled]="disabled" (click)="select()">Bound disabled</span>
    <span class="badge bg-light-soft rounded-pill" role="button" tabindex="-1" aria-disabled="false" aria-label="Light" (click)="select()">Light</span>
    <span class="badge bg-chromatic1-soft custom-tag" role="button" tabindex="0" aria-label="Icon" (click)="select()"><span class="fa-light fa-check df-badge-icon"></span>Icon</span>
    <span class="badge bg-info-soft" role="button" tabindex="0" (click)="select()">{{ name }}</span>
    <span class="badge bg-info-soft" role="button" tabindex="0" [disabled]="disabled" aria-label="Kept" (click)="select()">Kept disabled</span>
    <span
      class="badge df-badge-outline-success"
      role="button"
      tabindex="0"
      (click)="select()"
    >
      Say "hi"
    </span>
    <button class="badge bg-success-soft" type="button" (click)="select()">Native</button>
    <button class="badge df-badge-outline-info" disabled aria-label="Native without type" (click)="select()">No type</button>
    <span class="badge bg-info-soft" role="button" tabindex="0" [attr.aria-label]='label + " tag"' (keydown.enter)='go("x")'>Quoted</span>
    <df-tag-button aria-label="Migrated" (click)="select()">Already migrated</df-tag-button>
  `
})
export class TagButtonBadgeComponent {
  disabled = false;
  label = 'Label';
  name = 'Name';
  select() {}
  go(target: string) {}
  onKey(event: KeyboardEvent) {}
}
