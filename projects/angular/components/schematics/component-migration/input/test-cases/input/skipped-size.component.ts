import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-skipped-size',
  imports: [NgClass, FormsModule],
  template: `
    <div [class.form-sm]="compact">
      <label class="form-label" for="dynamic-small">Dynamic small</label>
      <input class="form-control" id="dynamic-small" />
    </div>
    <div [ngClass]="{ 'form-lg': large }"><input class="form-control" /></div>
    <div class="{{ compact ? 'form-sm' : 'form-lg' }}"><input class="form-control" /></div>

    <div class="form-sm">
      <div class="form-lg">
        <label class="form-label" for="conflicting-scopes">Conflicting scopes</label>
        <input class="form-control" id="conflicting-scopes" />
      </div>
    </div>
    <div class="form-sm form-lg"><input class="form-control" /></div>
    <div class="form-sm">
      <input class="form-control form-control-lg" />
    </div>

    <div class="form-sm">
      <label class="col-form-label-lg" for="conflicting-label">Conflicting label size</label>
      <input class="form-control" id="conflicting-label" />
    </div>

    <div class="form-sm">
      <div class="input-group input-group-lg">
        <input class="form-control" />
        <span class="input-group-text">Conflicting group size</span>
      </div>
    </div>
    <div [class.form-sm]="compact">
      <div class="input-group"><input class="form-control" /><span class="input-group-text">Dynamic group size</span></div>
    </div>

    <div class="form-group form-sm mb-0">
      <div class="input-group">
        <div class="input-group-prepend">
          <button #nativeButton class="input-group-text fa-filter" [class.fa-solid]="active"
            (click)="nativeButton.focus()" type="button"></button>
        </div>
        <input class="form-control form-control-sm df-input-withicon" [(ngModel)]="query" />
      </div>
    </div>

    <form class="form-lg">
      <label class="col-form-label-sm" for="large-number">Large numeric form</label>
      <input class="form-control" id="large-number" type="number" [(ngModel)]="amount" name="amount" />
    </form>
    <div class="form-lg form-floating">
      <label class="form-label" for="large-select">Large select</label>
      <select class="form-control form-control-lg" id="large-select"><option>Choice</option></select>
    </div>
  `
})
export class SkippedSizeComponent {
  compact = true;
  large = false;
  active = false;
  query = '';
  amount = 0;
}
