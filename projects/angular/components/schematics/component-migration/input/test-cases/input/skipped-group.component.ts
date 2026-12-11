import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-skipped-group',
  imports: [FormsModule],
  template: `
    <label class="form-label" for="referenced">Native reference</label>
    <div class="input-group">
      <input class="form-control" id="referenced" #nativeInput (keyup.enter)="nativeInput.blur()" />
      <button class="btn btn-primary" type="button">Search</button>
    </div>

    <div class="input-group" [class.is-invalid]="invalid">
      <input class="form-control" [(ngModel)]="query" />
      <span class="input-group-text">External validation</span>
    </div>

    <div class="input-group">
      <input class="form-control df-input-withicon" [(ngModel)]="query" />
      <div class="input-group-append" [class.df-is-empty]="!query" (click)="clear()">
        <button class="input-group-text fa-times"><span class="visually-hidden">Clear text</span></button>
      </div>
    </div>

    <div class="input-group">
      @if (multiline) {
        <textarea class="form-control" [(ngModel)]="query"></textarea>
      } @else {
        <input class="form-control" [(ngModel)]="query" />
      }
    </div>

    <div class="input-group">
      <input class="form-control" [(ngModel)]="name" />
      <input class="form-control" [(ngModel)]="query" />
      <span class="input-group-text">Pair</span>
    </div>

    <div class="input-group">
      <input class="form-control" type="number" [(ngModel)]="amount" />
      <span class="input-group-text">%</span>
    </div>

    <div class="input-group">
      <input class="form-control" ngbDatepicker #dateInput (change)="dateInput.focus()" />
      <button class="input-group-text fa-calendar" type="button">Toggle datepicker</button>
    </div>

    <div class="input-group">
      <input class="form-control" />
      @if (query) {
        <div class="input-group-append"><button class="input-group-text" (click)="clear()">Clear</button></div>
        <div class="input-group-append"><button class="input-group-text" (click)="next()">Next</button></div>
      }
    </div>

    <div class="input-group">
      <input class="form-control" />
      <div class="input-group-append" id="keep-wrapper"><span class="input-group-text">Keep wrapper ID</span></div>
    </div>

    <div class="input-group">
      <input class="form-control" />
      <span class="input-group-text" #nativeAddon>{{ nativeAddon.textContent }}</span>
    </div>
  `
})
export class SkippedGroupComponent {
  query = '';
  name = '';
  amount = 0;
  invalid = false;
  multiline = false;
  clear() { this.query = ''; }
  next() {}
}
