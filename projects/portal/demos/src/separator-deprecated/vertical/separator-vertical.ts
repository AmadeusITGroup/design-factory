import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-separator-deprecated-vertical',
  templateUrl: './separator-vertical.html',
  styles: [
    `
      /* Styles only for the vertical separator demo */
      .vertical-separator {
        @media (max-width: 576px) {
          height: 20%;
        }
        @media (min-width: 577px) and (max-width: 1400px) {
          height: 50%;
        }
      }
    `
  ]
})
export class NgbdSeparatorVertical {}
