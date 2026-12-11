import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-clear-input',
  imports: [FormField],
  template: `
    <label class="form-label" for="clear-text">Input with clearance</label>
    <div class="input-group mb-5">
      <input type="text" id="clear-text" [formField]="textForm"
        class="form-control df-input-withicon" #textInput />
      <div class="input-group-append" [class.df-is-empty]="text() === ''">
        <button class="input-group-text fa-light fa-times"
          (click)="text.set(''); textInput.focus(); $event.preventDefault()">
          <span class="visually-hidden">Clear text</span>
        </button>
      </div>
    </div>

    <div class="form-sm">
      <label class="form-label" for="clear-search">Search with clearance</label>
      <div class="input-group mb-5">
        <div class="input-group-prepend"><span class="input-group-text fa-light fa-search"></span></div>
        <input type="search" id="clear-search" [formField]="searchForm"
          class="form-control df-input-withicon" #searchInput />
        <div class="input-group-append" [class.df-is-empty]="query() === ''">
          <button type="button" class="input-group-text fa-light fa-xmark"
            (click)="query.set(''); searchInput.focus(); $event.preventDefault()">
            <span class="visually-hidden" i18n="@@clear.search">Clear search</span>
          </button>
        </div>
      </div>
    </div>

    <div class="input-group">
      <input class="form-control" [formField]="searchForm" />
      <div class="input-group-append">
        <button class="input-group-text fa-times" type="button" aria-label="Clear" (click)="clear()"> </button>
      </div>
    </div>

    <div class="input-group">
      <input class="form-control" [formField]="textForm" />
      <button class="input-group-text fa-xmark" type="button"
        [attr.aria-label]="clearLabel" (click)="text.set('')"></button>
    </div>
  `
})
export class ClearInputComponent {
  readonly text = signal('');
  readonly textForm = form(this.text);
  readonly query = signal('');
  readonly searchForm = form(this.query);
  clearLabel = 'Clear value';
  clearCalls = 0;
  clear() { this.query.set(''); this.clearCalls++; }
}
