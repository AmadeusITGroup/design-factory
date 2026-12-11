import { Component, input } from '@angular/core';

@Component({
  selector: 'my-app-hello',
  template: `
    <div class="my-app-hello">
      {{ message() }}
    </div>
  `,
  styles: `
    .my-app-hello {
      width: 100%;
      text-align: center;
      font-size: var(--df-font-size-large);
      font-weight: var(--df-font-weight-bold);
      background-color: var(--df-color-tip-soft-default-background);
      color: var(--df-color-tip-soft-default-foreground);
    }
  `
})
export class MyAppHelloComponent {
  readonly message = input.required();
}
