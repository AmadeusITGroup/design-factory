import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  contentChild,
  Directive,
  inject,
  input,
  TemplateRef,
  viewChild,
  ViewEncapsulation
} from '@angular/core';
import { DfFormFieldControl, DfFormFieldControlReference } from '@design-factory/angular/form-field';
import { ɵDfRadioGroupHost, ɵDfRadioHost, ɵDfRadioHostInput, ɵuseDfRadioStyles } from '@design-factory/angular/radio';
import {
  booleanUndefinedAttribute,
  suppressInitialTransition,
  useComponentStyles
} from '@design-factory/angular/internals';
import { DfCard, DfCardBody, DfCardHeader } from './card';
import { ɵDfCardChoiceContext, ɵDfCardChoiceContextValue } from './card-choice-context';

/**
 * Shared styles for the card radio component.
 *
 * @internal
 */
@Component({
  selector: 'df-card-radio-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/card/radio';",
  template: ''
})
class DfCardRadioStyles {}

/**
 * Hook to apply the shared card radio styles to a component.
 *
 * @internal
 */
function useDfCardRadioStyles(): void {
  useComponentStyles(DfCardRadioStyles);
}

/**
 * Card-only ARIA composition; the shared radio host and input remain unchanged.
 *
 * @since 22.1
 * @internal
 */
@Directive({
  providers: [{ provide: ɵDfRadioHost, useExisting: ɵDfCardRadioContainer }]
})
export class ɵDfCardRadioContainer<TValue = unknown> extends ɵDfRadioHost<TValue> {
  readonly header = contentChild(DfCardHeader);
  private readonly body = contentChild(DfCardBody);

  /**
   * IDs describing the native radio, appended after the projected card body's ID.
   */
  // eslint-disable-next-line @angular-eslint/no-input-rename -- Exposes the native ARIA attribute name.
  readonly ariaDescribedBy = input<string>(undefined, { alias: 'aria-describedby' });
  readonly ariaLabelledbyApplied = computed(() => this.ariaLabelledby() || this.header()?.id() || null);
  readonly effectiveAriaDescribedBy = computed(
    () => [this.body()?.id(), this.ariaDescribedBy()].filter(Boolean).join(' ') || null
  );
}

/**
 * Applies card-specific ARIA values to the native radio.
 *
 * @since 22.1
 * @internal
 */
@Directive({
  selector: 'input[type=radio][dfCardRadioInput]',
  host: {
    '[attr.aria-labelledby]': 'cardRadioHost.ariaLabel() ? null : cardRadioHost.ariaLabelledbyApplied()',
    '[attr.aria-describedby]': 'cardRadioHost.effectiveAriaDescribedBy()'
  }
})
export class ɵDfCardRadioInput extends ɵDfRadioHostInput {
  private readonly cardRadioHost = inject(ɵDfCardRadioContainer);
}

/** Single-choice cards with the same native radio and form behavior as `df-radio-group`. @since 22.1 */
@Component({
  selector: 'df-card-radio-group',
  hostDirectives: [
    {
      directive: ɵDfRadioGroupHost,
      inputs: ['value', 'name', 'disabled', 'id', 'required', 'alwaysShowInvalid', 'aria-describedby'],
      outputs: ['valueChange', 'touch']
    }
  ],
  host: { class: 'df-card-radio-group' },
  template: '<ng-content />'
})
export class DfCardRadioGroup<TValue = unknown> implements DfFormFieldControlReference {
  constructor() {
    useDfCardRadioStyles();
  }

  private readonly radioGroupHost = inject(ɵDfRadioGroupHost<TValue>, { self: true });
  /** @internal */
  readonly formFieldControl: DfFormFieldControl = this.radioGroupHost;
  /**
   * Hides child radio indicators unless a card explicitly overrides this setting.
   * Headerless cards always hide their indicator.
   *
   * @defaultValue `false`
   */
  readonly hideRadioButton = input(false, { transform: booleanAttribute });

  /** Focuses the selected enabled radio, or the first enabled radio if none is selected. */
  focus(options?: FocusOptions): void {
    this.radioGroupHost.focus(options);
  }
}

/** A card selected by a native radio input; project a `df-card-header` to name it. @since 22.1 */
@Component({
  selector: 'df-card-radio',
  imports: [DfCard, NgTemplateOutlet, ɵDfCardRadioInput],
  providers: [{ provide: ɵDfCardChoiceContext, useFactory: () => inject(DfCardRadio)['choiceContext'] }],
  hostDirectives: [
    {
      directive: ɵDfCardRadioContainer,
      inputs: ['id', 'aria-label', 'aria-labelledby', 'aria-describedby', 'value', 'disabled']
    }
  ],
  host: {
    class: 'df-card-radio',
    '[class.df-card-disabled]': 'radioHost.effectiveDisabled()',
    // Marks the whole card disabled so projected text is exempt from contrast, not just the native input.
    '[attr.aria-disabled]': 'radioHost.effectiveDisabled() ? true : null',
    '[class.df-card-selected]': 'radioHost.effectiveChecked()',
    '[class.df-card-hide-indicator]': 'effectiveHideIndicator()'
  },
  template: `
    <ng-template #inputControl>
      <input type="radio" class="df-radio-input" dfCardRadioInput />
    </ng-template>
    @if (!radioHost.header()) {
      <ng-container [ngTemplateOutlet]="inputControl" />
    }
    <df-card [borderless]="borderless()">
      <ng-content />
    </df-card>
    <label
      class="df-card-choice-hit-area"
      [for]="radioHost.id()"
      aria-hidden="true"
      (mousedown)="$event.preventDefault()"
    ></label>
  `
})
export class DfCardRadio<TValue = unknown> {
  private readonly radioHost = inject(ɵDfCardRadioContainer<TValue>, { self: true });
  private readonly group = inject(DfCardRadioGroup<TValue>);
  private readonly inputTemplate = viewChild<TemplateRef<unknown>>('inputControl');

  private readonly choiceContext: ɵDfCardChoiceContextValue = {
    header: this.radioHost.header,
    inputTemplate: this.inputTemplate
  };

  /**
   * Hides the card border.
   *
   * @defaultValue `false`
   */
  readonly borderless = input(false, { transform: booleanAttribute });
  /**
   * Hides the radio indicator. When undefined, inherits the group setting.
   * Without a `df-card-header`, the indicator stays hidden regardless of this input.
   */
  readonly hideRadioButton = input(undefined, { transform: booleanUndefinedAttribute });
  private readonly effectiveHideIndicator = computed(
    () => !this.radioHost.header() || (this.hideRadioButton() ?? this.group.hideRadioButton())
  );

  constructor() {
    suppressInitialTransition();
    ɵuseDfRadioStyles();
    useDfCardRadioStyles();
  }

  /** Moves focus to the native radio, including when its indicator is hidden. */
  focus(options?: FocusOptions): void {
    this.radioHost.focus(options);
  }
}
