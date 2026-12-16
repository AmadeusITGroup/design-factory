import { Component, contentChild, Directive, forwardRef, inject, input, ViewEncapsulation } from '@angular/core';
import { ɵDfInputHost } from './input';
import { DfFormField } from '@design-factory/angular/form-field';
import { DfIconButton } from '@design-factory/angular/button';
import { ɵxmark } from '@design-factory/angular/icon';

/**
 * A directive that can be used to add an element at the start of an input group.
 * This should be on a button, dropdowns, select or a {@link DfAddonText} component.
 *
 * @since 22.1
 */
@Directive({
  selector: '[dfAddonStart]',
  host: {
    class: 'df-addon'
  }
})
export class DfAddonStart {}

/**
 * A directive that can be used to add an element at the end of an input group.
 * This should be on a button, dropdowns, select or a {@link DfAddonText} component.
 *
 * @since 22.1
 */
@Directive({
  selector: '[dfAddonEnd]',
  host: {
    class: 'df-addon'
  }
})
export class DfAddonEnd {}

/**
 * A component that can be used to add text at the start or end of an input group.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-addon-text',
  host: {
    class: 'df-addon-text',
    '[class.df-addon-text-sm]': 'size() === "sm"',
    '[class.df-addon-text-lg]': 'size() === "lg"'
  },
  template: '<ng-content />'
})
export class DfAddonText {
  private readonly size = inject(DfInputGroup)['sizeApplied'];
}

/**
 * A component that can be used to add a clear button inside an input group. This button will clear the input value when clicked.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-input-clear',
  host: {
    class: 'df-input-clear'
  },
  imports: [DfIconButton],
  template: `
    @if (!dfInputHost().empty()) {
      <button
        dfIconButton
        variant="neutral"
        appearance="text"
        transparent
        [attr.aria-label]="ariaLabel()"
        [size]="size()"
        [icon]="xmarkIcon"
        [disabled]="dfInputHost().disabled() || dfInputHost().readonly()"
        (click)="dfInputHost().reset(); dfInputHost().focus()"
      ></button>
    }
  `
})
export class DfInputClear {
  private readonly xmarkIcon = ɵxmark;

  private readonly inputGroup = inject(DfInputGroup);
  private readonly dfInputHost = this.inputGroup['dfInputHost'];
  private readonly size = this.inputGroup['sizeApplied'];

  /**
   * The aria-label for the clear button.
   */
  readonly ariaLabel = input($localize`:@@df.input.clear:Clear input`, { alias: 'aria-label' });
}

/**
 * The input group component is used to group an input with other elements, such as an icon prefix or a clear button.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-input-group',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'df-input-group',
    '[class.df-input-group-sm]': 'sizeApplied() === "sm"',
    '[class.df-input-group-lg]': 'sizeApplied() === "lg"'
  },
  styles: "@use '@design-factory/components-styles/input-group';",
  template: `
    <ng-content select="[dfAddonStart]" />
    <!-- eslint-disable-next-line @angular-eslint/template/interactive-supports-focus, @angular-eslint/template/click-events-have-key-events -->
    <div class="df-input-container" (click)="dfInputHost()['focus']()">
      <ng-content />
    </div>
    <ng-content select="[dfAddonEnd]" />
  `
})
export class DfInputGroup {
  private readonly dfInputHost = contentChild.required<ɵDfInputHost>(forwardRef(() => ɵDfInputHost));

  private readonly formField = inject(DfFormField, { optional: true });

  /**
   * The size of the input group. This will be applied to the input.
   */
  readonly size = input<'sm' | 'md' | 'lg'>();
  private readonly sizeApplied = () => this.size() ?? this.formField?.['sizeApplied']() ?? 'md';
}
