import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-fonts-list',
  templateUrl: './fonts-list.html',
  styles: [
    `
      .container {
        display: flex;
        flex-direction: row;
        justify-content: flex-start;
        padding-left: 0;
        margin-bottom: 2rem;
      }
      .column:first-child {
        padding-left: 0;
      }
    `
  ]
})
export class NgbdFontsList {}
