import { Component, computed, inject, input } from '@angular/core';
import { DfOverflowTooltip } from '@design-factory/angular/tooltip/overflow';
import { DfTooltip } from '@design-factory/angular/tooltip';
import { BORDER_RADIUS_TOKENS } from './borderRaiusTokens';
import { NgOptimizedImage } from '@angular/common';
import { DfIconButton } from '@design-factory/angular/button';
import { ToastService } from '@design-factory/df-portal-common/services/toast';

@Component({
  selector: 'df-demo-token-example',
  imports: [DfOverflowTooltip, DfTooltip, NgOptimizedImage, DfIconButton],
  styles: [
    `
      .token-preview {
        aspect-ratio: 1;
        width: 36px;
      }
      .token-preview-light {
        background-color: var(--df-theme-neutral-0);
      }
      .token-preview-dark {
        background-color: var(--df-theme-neutral-100);
      }
      .token-preview-color {
        width: 24px;
        height: 24px;
      }
    `
  ],
  template: `
    <div class="border rounded-3 p-3 d-flex align-items-center gap-3">
      @if (darkValue(); as dark) {
        <div
          class="border rounded-2 flex-shrink-0 token-preview token-preview-light d-flex align-items-center justify-content-center"
          role="img"
          [attr.aria-label]="'Light: ' + value()"
          [title]="'Light: ' + value()"
        >
          <div class="token-preview-color" [style.background-color]="value()"></div>
        </div>
        <div
          class="border rounded-2 flex-shrink-0 token-preview token-preview-dark d-flex align-items-center justify-content-center"
          role="img"
          [attr.aria-label]="'Dark: ' + dark"
          [title]="'Dark: ' + dark"
        >
          <div class="token-preview-color" [style.background-color]="dark"></div>
        </div>
      } @else {
        <div class="border rounded-2 overflow-hidden flex-shrink-0 token-preview">
          @if (svgPath(); as svgPath) {
            <div class="w-100 h-100 position-relative">
              <img [ngSrc]="svgPath" alt="Graphic representation of the token" fill />
            </div>
          } @else if (type() === 'color') {
            <div class="w-100 h-100" [style.background-color]="value()"></div>
          } @else if (type() === 'dimension') {
            <div class="w-100 h-100 d-flex align-items-center justify-content-center bg-primary-subtle">
              <span class="fw-bold">{{ trimmedValue() }}</span>
            </div>
          } @else {
            <div class="w-100 h-100 d-flex align-items-center justify-content-center bg-primary-subtle">
              <span class="fa-light fa-text"></span>
            </div>
          }
        </div>
      }
      <div class="flex-grow-1 overflow-hidden">
        <div dfOverflowTooltip>{{ path() }}</div>
        <div dfOverflowTooltip class="text-neutral">
          @if (darkValue(); as dark) {
            Light: {{ value() }} / Dark: {{ dark }}
          } @else {
            {{ valueToShow() }}
          }
        </div>
      </div>
      @if (enableCopy()) {
        <button
          [dfTooltip]="tooltipCopyText()"
          dfIconButton
          appearance="text"
          [attr.aria-label]="tooltipCopyText()"
          class="fa-l fa-clipboard"
          (click)="copyValue()"
        ></button>
      }
    </div>
  `
})
export class DfdTokenExampleComponent {
  readonly toastService = inject(ToastService);
  readonly path = input.required<string>();
  readonly value = input.required<string>();
  readonly darkValue = input<string>();
  readonly figmaName = input<string>();
  readonly type = input<string>();
  readonly valueToShow = computed(() => `${this.value()}${this.figmaName() ? ' / ' + this.figmaName() : ''}`);
  readonly enableCopy = input<boolean>(true);
  readonly cssVar = computed(() => `--${this.path().replace(/\//g, '-')}`);

  readonly tooltipCopyText = computed(() => `Copy ${this.cssVar()}`);
  readonly trimmedValue = computed(() => (this.value().endsWith('px') ? this.value().slice(0, -2) : this.value()));

  readonly svgPath = computed(() => {
    return BORDER_RADIUS_TOKENS.has(this.path())
      ? `assets/img/foundation/design-tokens/svgs/${this.path().replace(/\//g, '_')}.svg`
      : '';
  });

  async copyValue() {
    try {
      await navigator.clipboard.writeText(this.cssVar());
    } catch {
      this.toastService.addToast(`Could not copy ${this.cssVar()}`, 'danger');
      return;
    }
    this.toastService.addToast(`${this.cssVar()} copied to clipboard`, 'success');
  }
}
