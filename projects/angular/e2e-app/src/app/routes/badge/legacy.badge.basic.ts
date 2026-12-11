import { Component, input } from '@angular/core';

@Component({
  selector: 'app-legacy-badge-basic',
  styles: `
    .badge-demo-container {
      --badge-demo-visual-background: chartreuse;
      --badge-demo-background: var(--badge-demo-visual-background);

      background-color: var(--badge-demo-background);
    }

    :host-context([data-df-theme='dark']) .badge-demo-container {
      --badge-demo-visual-background: #3f5f00;
    }

    .badge-demo-container[data-surface='default'] {
      --badge-demo-background: var(--df-color-inert-neutral-main-background);
    }
  `,
  template: `
    <div class="badge-demo-container p-3" [attr.data-surface]="surface()">
      <h2 class="h6">Colors</h2>
      <section id="badge-color" class="d-inline-flex flex-column gap-4 mb-4">
        <div>
          <div id="badge-color-solid" class="d-inline-flex flex-wrap gap-3">
            @for (badge of solidBadges; track badge.id) {
              <div [id]="'badge-color-' + badge.id" class="p-3 d-inline-flex">
                <span class="badge rounded-pill" [class]="badge.color">{{ badge.label }}</span>
              </div>
            }
            <span id="badge-color-white-wrapper" class="p-3 bg-neutral d-inline-flex">
              <span class="badge rounded-pill bg-white">White</span>
            </span>
          </div>
        </div>
        <div>
          <div id="badge-color-soft" class="d-inline-flex flex-wrap gap-3">
            @for (badge of softBadges; track badge.id) {
              <div [id]="'badge-color-' + badge.id + '-soft'" class="p-3 d-inline-flex">
                <span class="badge rounded-pill" [class]="badge.color">{{ badge.label }}</span>
              </div>
            }
          </div>
        </div>
      </section>

      <h2 class="h6">Outline</h2>
      <section id="badge-outline" class="mb-4">
        <div id="badge-outline-default" class="d-inline-flex flex-wrap gap-3">
          @for (badge of outlineBadges; track badge.id) {
            <div [id]="'badge-outline-' + badge.id" class="p-3 d-inline-flex">
              <span class="badge rounded-pill" [class]="'df-badge-outline-' + badge.id">{{ badge.label }}</span>
            </div>
          }
        </div>
      </section>

      <h2 class="h6">Icon</h2>
      <section id="badge-icon" class="d-inline-flex flex-column gap-4 mb-4">
        <div>
          <div id="badge-icon-default" class="d-inline-flex flex-wrap gap-3">
            @for (badge of badgeIconDefault; track badge.id) {
              <div [id]="badge.id" class="p-3 d-inline-flex">
                <span class="badge" [class]="badge.badgeClass">
                  <span [class]="badge.iconClass + ' df-badge-icon'"></span>{{ badge.label }}
                </span>
              </div>
            }
          </div>
        </div>

        <div>
          <div id="badge-icon-soft" class="d-inline-flex flex-wrap gap-3">
            @for (badge of badgeIconSoft; track badge.id) {
              <div [id]="badge.id" class="p-3 d-inline-flex">
                <span class="badge" [class]="badge.badgeClass">
                  <span [class]="badge.iconClass + ' df-badge-icon'"></span>{{ badge.label }}
                </span>
              </div>
            }
          </div>
        </div>

        <div>
          <div id="badge-icon-mixed" class="d-inline-flex flex-wrap gap-3">
            @for (badge of badgeIconMixed; track badge.id) {
              <div [id]="badge.id" class="p-3 d-inline-flex">
                <span class="badge rounded-pill" [class]="badge.badgeClass">
                  <span [class]="badge.iconClass + ' df-badge-icon'"></span>{{ badge.label }}
                </span>
              </div>
            }
          </div>
        </div>
      </section>

      <h2 class="h6">Dot</h2>
      <section id="badge-dot" class="d-inline-flex flex-wrap gap-3 mb-4">
        @for (badge of solidBadges; track badge.id) {
          <div [id]="'badge-dot-' + badge.id" class="p-3 d-inline-flex">
            <span class="badge df-badge-dot" [class]="badge.color">{{ badge.label }}</span>
          </div>
        }
      </section>
    </div>
  `
})
export class LegacyBadgeBasic {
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
  readonly badgeIconDefault = [
    {
      id: 'badge-icon-info',
      badgeClass: 'rounded-pill bg-info',
      iconClass: 'fa-light fa-info-circle',
      label: 'Info'
    },
    {
      id: 'badge-icon-error',
      badgeClass: 'bg-danger',
      iconClass: 'fa-light fa-minus-octagon',
      label: 'Error'
    }
  ];
  readonly badgeIconSoft = [
    {
      id: 'badge-icon-info-soft',
      badgeClass: 'rounded-pill bg-info-soft',
      iconClass: 'fa-light fa-info-circle',
      label: 'Info'
    },
    {
      id: 'badge-icon-error-soft',
      badgeClass: 'bg-danger-soft',
      iconClass: 'fa-light fa-minus-octagon',
      label: 'Error'
    }
  ];
  readonly badgeIconMixed = [
    {
      id: 'badge-icon-mixed-warning',
      badgeClass: 'bg-neutral-soft',
      iconClass: 'fa-solid fa-exclamation-triangle text-warning',
      label: 'Warning'
    },
    {
      id: 'badge-icon-mixed-info',
      badgeClass: 'bg-neutral-soft',
      iconClass: 'fa-solid fa-info-circle text-info',
      label: 'Info'
    },
    {
      id: 'badge-icon-mixed-success',
      badgeClass: 'bg-neutral-soft',
      iconClass: 'fa-solid fa-check-circle text-success',
      label: 'Success'
    },
    {
      id: 'badge-icon-mixed-danger',
      badgeClass: 'bg-neutral-soft',
      iconClass: 'fa-solid fa-minus-circle text-danger',
      label: 'Danger'
    }
  ];
}
