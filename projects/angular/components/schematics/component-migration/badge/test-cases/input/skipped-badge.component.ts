import { Component } from '@angular/core';

@Component({
  selector: 'app-skipped-badge',
  template: `
    <span class="badge bg-info df-closable" role="group">
      <span role="button" tabindex="0" (click)="open()">Open</span>
      <button type="button" (click)="remove()">x</button>
    </span>
    <span class="badge bg-info df-closable" (click)="open()">
      Click and close
      <button type="button" (click)="remove()">x</button>
    </span>
    <a class="badge bg-info" href="#">Link</a>
    <button class="badge bg-info" type="submit">Submit</button>
    <span class="badge bg-info">
      No closable class
      <button type="button" (click)="remove()">x</button>
    </span>
    <span class="badge bg-info" (click)="open()">No role</span>
    <span class="badge bg-info df-badge-dot df-closable">
      <button type="button" (click)="remove()">x</button>
    </span>
    <span class="badge bg-info df-badge-dot" role="button" tabindex="0" (click)="open()">Dot button</span>
    <span class="badge bg-success df-closable">
      Madrid
      @if (removable) {
        <button type="button" (click)="remove()">x</button>
      }
    </span>
    <span class="badge bg-success df-closable">
      Paris
      <button type="submit" (click)="remove()">x</button>
    </span>
    <span class="badge bg-primary">Unsupported color</span>
    <span class="badge df-badge-outline-primary">Unsupported outline</span>
    <span class="badge bg-success df-closable">Lisbon<button type="button" (click)="remove()"><span class="badge bg-info">1</span></button></span>
    <div class="badge bg-info df-closable">
      Directive managed
      <button type="button" [dfManageBadgeEventsSelect]="[clear, item]">x</button>
    </div>
    <div class="badge bg-info df-closable" role="group">
      <span role="button" tabindex="0">ALL</span>
      <button type="button" (click)="remove()">x</button>
    </div>
  `
})
export class SkippedBadgeComponent {
  removable = true;
  open() {}
  remove() {}
}
