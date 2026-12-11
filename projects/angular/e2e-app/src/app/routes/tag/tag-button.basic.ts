import { Component, input, signal } from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';
import { DfTagButton } from '@design-factory/angular/tag';
import type { DfTagType } from '@design-factory/angular/tag';

@Component({
  selector: 'app-df-tag-button-basic',
  imports: [DfIcon, DfTagButton],
  styleUrls: ['./tag.demo.scss'],
  template: `
    <div class="demo-container" [attr.data-surface]="surface()">
      <section id="df-tag-button-soft" class="demo-group">
        @for (type of types; track type) {
          <div [id]="'df-tag-button-soft-' + type" class="demo-cell">
            <df-tag-button
              [type]="type"
              appearance="soft"
              [aria-label]="type + ' tag button'"
              (click)="onPrimary(type + ' soft')"
            >
              {{ type }}
            </df-tag-button>
          </div>
        }
      </section>

      <section id="df-tag-button-outline" class="demo-group">
        @for (type of types; track type) {
          <div [id]="'df-tag-button-outline-' + type" class="demo-cell">
            <df-tag-button
              [type]="type"
              appearance="outline"
              [aria-label]="type + ' tag button'"
              (click)="onPrimary(type + ' outline')"
            >
              {{ type }}
            </df-tag-button>
          </div>
        }
      </section>

      <section id="df-tag-button-icon" class="demo-group">
        <div id="df-tag-button-icon-soft" class="demo-cell">
          <df-tag-button
            type="success"
            appearance="soft"
            aria-label="Success"
            (click)="onPrimary('Success with icon in soft')"
          >
            <df-icon class="fa-light fa-check-circle" aria-hidden="true" />
            Success
          </df-tag-button>
        </div>
      </section>

      <section id="df-tag-button-propagation" class="demo-group">
        <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
        <div id="df-tag-button-propagation-ancestor" class="demo-cell" (click)="onAncestorClick()">
          <df-tag-button
            id="df-tag-button-propagation-target"
            type="info"
            appearance="soft"
            aria-label="Info"
            (click)="onPrimary('propagation')"
          >
            Info
          </df-tag-button>
        </div>
      </section>

      <output id="tag-action-output" class="d-block mt-4">{{ actionText() }}</output>
      <output id="tag-ancestor-output" class="d-block mt-2">Ancestor clicks: {{ ancestorClicks() }}</output>
    </div>
  `
})
export class DfTagButtonBasic {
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
  readonly ancestorClicks = signal(0);
  private actionCount = 0;

  onPrimary(label: string): void {
    this.actionCount++;
    this.actionText.set(`The primary action of the ${label} tag button has been triggered (${this.actionCount})`);
  }

  onAncestorClick(): void {
    this.ancestorClicks.update((value) => value + 1);
  }
}
