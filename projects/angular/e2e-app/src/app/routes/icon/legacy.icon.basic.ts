import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-icon-basic',
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px;
    }
  `,
  template: `
    <span aria-hidden="true" class="fa-light fa-plane"></span>
    <span aria-hidden="true" class="fa-solid fa-plane"></span>
    <span aria-hidden="true" class="icon-df-logo"></span>
    <span aria-hidden="true" class="df-icon-solid icon-df-logo"></span>
    <span aria-hidden="true" class="fa-light fa-plane text-primary"></span>
    <span aria-hidden="true" class="icon-df-logo text-danger"></span>
    Some text
  `
})
export class LegacyIconBasic {}
