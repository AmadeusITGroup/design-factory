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
import {
  DfCheckboxGroup,
  ɵDfCheckboxGroupToken,
  ɵDfCheckboxHost,
  ɵDfCheckboxHostInput,
  ɵuseDfCheckboxStyles
} from '@design-factory/angular/checkbox';
import { DfFormFieldControl, DfFormFieldControlReference } from '@design-factory/angular/form-field';
import { booleanUndefinedAttribute, useComponentStyles } from '@design-factory/angular/internals';
import { DfCard, DfCardBody, DfCardHeader } from './card';
import { ɵDfCardChoiceContext, ɵDfCardChoiceContextValue } from './card-choice-context';

/**
 * Shared styles for the card checkbox component.
 *
 * @internal
 */
@Component({
  selector: 'df-card-checkbox-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/card/checkbox';",
  template: ''
})
class DfCardCheckboxStyles {}

/**
 * Hook to apply the shared card checkbox styles to a component.
 *
 * @internal
 */
function useDfCardCheckboxStyles(): void {
  useComponentStyles(DfCardCheckboxStyles);
}

/**
 * Card-only ARIA composition; the shared checkbox host retains its ordinary label behavior.
 *
 * @since 22.1
 * @internal
 */
@Directive({
  providers: [
    { provide: ɵDfCheckboxHost, useExisting: ɵDfCardCheckboxContainer },
    { provide: DfFormFieldControl, useExisting: ɵDfCardCheckboxContainer }
  ]
})
export class ɵDfCardCheckboxContainer extends ɵDfCheckboxHost {
  readonly header = contentChild(DfCardHeader);
  private readonly body = contentChild(DfCardBody);

  override readonly ariaLabelledbyApplied = computed(() => {
    if (this.ariaLabelledby()) {
      return this.ariaLabelledby();
    }
    return (
      [this.hasAssociatedLabel() ? this.associatedLabelId() : null, this.header()?.id()].filter(Boolean).join(' ') ||
      null
    );
  });

  override readonly effectiveAriaDescribedBy = computed(
    () => [this.body()?.id(), this.ariaDescribedByApplied()].filter(Boolean).join(' ') || null
  );
}

/** Groups independently selected checkbox cards, including aggregate form validation. @since 22.1 */
@Component({
  selector: 'df-card-checkbox-group',
  providers: [
    { provide: DfFormFieldControl, useExisting: DfCardCheckboxGroup },
    { provide: ɵDfCheckboxGroupToken, useExisting: DfCardCheckboxGroup }
  ],
  host: { class: 'df-card-checkbox-group' },
  template: '<ng-content />'
})
export class DfCardCheckboxGroup extends DfCheckboxGroup {
  constructor() {
    super();
    useDfCardCheckboxStyles();
  }

  /**
   * Hides child checkbox indicators unless a card explicitly overrides this setting.
   * Headerless cards always hide their indicator.
   *
   * @defaultValue `false`
   */
  readonly hideCheckboxButton = input(false, { transform: booleanAttribute });
}

/**
 * A card selected by a native checkbox input; project a `df-card-header` to name it.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-card-checkbox',
  imports: [DfCard, NgTemplateOutlet, ɵDfCheckboxHostInput],
  providers: [{ provide: ɵDfCardChoiceContext, useFactory: () => inject(DfCardCheckbox)['choiceContext'] }],
  hostDirectives: [
    {
      directive: ɵDfCardCheckboxContainer,
      inputs: [
        'id',
        'checked',
        'disabled',
        'required',
        'alwaysShowInvalid',
        'aria-label',
        'aria-labelledby',
        'aria-describedby'
      ],
      outputs: ['checkedChange', 'touch']
    }
  ],
  host: {
    class: 'df-card-checkbox',
    '[class.df-card-disabled]': 'checkboxHost.effectiveDisabled()',
    // Marks the whole card disabled so projected text is exempt from contrast, not just the native input.
    '[attr.aria-disabled]': 'checkboxHost.effectiveDisabled() ? true : null',
    '[class.df-card-selected]': 'checkboxHost.checked()',
    '[class.df-card-hide-indicator]': 'effectiveHideIndicator()'
  },
  template: `
    <ng-template #inputControl>
      <input type="checkbox" class="df-checkbox-input" dfCheckboxHostInput />
    </ng-template>
    @if (!checkboxHost.header()) {
      <ng-container [ngTemplateOutlet]="inputControl" />
    }
    <df-card [borderless]="borderless()">
      <ng-content />
    </df-card>
    <label
      class="df-card-choice-hit-area"
      [for]="checkboxHost.id()"
      aria-hidden="true"
      (mousedown)="$event.preventDefault()"
    ></label>
  `
})
export class DfCardCheckbox implements DfFormFieldControlReference {
  constructor() {
    ɵuseDfCheckboxStyles();
    useDfCardCheckboxStyles();
  }

  private readonly checkboxHost = inject(ɵDfCardCheckboxContainer, { self: true });
  /** @internal */
  readonly formFieldControl: DfFormFieldControl = this.checkboxHost;
  private readonly group = inject(DfCardCheckboxGroup, { optional: true });
  private readonly inputTemplate = viewChild<TemplateRef<unknown>>('inputControl');

  private readonly choiceContext: ɵDfCardChoiceContextValue = {
    header: this.checkboxHost.header,
    inputTemplate: this.inputTemplate
  };

  /**
   * Hides the card border.
   *
   * @defaultValue `false`
   */
  readonly borderless = input(false, { transform: booleanAttribute });
  /**
   * Hides the checkbox indicator. When undefined, inherits the group setting or defaults to false.
   * Without a `df-card-header`, the indicator stays hidden regardless of this input.
   */
  readonly hideCheckboxButton = input(undefined, { transform: booleanUndefinedAttribute });
  private readonly effectiveHideIndicator = computed(
    () => !this.checkboxHost.header() || (this.hideCheckboxButton() ?? this.group?.hideCheckboxButton() ?? false)
  );

  /** Moves focus to the native checkbox, including when its indicator is hidden. */
  focus(options?: FocusOptions): void {
    this.checkboxHost.focus(options);
  }
}
