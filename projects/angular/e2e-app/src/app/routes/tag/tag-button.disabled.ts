import { Component, signal, viewChild } from '@angular/core';
import { DfTagButton } from '@design-factory/angular/tag';

@Component({
  selector: 'app-df-tag-button-disabled',
  imports: [DfTagButton],
  styleUrls: ['./tag.demo.scss'],
  template: `
    <button id="before" type="button">Before</button>

    <section id="df-tag-button-disabled" class="demo-group my-4">
      <div id="df-tag-button-disabled-basic" class="demo-cell">
        <df-tag-button
          #basicButton
          type="success"
          aria-label="Success"
          appearance="soft"
          [disabled]="isDisabled()"
          (click)="onPrimary('basic')"
        >
          Success
        </df-tag-button>
      </div>
    </section>

    <button id="after" type="button">After</button>
    <button id="toggle-disabled" type="button" (click)="toggleDisabled()">Toggle Disable</button>
    <button id="focus-tag-button" type="button" (click)="focusTagButton()">Focus Tag Button</button>

    <output id="tag-action-output" class="d-block mt-4">{{ actionText() }}</output>
  `
})
export class DfTagButtonDisabled {
  readonly isDisabled = signal(true);
  readonly actionText = signal('');
  private actionCount = 0;
  private readonly basicButton = viewChild.required('basicButton', { read: DfTagButton });

  onPrimary(label: string): void {
    this.actionCount++;
    this.actionText.set(`The primary action of the ${label} tag button has been triggered (${this.actionCount})`);
  }

  toggleDisabled(): void {
    this.isDisabled.update((value) => !value);
  }

  focusTagButton(): void {
    this.basicButton().focus();
  }
}
