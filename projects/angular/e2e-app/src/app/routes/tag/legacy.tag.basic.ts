import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-legacy-tag-basic',
  styles: `
    .tag-demo-container {
      --tag-demo-visual-background: chartreuse;
      --tag-demo-background: var(--tag-demo-visual-background);

      background-color: var(--tag-demo-background);
    }

    :host-context([data-df-theme='dark']) .tag-demo-container {
      --tag-demo-visual-background: #3f5f00;
    }

    .tag-demo-container[data-surface='default'] {
      --tag-demo-background: var(--df-color-inert-neutral-main-background);
    }
  `,
  template: `
    <div class="tag-demo-container p-3" [attr.data-surface]="surface()">
      <h2 class="h6">Tag</h2>
      <section id="tag-closable" class="d-flex flex-column gap-4 mb-4">
        <div>
          <div id="tag-closable-basic" class="d-inline-flex flex-wrap gap-3">
            @for (badge of solidBadges; track badge.id) {
              <div [id]="'tag-closable-' + badge.id" class="p-3 d-inline-flex">
                <div class="badge rounded-pill df-closable" [class]="badge.color">
                  {{ badge.label }}
                  <button
                    type="button"
                    [attr.aria-label]="'Close badge ' + badge.label"
                    (click)="onAction('basic ' + badge.id, true)"
                  >
                    <span aria-hidden="true" class="fa-light fa-times"></span>
                  </button>
                </div>
              </div>
            }
            <span id="tag-closable-white-wrapper" class="p-3 bg-neutral d-inline-flex">
              <div class="badge rounded-pill df-closable bg-white">
                White
                <button type="button" aria-label="Close badge white" (click)="onAction('basic white', true)">
                  <span aria-hidden="true" class="fa-light fa-times"></span>
                </button>
              </div>
            </span>
          </div>
        </div>

        <div>
          <div id="tag-closable-soft" class="d-inline-flex flex-wrap gap-3">
            @for (badge of softBadges; track badge.id) {
              <div [id]="'tag-closable-' + badge.id + '-soft'" class="p-3 d-inline-flex">
                <div class="badge rounded-pill df-closable" [class]="badge.color">
                  {{ badge.label }}
                  <button
                    type="button"
                    [attr.aria-label]="'Close badge ' + badge.label + ' in soft'"
                    (click)="onAction('basic ' + badge.id + ' in soft', true)"
                  >
                    <span aria-hidden="true" class="fa-light fa-times"></span>
                  </button>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <h2 class="h6">Tag button</h2>
      <section id="tag-interactive" class="d-flex flex-column gap-4 mb-4">
        <div>
          <div id="tag-interactive-status" class="d-inline-flex flex-wrap gap-3">
            @for (badge of solidBadges; track badge.id) {
              <div [id]="'tag-interactive-' + badge.id" class="p-3 d-inline-flex">
                <span
                  class="badge"
                  [class]="badge.color"
                  role="button"
                  tabindex="0"
                  (click)="onClick(badge.label)"
                  (keyup)="onKey(badge.label, $event)"
                  >{{ badge.label }}</span
                >
              </div>
            }
            <span id="tag-interactive-white-wrapper" class="p-3 bg-neutral d-inline-flex">
              <span
                class="badge bg-white"
                role="button"
                tabindex="0"
                (click)="onClick('White')"
                (keyup)="onKey('White', $event)"
                >White</span
              >
            </span>
          </div>
        </div>

        <div>
          <div id="tag-interactive-soft" class="d-inline-flex flex-wrap gap-3">
            @for (badge of softBadges; track badge.id) {
              <div [id]="'tag-interactive-' + badge.id + '-soft'" class="p-3 d-inline-flex">
                <span
                  class="badge"
                  [class]="badge.color"
                  role="button"
                  tabindex="0"
                  (click)="onClick(badge.label + ' in soft')"
                  (keyup)="onKey(badge.label + ' in soft', $event)"
                  >{{ badge.label }}</span
                >
              </div>
            }
          </div>
        </div>
      </section>

      <h2 class="h6">Tag button closable</h2>
      <section id="tag-closable-interactive-section" class="d-flex flex-column gap-4 mb-4">
        <div>
          <div id="tag-closable-interactive" class="d-inline-flex flex-column gap-3">
            <div class="d-flex flex-wrap gap-3">
              @for (badge of solidBadges; track badge.id) {
                <div [id]="'tag-closable-interactive-' + badge.id" class="p-3 d-inline-flex">
                  <div
                    class="badge df-closable"
                    [class]="badge.color"
                    role="group"
                    tabindex="0"
                    [attr.aria-label]="
                      'Interactive badge ' +
                      badge.label +
                      '. Press Enter to trigger the interactive action or Backspace or Del to trigger the close action'
                    "
                    (keyup)="onKey('interactive ' + badge.id, $event)"
                  >
                    <span aria-hidden="true" role="button" (click)="onAction('interactive ' + badge.id, false)">{{
                      badge.label
                    }}</span>
                    <button
                      type="button"
                      aria-hidden="true"
                      tabindex="-1"
                      (click)="onAction('interactive ' + badge.id, true)"
                    >
                      <span class="fa-light fa-times"></span>
                    </button>
                  </div>
                </div>
              }
            </div>
            <div id="tag-closable-interactive-soft" class="d-flex flex-wrap gap-3">
              @for (badge of softBadges; track badge.id) {
                <div [id]="'tag-closable-interactive-' + badge.id + '-soft'" class="p-3 d-inline-flex">
                  <div
                    class="badge df-closable"
                    [class]="badge.color"
                    role="group"
                    tabindex="0"
                    [attr.aria-label]="
                      'Interactive badge ' +
                      badge.label +
                      ' in soft. Press Enter to trigger the interactive action or Backspace or Del to trigger the close action'
                    "
                    (keyup)="onKey('interactive ' + badge.id + ' in soft', $event)"
                  >
                    <span
                      aria-hidden="true"
                      role="button"
                      (click)="onAction('interactive ' + badge.id + ' in soft', false)"
                      >{{ badge.label }}</span
                    >
                    <button
                      type="button"
                      aria-hidden="true"
                      tabindex="-1"
                      (click)="onAction('interactive ' + badge.id + ' in soft', true)"
                    >
                      <span class="fa-light fa-times"></span>
                    </button>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      <h2 class="h6">Outline</h2>
      <section id="tag-outline" class="d-flex flex-column gap-5 mb-4">
        <div>
          <div id="tag-outline-closable" class="d-inline-flex flex-wrap gap-3">
            @for (badge of outlineBadges; track badge.id) {
              <div [id]="'tag-outline-closable-' + badge.id" class="p-3 d-inline-flex">
                <div class="badge rounded-pill df-closable" [class]="'df-badge-outline-' + badge.id">
                  {{ badge.label }}
                  <button
                    type="button"
                    [attr.aria-label]="'Close badge ' + badge.label"
                    (click)="onAction(badge.id + ' outline', true)"
                  >
                    <span aria-hidden="true" class="fa-light fa-times"></span>
                  </button>
                </div>
              </div>
            }
          </div>
        </div>

        <div>
          <div id="tag-outline-interactive" class="d-inline-flex flex-wrap gap-3">
            @for (badge of outlineBadges; track badge.id) {
              <div [id]="'tag-outline-interactive-' + badge.id" class="p-3 d-inline-flex">
                <span
                  class="badge"
                  [class]="'df-badge-outline-' + badge.id"
                  role="button"
                  tabindex="0"
                  (click)="onAction(badge.label, false)"
                  (keyup)="onKey(badge.label, $event)"
                  >{{ badge.label }}</span
                >
              </div>
            }
          </div>
        </div>

        <div>
          <div id="tag-outline-interactive-closable" class="d-inline-flex flex-wrap gap-3">
            @for (badge of outlineBadges; track badge.id) {
              <div [id]="'tag-outline-interactive-closable-' + badge.id" class="p-3 d-inline-flex">
                <div
                  class="badge df-closable"
                  [class]="'df-badge-outline-' + badge.id"
                  role="group"
                  tabindex="0"
                  [attr.aria-label]="
                    'Interactive badge ' +
                    badge.label +
                    '. Press Enter to trigger the interactive action or Backspace or Del to trigger the close action'
                  "
                  (keyup)="onKey('Interactive Closable ' + badge.label, $event)"
                >
                  <span
                    aria-hidden="true"
                    role="button"
                    (click)="onAction('Interactive Closable ' + badge.label, false)"
                    >{{ badge.label }}</span
                  >
                  <button
                    type="button"
                    aria-hidden="true"
                    tabindex="-1"
                    (click)="onAction('Interactive Closable ' + badge.label, true)"
                  >
                    <span class="fa-light fa-times"></span>
                  </button>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <h2 class="h6">Icon</h2>
      <section id="tag-icon" class="d-flex flex-column gap-4 mb-4">
        <div>
          <div id="tag-icon-default" class="d-inline-flex flex-wrap gap-3">
            @for (tag of tagIcons; track tag.id) {
              <div [id]="tag.id" class="p-3 d-inline-flex">
                @if (tag.interactive) {
                  <div
                    class="badge"
                    [class]="tag.badgeClass"
                    role="group"
                    tabindex="0"
                    [attr.aria-label]="tag.ariaLabel"
                  >
                    <span aria-hidden="true" role="button"
                      ><span [class]="tag.iconClass + ' df-badge-icon'"></span>{{ tag.label }}</span
                    >
                    <button aria-hidden="true" tabindex="-1" type="button">
                      <span class="fa-light fa-times"></span>
                    </button>
                  </div>
                } @else {
                  <div class="badge" [class]="tag.badgeClass">
                    <span [class]="tag.iconClass + ' df-badge-icon'"></span>{{ tag.label }}
                    <button [attr.aria-label]="tag.ariaLabel" type="button">
                      <span aria-hidden="true" class="fa-light fa-times"></span>
                    </button>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </section>

      <output id="tag-action-output" class="d-block mt-4">{{ tagActionText() }}</output>
    </div>
  `
})
export class LegacyTagBasic {
  readonly surface = input('visual');
  readonly solidBadges = [
    { id: 'success', label: 'Success', color: 'bg-success' },
    { id: 'error', label: 'Error', color: 'bg-danger' },
    { id: 'warning', label: 'Warning', color: 'bg-warning' },
    { id: 'info', label: 'Info', color: 'bg-info' },
    { id: 'neutral', label: 'Neutral', color: 'bg-neutral' },
    { id: 'chromatic1', label: 'Chromatic1', color: 'bg-chromatic1' },
    { id: 'chromatic2', label: 'Chromatic2', color: 'bg-chromatic2' },
    { id: 'tip', label: 'Tip', color: 'bg-tip' }
  ];
  readonly softBadges = this.solidBadges.map((badge) => ({ ...badge, color: `${badge.color}-soft` }));
  readonly outlineBadges = [
    { id: 'success', label: 'Success' },
    { id: 'danger', label: 'Danger' },
    { id: 'warning', label: 'Warning' },
    { id: 'info', label: 'Info' },
    { id: 'neutral', label: 'Neutral' },
    { id: 'chromatic1', label: 'Chromatic1' },
    { id: 'chromatic2', label: 'Chromatic2' },
    { id: 'tip', label: 'Tip' }
  ];
  readonly tagIcons = [
    {
      id: 'tag-icon-warning-closable',
      interactive: false,
      badgeClass: 'rounded-pill df-closable bg-warning',
      iconClass: 'fa-light fa-exclamation-triangle',
      label: 'Warning',
      ariaLabel: 'Close badge warning'
    },
    {
      id: 'tag-icon-success-interactive-closable',
      interactive: true,
      badgeClass: 'df-closable bg-success',
      iconClass: 'fa-light fa-check-circle',
      label: 'Success',
      ariaLabel:
        'Interactive badge success. Press Enter to trigger the interactive action or Backspace or Del to trigger the close action'
    },
    {
      id: 'tag-icon-warning-soft-closable',
      interactive: false,
      badgeClass: 'rounded-pill df-closable bg-warning-soft',
      iconClass: 'fa-light fa-exclamation-triangle',
      label: 'Warning',
      ariaLabel: 'Close badge warning in soft'
    },
    {
      id: 'tag-icon-success-soft-interactive-closable',
      interactive: true,
      badgeClass: 'df-closable bg-success-soft',
      iconClass: 'fa-light fa-check-circle',
      label: 'Success',
      ariaLabel:
        'Interactive badge success in soft. Press Enter to trigger the interactive action or Backspace or Del to trigger the close action'
    }
  ];
  readonly tagActionText = signal('');

  onClick(text: string): void {
    this.onAction(text, false);
  }

  onAction(text: string, close: boolean): void {
    this.tagActionText.set(
      `
The ${close ? 'close' : 'interactive'} action of the ${text} badge has been triggered
`
    );
  }

  onKey(text: string, event: KeyboardEvent): void {
    if (event.code === 'Enter') {
      this.onAction(text, false);
    } else if (event.code === 'Delete' || event.code === 'Backspace') {
      this.onAction(text, true);
    }
  }
}
