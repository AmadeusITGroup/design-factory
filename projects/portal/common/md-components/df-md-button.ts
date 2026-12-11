import { NgTemplateOutlet } from '@angular/common';
import { booleanAttribute, Component, input, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfButton, DfButtonAppearance, DfButtonSize, DfButtonVariant } from '@design-factory/angular/button';

@Component({
  selector: 'df-md-button',
  template: `
    <ng-template #content>
      <ng-content />
    </ng-template>
    @if (href()) {
      <a
        dfButton
        [disabled]="disabled()"
        [variant]="variant()"
        [appearance]="appearance()"
        [size]="size()"
        [href]="href()"
      >
        <ng-container *ngTemplateOutlet="content" />
      </a>
    } @else if (routerlink()) {
      <a
        dfButton
        [disabled]="disabled()"
        [variant]="variant()"
        [appearance]="appearance()"
        [size]="size()"
        [routerLink]="routerlink()"
      >
        <ng-container *ngTemplateOutlet="content" />
      </a>
    } @else {
      <button dfButton [disabled]="disabled()" [variant]="variant()" [appearance]="appearance()" [size]="size()">
        <ng-container *ngTemplateOutlet="content" />
      </button>
    }
  `,
  imports: [DfButton, RouterLink, NgTemplateOutlet],
  encapsulation: ViewEncapsulation.None
})
export class MdButton {
  readonly variant = input<DfButtonVariant>('primary');
  readonly appearance = input<DfButtonAppearance>('solid');
  readonly size = input<DfButtonSize>('md');

  readonly href = input<string>();
  readonly routerlink = input<string | readonly unknown[] | null>();

  readonly disabled = input(false, { transform: booleanAttribute });
}
