import { Component } from '@angular/core';

@Component({
  selector: 'app-mechanical-list-group',
  template: `
    <ul class="list-group">
      <li class="list-group-item">One</li>
      <li class="list-group-item">Two</li>
    </ul>

    <ol class="list-group list-group-flush">
      <li class="list-group-item">One</li>
    </ol>

    <ul class="list-group df-list-group-sm">
      <li class="list-group-item list-group-item-action">Small</li>
    </ul>

    <ul class="list-group list-group-flush df-list-group-lg px-0">
      <li class="list-group-item">Large</li>
    </ul>

    <div class="list-group">
      <button type="button" class="list-group-item list-group-item-action">Action</button>
      <button type="submit" class="list-group-item" [disabled]="busy">Submit</button>
      <a class="list-group-item list-group-item-action" href="/home">Link</a>
    </div>

    <ul [class.list-group]="isGroup">
      <li class="list-group-item">Bound</li>
    </ul>

    <ul [ngClass]="'list-group ' + extra">
      <li class="list-group-item">Bound</li>
    </ul>

    <ul [class]="'list-group'">
      <li class="list-group-item">
        Nested
        <ul class="list-group">
          <li class="list-group-item">Inner</li>
        </ul>
      </li>
    </ul>

    <ul class="list-group">
      <li class="list-group-item {{ active ? 'fw-bold' : '' }}">Interpolated</li>
    </ul>

    <ul class="not-a-group">
      <li class="list-group-item">Item only</li>
    </ul>
    <div class="list-group-flush"></div>
  `
})
export class MechanicalListGroupComponent {
  busy = false;
  active = false;
  isGroup = true;
  extra = 'x';
}
