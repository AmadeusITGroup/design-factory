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
import { DfAccordionItemBody, DfAccordionItemTitle } from './accordion-item';
import { DfIconButton } from '@design-factory/angular/button';
import { ɵchevronDown } from '@design-factory/angular/icon';

/**
 * A directive to define a template containing an interactive element inside the accordion item header.
 * @since 22.0.0
 * */
@Directive({
  selector: 'ng-template[dfAccordionItemInteractiveSection]'
})
export class DfAccordionItemInteractiveSection {}
/**
 *
 * An accordion item is a group of a header and a collapsible content section.
 *
 * It is used within an accordion component to display and hide content.
 *
 * This template is for the case when it is needed an interactive section inside the header.
 *
 * As its content, it accepts three directives:
 * - `dfAccordionItemTitle`: to define the title of the accordion item.
 * - `DfAccordionItemInteractiveSection`: to define a template containing an interactive element.
 * - `dfAccordionItemBody`: to define the body content of the accordion item.
 * @since 22.0.0
 */
@Component({
  selector: 'df-accordion-item-interactive',
  host: {
    class: 'df-accordion-item',
    '[id]': '[state.id()]'
  },
  imports: [UseDirective, NgTemplateOutlet, DfIconButton],
  styles: "@use '@design-factory/components-styles/accordion/accordion-item-interactive';",
  encapsulation: ViewEncapsulation.None,
  template: `
    <div
      class="df-accordion-header df-accordion-interactive-header"
      [class.df-disabled]="state.disabled()"
      [attr.aria-disabled]="state.disabled() ? 'true' : null"
    >
      @if (accordion['state'].arrowPosition() === 'start') {
        <ng-template [ngTemplateOutlet]="toggleBtn" />
      }
      <div class="df-accordion-interactive-content">
        <div class="df-accordion-interactive-inner">
          <ng-template [ngTemplateOutlet]="addon" />
          <div
            role="heading"
            [attr.aria-level]="accordion['state'].itemHeadingLevel()"
            [class.df-accordion-title-block]="accordion['state'].subtitleType() === 'block' && subtitle()"
          >
            <ng-template [ngTemplateOutlet]="title()" />
          </div>
          @if (accordion['state'].subtitleType() === 'block' && subtitle()) {
            <div class="df-accordion-subtitle-block">{{ subtitle() }}</div>
          }
        </div>
        <ng-template [ngTemplateOutlet]="interactiveSection()" />
      </div>
      @if (accordion['state'].arrowPosition() === 'end') {
        <ng-template [ngTemplateOutlet]="toggleBtn" />
      }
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

    <ng-template #toggleBtn>
      <button
        [disabled]="state.disabled()"
        [dfUse]="directives.toggleDirective"
        dfIconButton
        appearance="text"
        transparent
        [attr.aria-label]="accordion['state'].ariaToggleButtonLabel()"
        class="df-accordion-toggle {{
          accordion['state'].arrowPosition() === 'start' ? ' df-accordion-toggle-left' : ' df-accordion-toggle-right'
        }}"
        [icon]="chevronDownIcon"
      ></button>
    </ng-template>
  `
})
export class DfAccordionItemInteractive extends AgnosWidgetDirective<AccordionItemWidget> {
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
   * Optional input only valid for addon number variant to set custom the number
   * */
  readonly number = input('');

  private readonly title = contentChild(DfAccordionItemTitle, { read: TemplateRef });
  private readonly interactiveSection = contentChild(DfAccordionItemInteractiveSection, {
    read: TemplateRef
  });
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
    afterNextRender(() => {
      this.api.initDone();
    });
  }

  /**
   *  Toggles the item
   *
   *  It will toggle the item, even if it is disabled.
   *
   * @param animated - when set, overrides the accordion's `animated` setting for this operation only.
   */
  public async toggle(animated?: boolean) {
    await this.api.toggle(animated);
  }

  /**
   *  Expands an item.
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
