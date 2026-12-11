import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'app-group-input',
  imports: [FormsModule, ReactiveFormsModule, DfInput],
  template: `
    <form [formGroup]="form">
      <div class="form-group mb-5">
        <label for="news-search" i18n="@@news.search">Search news</label>
        <div class="input-group mb-3">
          <div class="input-group-prepend">
            <span class="input-group-text fa-light fa-search" aria-hidden="true"></span>
          </div>
          <input type="search" class="form-control df-input-withicon" id="news-search"
            formControlName="search" placeholder="Search news" i18n-placeholder aria-label="Search news" />
        </div>
      </div>
    </form>

    <div class="input-group df-input-prepend" role="search">
      <div class="input-group-prepend">
        <button type="button" class="input-group-text icon-search pe-3"
          [id]="buttonId" data-test-id="search-button" [disabled]="disabled"
          (click)="search($event)" aria-label="Trigger search" i18n-aria-label></button>
      </div>
      <input class="form-control df-input-withicon prepend" type="text" name="query"
        [(ngModel)]="query" [disabled]="disabled" (keyup.enter)="search($event)"
        placeholder="Search" i18n-placeholder aria-label="Search" />
    </div>

    <div class="input-group df-input-append">
      <input class="form-control df-input-withicon append" name="clearable" [(ngModel)]="query" />
      @if (query) {
        <div class="input-group-append">
          <button type="button" class="input-group-text fa-times" (click)="clear()">
            <span class="visually-hidden" i18n="@@clear.search">Clear text</span>
          </button>
        </div>
      }
      <button class="btn btn-primary" type="submit" (click)="search($event)">Search</button>
    </div>

    @for (value of values; track $index; let i = $index) {
      <div class="input-group">
        <input class="form-control" type="text" value="{{value}}" (change)="update($event, i)" />
        @if (values.length - 1 === i) {
          <span class="input-group-text" (click)="add()"><span class="fa-plus"></span></span>
        } @else {
          <span class="input-group-text" (click)="remove(i)"><span class="fa-minus"></span></span>
        }
      </div>
    }

    <div class="input-group input-group-sm custom-group" data-testid="sized-group">
      <span class="input-group-text" id="currency-prefix">USD</span>
      <input class="form-control form-control-sm" aria-label="Amount text" aria-describedby="currency-prefix unit-suffix" />
      <span class="input-group-text" id="unit-suffix">{{ unit }}</span>
      <button class="input-group-text" (click)="clear()" aria-label="Clear">Clear</button>
    </div>

    <div class="input-group input-group-lg">
      <input class="form-control" value="Large" />
      <button class="input-group-text" type="reset">Reset</button>
    </div>

    <div class="input-group">
      <button class="btn btn-primary" #nativeButton (click)="nativeButton.focus()" type="button">Focus</button>
      <input dfInput [(value)]="query" />
    </div>

    <div class="form-group">
      <label for="unclassed">Unclassed input</label>
      <div class="input-group"><input id="unclassed" /><span class="input-group-text">Suffix</span></div>
    </div>

    <div class="input-group">
      <input class="form-control" />
      @for (action of actions; track action) {
        <button class="btn btn-primary" type="button" (click)="search($event)">{{ action }}</button>
      } @empty {
        <span class="input-group-text">No actions</span>
      }
    </div>

    <div class="input-group">
      <input class="form-control" />
      @switch (unit) {
        @case ('items') { <span class="input-group-text">items</span> }
        @default { <span class="input-group-text">other</span> }
      }
    </div>
  `
})
export class GroupInputComponent {
  form = new FormGroup({ search: new FormControl('', { nonNullable: true }) });
  query = '';
  disabled = false;
  buttonId = 'search-button';
  unit = 'items';
  values = [''];
  actions = ['Search'];
  clearCalls = 0;
  search(_event: Event) {}
  clear() { this.query = ''; this.clearCalls++; }
  update(_event: Event, _index: number) {}
  add() { this.values.push(''); }
  remove(index: number) { this.values.splice(index, 1); }
}
