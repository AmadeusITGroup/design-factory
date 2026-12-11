import {
  afterNextRender,
  booleanAttribute,
  Component,
  contentChild,
  Directive,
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
import { DfAccordion } from './accordion';
import { NgTemplateOutlet } from '@angular/common';
import { type AccordionItemWidget } from '@design-factory/core/components/accordion';
import { DfIcon, ɵchevronDown } from '@design-factory/angular/icon';

/**
 * A directive to define a template containing the body content of the accordion item.
 * @since 22.0.0
 * */
@Directive({
  selector: 'ng-template[dfAccordionItemBody]'
})
export class DfAccordionItemBody {}

/**
 * A directive to define a template containing the title of the accordion item.
 * @since 22.0.0
 * */
@Directive({
  selector: 'ng-template[dfAccordionItemTitle]'
})
export class DfAccordionItemTitle {}

/**
 *
 * An accordion item is a group of a header and a collapsible content section.
 *
 * It is used within an accordion component to display and hide content.
 *
 * This is the basic template for an accordion item. See {@link DfAccordionItemInteractive} for a template with interactive elements in the header.
 *
 * As its content, it accepts two directives:
 * - `dfAccordionItemTitle`: to define the title of the accordion item.
 * - `dfAccordionItemBody`: to define the body content of the accordion item.
 * @since 22.0.0
 */
@Component({
  selector: 'df-accordion-item',
  host: {
    class: 'df-accordion-item',
    '[id]': '[state.id()]'
  },
  imports: [UseDirective, NgTemplateOutlet, DfIcon],
  styles: "@use '@design-factory/components-styles/accordion/accordion-item';",
  encapsulation: ViewEncapsulation.None,
  template: `
    <div
      [attr.aria-level]="accordion['state'].itemHeadingLevel()"
      [dfUse]="directives.headerDirective"
      class="df-accordion-header"
      role="heading"
    >
      <button [dfUse]="directives.buttonDirective" class="df-accordion-button" type="button">
        @if (accordion['state'].arrowPosition() === 'start') {
          <df-icon class="df-accordion-chevron df-accordion-toggle-left" [icon]="chevronDownIcon" />
        }
        <div class="df-accordion-button-content">
          @let subtitleType = accordion['state'].subtitleType();
          @if (subtitleType === 'block' && subtitle()) {
            <ng-template [ngTemplateOutlet]="addon" />
            <div class="df-accordion-title-block">
              <ng-template [ngTemplateOutlet]="title()" />
            </div>
            <div class="df-accordion-subtitle-block">{{ subtitle() }}</div>
          } @else if (subtitleType === 'inline' && subtitle()) {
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
        @if (accordion['state'].arrowPosition() !== 'start') {
          <df-icon class="df-accordion-chevron" [icon]="chevronDownIcon" />
        }
      </button>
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
export class DfAccordionItem extends AgnosWidgetDirective<AccordionItemWidget> {
  private readonly chevronDownIcon = ɵchevronDown;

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
   * If `true`, the accordion-item will be disabled.
   *
   * It will not react to user's clicks, but still will be possible to toggle programmatically.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });
  /**
   * If `true`, the accordion-item will be expanded. Otherwise, it will be collapsed.
   *
   * @defaultValue `false`
   */
  readonly expanded = input(false, { transform: booleanAttribute });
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
   * Optional input only valid if the accordion's subtitleType is 'inline' or 'block' to set custom subtitle
   * */
  readonly subtitle = input<string>();

  /**
   * Optional input only valid for Icon variant to set custom icon class
   * */
  readonly iconClass = input<string>();

  /**
   * Optional input only valid for addon number variant to set the custom number
   * */
  readonly number = input<string>();

  private readonly title = contentChild(DfAccordionItemTitle, { read: TemplateRef });
  private readonly body = contentChild(DfAccordionItemBody, { read: TemplateRef });
  private readonly accordion = inject(DfAccordion);

  constructor() {
    // The widget is created eagerly (before super() returns and before field initializers run), so the
    // factory cannot rely on `this`. Capture the accordion from the injection context up front.
    const accordion = inject(DfAccordion);
    super(
      callWidgetFactory<AccordionItemWidget>((arg) => accordion['api'].registerItem(arg), {
        events: {
          onExpandedChange: (expanded) => this.expandedChange.emit(expanded),
          onHidden: () => this.hidden.emit(),
          onShown: () => this.shown.emit()
        }
      })
    );
    useDirectiveForHost(this.directives.itemDirective);
    afterNextRender(() => this.api.initDone());
  }

  /**
   *  Toggles the item.
   *
   *  It will toggle the item, even if it is disabled.
   *
   * @param animated - when set, overrides the accordion's `animated` setting for this operation only.
   */
  public async toggle(animated?: boolean) {
    await this.api.toggle(animated);
  }

  /**
   *  Expands the item.
   *
   *  If closeOthers is true, it will collapse other panels.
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
   * */
  public async collapse(animated?: boolean) {
    await this.api.collapse(animated);
  }

  /**
   * Checks if the item is expanded.
   *
   * */
  public isExpanded() {
    return this.state.expanded();
  }
}
