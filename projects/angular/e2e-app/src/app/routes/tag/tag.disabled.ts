import { Component, signal, viewChild } from '@angular/core';
import { DfTag } from '@design-factory/angular/tag';

@Component({
  selector: 'app-df-tag-disabled',
  imports: [DfTag],
  styleUrls: ['./tag.demo.scss'],
  template: `
    <button id="before" type="button">Before</button>

    <section id="df-tag-disabled" class="demo-group my-4">
      <div id="df-tag-disabled-soft" class="demo-cell">
        <df-tag
          #softTag
          type="success"
          appearance="soft"
          aria-label="Close Success"
          [disabled]="isDisabled()"
          (closeRequested)="onClose('soft')"
        >
          Success
        </df-tag>
      </div>
      <div id="df-tag-disabled-outline" class="demo-cell">
        <df-tag
          type="success"
          appearance="outline"
          aria-label="Close Success"
          [disabled]="isDisabled()"
          (closeRequested)="onClose('outline')"
        >
          Success
        </df-tag>
      </div>
    </section>

    <button id="after" type="button">After</button>
    <button id="toggle-disabled" type="button" (click)="toggleDisabled()">Toggle Disable</button>
    <button id="focus-tag" type="button" (click)="focusTag()">Focus Tag</button>

    <output id="tag-action-output" class="d-block mt-4">{{ actionText() }}</output>
  `
})
export class DfTagDisabled {
  readonly isDisabled = signal(true);
  readonly actionText = signal('');
  private readonly softTag = viewChild.required('softTag', { read: DfTag });
  private actionCount = 0;

  onClose(label: string): void {
    this.actionCount++;
    this.actionText.set(`The close action of the ${label} tag has been triggered (${this.actionCount})`);
  }

  toggleDisabled(): void {
    this.isDisabled.update((value) => !value);
  }

  focusTag(): void {
    this.softTag().focus();
  }
}
