import { Component, input, signal } from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';
import { DfTag } from '@design-factory/angular/tag';
import type { DfTagType } from '@design-factory/angular/tag';

@Component({
  selector: 'app-df-tag-basic',
  imports: [DfIcon, DfTag],
  styleUrls: ['./tag.demo.scss'],
  template: `
    <div class="demo-container" [attr.data-surface]="surface()">
      <section id="df-tag-soft" class="demo-group">
        @for (type of types; track type) {
          <div [id]="'df-tag-soft-' + type" class="demo-cell">
            <df-tag
              [type]="type"
              appearance="soft"
              [aria-label]="'Close ' + type"
              (closeRequested)="onClose(type + ' soft')"
            >
              {{ type }}
            </df-tag>
          </div>
        }
      </section>

      <section id="df-tag-outline" class="demo-group">
        @for (type of types; track type) {
          <div [id]="'df-tag-outline-' + type" class="demo-cell">
            <df-tag
              [type]="type"
              appearance="outline"
              [aria-label]="'Close ' + type"
              (closeRequested)="onClose(type + ' outline')"
            >
              {{ type }}
            </df-tag>
          </div>
        }
      </section>

      <section id="df-tag-icon" class="demo-group">
        <div id="df-tag-icon-soft" class="demo-cell">
          <df-tag
            type="warning"
            appearance="soft"
            aria-label="Close Warning"
            (closeRequested)="onClose('Warning soft')"
          >
            <df-icon class="fa-light fa-exclamation-triangle" aria-hidden="true" />
            Warning
          </df-tag>
        </div>
      </section>

      <output id="tag-action-output" class="d-block mt-4">{{ actionText() }}</output>
    </div>
  `
})
export class DfTagBasic {
  readonly surface = input('visual');
  readonly types: DfTagType[] = [
    'success',
    'info',
    'warning',
    'danger',
    'neutral',
    'tip',
    'chromatic1',
    'chromatic2',
    'white'
  ];
  readonly actionText = signal('');

  onClose(label: string): void {
    this.actionText.set(`The close action of the ${label} tag has been triggered`);
  }
}
