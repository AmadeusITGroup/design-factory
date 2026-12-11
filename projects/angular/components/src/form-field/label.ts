import { booleanAttribute, Component, computed, effect, inject, input, ViewEncapsulation } from '@angular/core';
import { DfFormField } from './form-field';
import { DfFormFieldControl, DfFormFieldControlReference } from './form-field-control';
import { DfTooltip } from '@design-factory/angular/tooltip';
import { DfIcon, ɵcircleInfo } from '@design-factory/angular/icon';
import { generateId } from '@design-factory/core/utils/id';

/**
 * Labels a form field control.
 *
 * Use the label inside a {@link DfFormField} for automatic control association, or use it
 * standalone and set {@link DfLabel.for | for} to a control ID or {@link DfFormFieldControl}.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-label',
  template: `
    <label
      class="df-label"
      [attr.id]="id()"
      [attr.for]="forApplied()"
      [class.df-label-sm]="sizeApplied() === 'sm'"
      [class.df-label-lg]="sizeApplied() === 'lg'"
    >
      <ng-content />
    </label>
    @if (requiredApplied()) {
      <span class="df-label-mandatory-indicator" aria-hidden="true">*</span>
    }
    @if (infoTooltip()) {
      <span
        role="button"
        tabindex="0"
        class="df-label-info-tooltip-icon"
        [attr.aria-label]="infoAriaLabel()"
        [dfTooltip]="infoTooltip()"
        [dfTooltipSize]="sizeApplied()"
        [class.df-label-info-tooltip-icon-sm]="sizeApplied() === 'sm'"
        [class.df-label-info-tooltip-icon-lg]="sizeApplied() === 'lg'"
      >
        <df-icon [icon]="infoCircleIcon" />
      </span>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/label';",
  imports: [DfTooltip, DfIcon],
  host: {
    '[attr.id]': 'null',
    class: 'df-label-container'
  }
})
export class DfLabel {
  private readonly infoCircleIcon = ɵcircleInfo;

  private readonly formField = inject(DfFormField, { optional: true });

  /**
   * The unique ID applied to the native label element.
   *
   * Controls that cannot use native `for` association reference this ID through `aria-labelledby`.
   *
   * @defaultValue `'dfId-[number]'`
   */
  readonly id = input(generateId());

  /**
  * The ID, {@link DfFormFieldControl}, or control reference to associate with this label.
   *
   * When omitted inside a {@link DfFormField}, the projected control is used.

   */
  readonly for = input<string | DfFormFieldControl | DfFormFieldControlReference>();
  private readonly explicitFieldControl = computed(() => {
    const forInput = this.for();
    if (forInput instanceof DfFormFieldControl) {
      return forInput;
    }
    if (typeof forInput === 'object') {
      return forInput.formFieldControl;
    }
    return undefined;
  });
  private readonly fieldControl = computed(() => {
    return this.explicitFieldControl() ?? this.formField?.['fieldControl']();
  });
  private readonly forApplied = computed(() => {
    const forInput = this.for();
    if (forInput !== undefined && typeof forInput === 'string') {
      return forInput;
    }
    const fieldControl = this.fieldControl();
    if (fieldControl?.['labelAssociatedThroughFor']) {
      return fieldControl.id();
    }
    return undefined;
  });

  /**
   * Whether to show the required indicator.
   *
   * When omitted, the value is inherited from the associated control.
   */
  readonly required = input(undefined, { transform: booleanAttribute });
  private readonly requiredApplied = computed(
    () => this.required() ?? this.fieldControl()?.['requiredApplied']() ?? false
  );

  /**
   * The label size.
   *
   * When omitted, the value is inherited from the associated control.
   */
  readonly size = input<'sm' | 'md' | 'lg'>();
  private readonly sizeApplied = computed(() => this.size() ?? this.fieldControl()?.['sizeApplied']() ?? 'md');

  /**
   * Shows an info tooltip icon next to the label. The content of the tooltip is set by this property.
   *
   * When set, also provide {@link DfLabel.infoAriaLabel | infoAriaLabel} so the icon has an accessible name.
   */
  readonly infoTooltip = input<string>();

  /**
   * Accessible name for the information tooltip icon.
   */
  readonly infoAriaLabel = input<string>();

  constructor() {
    effect((onCleanup) => {
      const control = this.explicitFieldControl();
      if (!control) {
        return;
      }

      control['label'].set(this);

      onCleanup(() => {
        if (control['label']() === this) {
          control['label'].set(undefined);
        }
      });
    });
  }
}
