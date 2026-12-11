import {
  afterNextRender,
  booleanAttribute,
  Component,
  computed,
  contentChild,
  Directive,
  effect,
  inject,
  input,
  output,
  TemplateRef,
  ViewEncapsulation
} from '@angular/core';
import {
  AgnosWidgetDirective,
  callWidgetFactory,
  UseDirective,
  useDirectiveForHost
} from '@design-factory/angular/internals';
import { DfAccordionSelectable } from './accordion.selectable';
import { NgTemplateOutlet } from '@angular/common';
import { type AccordionItemWidget } from '@design-factory/core/components/accordion';
import { DfAccordionItemBody, DfAccordionItemTitle } from './accordion-item';

/**
 * A directive to define a template containing a subsection element inside the selectable accordion item header.
 * @since 22.0.0
 */
@Directive({
  selector: 'ng-template[dfAccordionItemSelectableSubsection]'
})
export class DfAccordionItemSelectableSubsection {}

/**
 * An accordion item with a built-in radio input in the header.
 * Used inside `df-accordion-selectable`, which acts as the radio group and integrates with
 * signal forms. Its {@link DfAccordionItemSelectable#value | value} is the option id; expanding
 * the item selects that value on the parent group.
 *
 * As its content, it accepts two directives:
 * - `dfAccordionItemTitle`: to define the title of the accordion item.
 * - `dfAccordionItemBody`: to define the body content of the accordion item.
 *
 * Optionally:
 * - `dfAccordionItemSelectableSubsection`: to define a subsection element inside the header.
 * @since 22.0.0
 */
@Component({
  selector: 'df-accordion-item-selectable',
  host: {
    class: 'df-accordion-item',
    '[id]': '[state.id()]'
  },
  imports: [UseDirective, NgTemplateOutlet],
  styles: "@use '@design-factory/components-styles/accordion/accordion-item-selectable';",
  encapsulation: ViewEncapsulation.None,
  template: `
    <div
      [attr.aria-level]="accordion['state'].itemHeadingLevel()"
      [dfUse]="directives.headerDirective"
      class="df-accordion-header"
      role="heading"
    >
      <label
        class="df-accordion-button"
        [class.df-collapsed]="!state.expanded()"
        [class.df-disabled]="state.disabled()"
        [for]="state.id() + '-input'"
        [id]="state.id() + '-toggle'"
      >
        <div class="df-accordion-title-container">
          <input
            type="radio"
            class="df-accordion-radio-input"
            (click)="onLabelClick($event)"
            [name]="accordion['state'].id() + '-radio'"
            [value]="value()"
            [checked]="state.expanded()"
            [attr.disabled]="state.disabled() || null"
            [id]="state.id() + '-input'"
          />

          @let computedSubtitle = subtitleComputed();
          @if (computedSubtitle === 'block' && subtitle()) {
            <div class="df-accordion-title-block-wrapper">
              <ng-template [ngTemplateOutlet]="addon" />
              <div class="df-accordion-title-block">
                <ng-template [ngTemplateOutlet]="title()" />
              </div>
              <div class="df-accordion-subtitle-block">{{ subtitle() }}</div>
            </div>
          } @else if (computedSubtitle === 'inline' && subtitle()) {
            <ng-template [ngTemplateOutlet]="addon" />
            <div class="df-accordion-title-inline">
              <ng-template [ngTemplateOutlet]="title()" />
            </div>
            <div class="df-accordion-subtitle-inline">{{ subtitle() }}</div>
          } @else {
            <ng-template [ngTemplateOutlet]="addon" />
            <ng-template [ngTemplateOutlet]="title()" />
          }
        </div>
        @if (subsection()) {
          <ng-template [ngTemplateOutlet]="subsection()" />
        }
      </label>
    </div>
    @if (state.shouldBeInDOM()) {
      <div [dfUse]="directives.bodyContainerDirective" class="df-accordion-collapse">
        <div class="df-accordion-body" [dfUse]="directives.bodyDirective">
          <ng-template [ngTemplateOutlet]="body()" />
        </div>
      </div>
    }

    <ng-template #addon>
      @if (accordion['state'].addon() === 'icon' && iconClass()) {
        <span class="{{ iconClass() }} df-accordion-icon"></span>
      } @else if (accordion['state'].addon() === 'number' && number()) {
        <span class="df-accordion-number">{{ number() }}.</span>
      }
    </ng-template>
  `
})
export class DfAccordionItemSelectable extends AgnosWidgetDirective<AccordionItemWidget> {
  /**
   * The id of the accordion-item. It can be used for controlling the accordion-item via the accordion api.
   *
   * @defaultValue `'dfId-[number]'`
   */
  readonly id = input<string>();
  /**
   * If `true`, the accordion-item body container will be removed from the DOM when the accordion-item is collapsed. It will be just hidden otherwise.
   *
   * @defaultValue `true`
   */
  readonly destroyOnHide = input(true, { transform: booleanAttribute });
  /**
   * If `true`, the accordion-item will be expanded. Otherwise, it will be collapsed.
   *
   * @defaultValue `false`
   */
  readonly expanded = input(false, { transform: booleanAttribute });
  /**
   * The value this item represents in the radio group.
   * When the item is expanded, this value is emitted to the form control.
   */
  readonly value = input<string>();
  /**
   * If `true`, disables only this option. Independent of the group disabled state
   * driven by the parent `df-accordion-selectable` via signal forms.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });
  /**
   * An event fired when an item is shown.
   */
  readonly shown = output<void>();
  /**
   * An event fired when an item is hidden.
   */
  readonly hidden = output<void>();
  /**
   * An event fired when the `expanded` value changes.
   *
   * Event payload is the new value of expanded.
   */
  readonly expandedChange = output<boolean>();

  /**
   * Optional input only valid if the accordion's subtitleType is 'inline' or 'block' to set custom subtitle.
   */
  readonly subtitle = input<string>();

  /**
   * Optional input only valid for Icon variant to set custom icon class.
   */
  readonly iconClass = input<string>();

  /**
   * Optional input only valid for addon number variant to set the number.
   */
  readonly number = input('');

  /**
   * In case of subtitle, defines how the subtitle is displayed.
   * Only valid for 'default' and 'card'.
   * On a card variant, subtitle is always displayed as inline.
   */
  readonly subtitleType = input<'none' | 'inline' | 'block'>();

  private readonly title = contentChild(DfAccordionItemTitle, { read: TemplateRef });
  private readonly body = contentChild(DfAccordionItemBody, { read: TemplateRef });
  private readonly subsection = contentChild(DfAccordionItemSelectableSubsection, { read: TemplateRef });
  private readonly accordion = inject(DfAccordionSelectable);

  private readonly subtitleComputed = computed(() => {
    return this.subtitleType() ?? this.accordion['state'].subtitleType();
  });

  constructor() {
    // The widget is created eagerly (before super() returns and before field initializers run), so the
    // factory cannot rely on `this`. Capture the accordion from the injection context up front.
    const accordion = inject(DfAccordionSelectable);
    super(
      callWidgetFactory<AccordionItemWidget>((arg) => accordion['api'].registerItem(arg), {
        events: {
          onExpandedChange: (expanded) => {
            this.expandedChange.emit(expanded);
            // Expanding this item selects it on the parent group (up-sync).
            if (expanded) {
              this.accordion.selectValue(this.value());
            }
          },
          onHidden: () => this.hidden.emit(),
          onShown: () => this.shown.emit()
        }
      })
    );
    useDirectiveForHost(this.directives.itemDirective);

    afterNextRender(() => {
      this.api.initDone();
    });

    // Combine the per-item disabled input with the group disabled state from the container.
    effect(() => {
      this._agnosWidget.patch({ disabled: this.disabled() || this.accordion.disabled() });
    });
  }

  /**
   * Toggles the item.
   *
   * It will toggle the item, even if it is disabled.
   *
   * @param animated - when set, overrides the accordion's `animated` setting for this operation only.
   */
  public async toggle(animated?: boolean) {
    await this.api.toggle(animated);
  }

  /**
   * Expands the item.
   *
   * Since the parent accordion has closeOthers, it will collapse other panels.
   *
   * @param animated - when set, overrides the accordion's `animated` setting for this operation only.
   */
  public async expand(animated?: boolean) {
    await this.api.expand(animated);
  }

  /**
   * Collapses the item.
   *
   * @param animated - when set, overrides the accordion's `animated` setting for this operation only.
   */
  public async collapse(animated?: boolean) {
    await this.api.collapse(animated);
  }

  /**
   * Checks if the item is expanded.
   */
  public isExpanded() {
    return this.state.expanded();
  }

  /** Expand the item when the label is clicked (expand-only, no toggle). */
  protected onLabelClick(event: MouseEvent) {
    event.preventDefault();
    if (!this.state.disabled()) {
      void this.api.expand();
    }
  }
}
