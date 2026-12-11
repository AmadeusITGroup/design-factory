import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-legacy-tag-disabled',
  template: `
    <button id="before" type="button">Before</button>

    <div>
      <section id="tag-disabled" class="d-inline-flex flex-column gap-5 my-4 p-1">
        <div id="tag-disabled-interactive" class="d-flex flex-wrap gap-2">
          <span id="tag-disabled-basic" class="d-inline-flex">
            <span
              class="badge bg-success"
              role="button"
              [class.disabled]="isDisabled()"
              [attr.aria-disabled]="isDisabled()"
              [tabindex]="isDisabled() ? -1 : 0"
              (click)="!isDisabled() && onAction('Success Basic', false)"
              (keyup)="!isDisabled() && onKey('Success Basic', $event)"
              >Success</span
            >
          </span>
          <span id="tag-disabled-outline" class="d-inline-flex">
            <span
              class="badge df-badge-outline-success"
              role="button"
              [class.disabled]="isDisabled()"
              [attr.aria-disabled]="isDisabled()"
              [tabindex]="isDisabled() ? -1 : 0"
              (click)="!isDisabled() && onAction('Success Outline', false)"
              (keyup)="!isDisabled() && onKey('Success Outline', $event)"
              >Badge Label</span
            >
          </span>
        </div>

        <div id="tag-disabled-closable-interactive" class="d-flex flex-wrap gap-2">
          <div id="tag-disabled-interactive-closable-basic" class="d-inline-flex">
            <div
              class="badge df-closable bg-success"
              role="group"
              aria-label="Interactive badge success. Press Enter to trigger the interactive action or Backspace or Del to trigger the close action"
              [class.disabled]="isDisabled()"
              [attr.aria-disabled]="isDisabled()"
              [tabindex]="isDisabled() ? -1 : 0"
              (keyup)="!isDisabled() && onKey('Interactive Closable Success Basic', $event)"
            >
              <span
                aria-hidden="true"
                role="button"
                (click)="!isDisabled() && onAction('Interactive Closable Success Basic', false)"
                >Success</span
              >
              <button
                type="button"
                aria-hidden="true"
                tabindex="-1"
                (click)="!isDisabled() && onAction('Interactive Closable Success Basic', true)"
              >
                <span class="fa-light fa-times"></span>
              </button>
            </div>
          </div>
          <div id="tag-disabled-interactive-closable-outline" class="d-inline-flex">
            <div
              class="badge df-closable df-badge-outline-success"
              role="group"
              aria-label="Interactive badge success. Press Enter to trigger the interactive action or Backspace or Del to trigger the close action"
              [class.disabled]="isDisabled()"
              [attr.aria-disabled]="isDisabled()"
              [tabindex]="isDisabled() ? -1 : 0"
              (keyup)="!isDisabled() && onKey('Interactive Closable Success Outline', $event)"
            >
              <span
                aria-hidden="true"
                role="button"
                (click)="!isDisabled() && onAction('Interactive Closable Success Outline', false)"
                >Badge Label</span
              >
              <button
                type="button"
                aria-hidden="true"
                tabindex="-1"
                (click)="!isDisabled() && onAction('Interactive Closable Success Outline', true)"
              >
                <span class="fa-light fa-times"></span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>

    <button id="after" type="button">After</button>
    <button id="toggle-disabled" class="btn btn-primary ms-3" type="button" (click)="toggleDisabled()">
      Toggle Disable
    </button>

    <output id="tag-action-output" class="d-block mt-4">{{ tagActionText() }}</output>
  `
})
export class LegacyTagDisabled {
  readonly tagActionText = signal('');
  readonly isDisabled = signal(true);

  onAction(text: string, close: boolean): void {
    this.tagActionText.set(`The ${close ? 'close' : 'interactive'} action of the ${text} badge has been triggered`);
  }

  onKey(text: string, event: KeyboardEvent): void {
    if (event.code === 'Enter') {
      this.onAction(text, false);
    } else if (event.code === 'Delete' || event.code === 'Backspace') {
      this.onAction(text, true);
    }
  }

  toggleDisabled(): void {
    this.isDisabled.update((value) => !value);
  }
}
