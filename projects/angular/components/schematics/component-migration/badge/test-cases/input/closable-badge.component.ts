import { Component } from '@angular/core';

@Component({
  selector: 'app-closable-badge',
  template: `
    <span class="badge bg-info-soft df-closable" aria-label="Paris">
      Paris
      <button type="button" aria-label="Remove Paris" (click)="remove()"><i class="icon-close"></i></button>
    </span>
    <span class="badge bg-success df-closable">Madrid <button type="button" aria-label="Remove Madrid" (click)="$event.stopPropagation(); remove()">x</button></span>
    <span class="badge df-badge-outline-danger df-badge-lg df-closable">
      Rome
      <button type="button" [attr.aria-label]="removeLabel" (click)="remove()">x</button>
    </span>
    <span class="badge bg-warning-soft df-badge-sm df-closable">Oslo<button type="button" (click)="remove($event)">x</button></span>
    <span class="badge bg-light rounded-pill df-closable">{{ name }}<button type="button" (click)="remove()">x</button></span>
    <span class="badge bg-tip-soft df-closable disabled" aria-disabled="true" tabindex="-1" aria-label="Lima">Lima<button type="button" (click)="remove()">x</button></span>
    <span class="badge bg-neutral-soft df-closable" aria-label="Kyiv">Kyiv<button type="button" disabled (click)="remove()">x</button></span>
    <span class="badge bg-neutral-soft df-closable" [attr.aria-label]="label">Bern<button type="button" [disabled]="disabled" (click)="remove()">x</button></span>
    <span class="badge bg-chromatic1-soft df-badge-xl df-closable custom-tag" aria-label="Icon"><span class="fa-light fa-check df-badge-icon"></span>Icon<button type="button" (click)="remove()"><span class="fa-light fa-times df-badge-icon"></span></button></span>
    <span class="badge bg-info-soft df-closable" tabindex="0" aria-label="Keys" (keyup.delete)="remove()" (keyup)="onKey($event)">Keys<button type="button" (click)="remove()">x</button></span>
    <span class="badge bg-info-soft df-closable" aria-label="Stop">Stop<button type="button" (click)="$event.stopPropagation()">x</button></span>
    <span class="badge bg-info-soft df-closable" aria-label="Guard">Guard<button type="button" (click)="disabled ? $event.stopPropagation() : remove()">x</button></span>
    <div
      class="badge df-badge-outline-success df-closable"
      aria-label="Multi-line"
    >
      Say "hi"
      <button type="button" (click)="remove()">x</button>
    </div>
    <span class="badge bg-info-soft df-closable" [class.disabled]='name === "x"'>Quoted<button type="button" [attr.aria-label]='"Remove " + name' (click)='removeItem("a")'>x</button></span>
    <span class="badge bg-info-soft df-closable" aria-label="New York">New York<button type="button" (click)="removeItem('New  York')">x</button></span>
    <df-tag aria-label="Migrated" (closeRequested)="remove()">Already migrated</df-tag>
  `
})
export class ClosableBadgeComponent {
  disabled = false;
  label = 'Label';
  name = 'Name';
  removeLabel = 'Remove';
  remove(event?: Event) {}
  removeItem(item: string) {}
  onKey(event: KeyboardEvent) {}
}
