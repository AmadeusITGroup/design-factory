import { NgTemplateOutlet } from '@angular/common';
import { booleanAttribute, Component, Directive, inject, input, ViewEncapsulation } from '@angular/core';
import { ɵDfButtonHost } from '@design-factory/angular/button';
import { suppressInitialTransition, useComponentStyles } from '@design-factory/angular/internals';
import { generateId } from '@design-factory/core/utils/id';
import { ɵDfCardChoiceContext } from './card-choice-context';

/**
 * Shared styles for the card component.
 *
 * @internal
 */
@Component({
  selector: 'df-card-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/card';",
  template: ''
})
class DfCardStyles {}

/**
 * Hook to apply the shared card styles to a component.
 *
 * @internal
 */
function useDfCardStyles(): void {
  useComponentStyles(DfCardStyles);
}

/** Card media. Flush with the card edges by default, or inset by the card spacing with `withPadding`. @since 22.1 */
@Directive({
  selector: '[dfCardMedia]',
  host: { class: 'df-card-media', '[class.df-card-media-padded]': 'withPadding()' }
})
export class DfCardMedia {
  /**
   * Insets the media by the card spacing and rounds its corners, instead of letting it touch the card edges.
   *
   * @defaultValue `false`
   */
  readonly withPadding = input(false, { transform: booleanAttribute });
}

/** Padded card title, placed before the body; supplies the accessible name of a choice card. @since 22.1 */
@Component({
  selector: 'df-card-header',
  imports: [NgTemplateOutlet],
  host: { class: 'df-card-header', '[id]': 'id()' },
  template: `
    @if (choiceContext?.header() === this) {
      <ng-container [ngTemplateOutlet]="choiceContext?.inputTemplate() ?? null" />
    }
    <ng-content />
  `
})
export class DfCardHeader {
  private readonly choiceContext = inject(ɵDfCardChoiceContext, { optional: true });
  /**
   * ID used to associate a choice card's native input with this header.
   *
   * @defaultValue `'dfId-[number]'`
   */
  readonly id = input(generateId());
}

/** Supporting title content inside a card header. @since 22.1 */
@Component({ selector: 'df-card-subtitle', host: { class: 'df-card-subtitle' }, template: '<ng-content />' })
export class DfCardSubtitle {}

/** Padded card content. @since 22.1 */
@Component({
  selector: 'df-card-body',
  host: { class: 'df-card-body', '[id]': 'id()' },
  template: '<ng-content />'
})
export class DfCardBody {
  /**
   * ID used to associate a choice card's native input with this content as its description.
   *
   * @defaultValue `'dfId-[number]'`
   */
  readonly id = input(generateId());
}

/** Independent links or buttons in a static card. @since 22.1 */
@Component({ selector: 'df-card-actions', host: { class: 'df-card-actions' }, template: '<ng-content />' })
export class DfCardActions {}

/** Supporting text inside a choice card. @since 22.1 */
@Component({
  selector: 'df-card-caption',
  host: { class: 'df-card-caption' },
  template: '<ng-content />'
})
export class DfCardCaption {}

/** A presentational card. Consumers choose the content and its order. @since 22.1 */
@Component({
  selector: 'df-card',
  host: {
    class: 'df-card',
    '[class.df-card-borderless]': 'borderless()'
  },
  template: '<ng-content />'
})
export class DfCard {
  constructor() {
    useDfCardStyles();
  }

  /**
   * Hides the card border.
   *
   * @defaultValue `false`
   */
  readonly borderless = input(false, { transform: booleanAttribute });
}

/**
 * Card presentation for a native `<button>`. The whole card is one interaction, so its content names the button
 * unless the button has its own `aria-label` or `aria-labelledby`.
 *
 * @since 22.1
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- Attribute component on a native element.
  selector: 'button[dfCardButton]',
  hostDirectives: [{ directive: ɵDfButtonHost, inputs: ['type', 'disabled'] }],
  host: {
    class: 'df-card df-card-button',
    '[class.df-card-borderless]': 'borderless()'
  },
  template: '<ng-content />'
})
export class DfCardButton {
  /**
   * Hides the card border.
   *
   * @defaultValue `false`
   */
  readonly borderless = input(false, { transform: booleanAttribute });

  constructor() {
    suppressInitialTransition();
    useDfCardStyles();
  }
}

/**
 * Card presentation for a native `<a>`. The whole card is one link, so its content names the link
 * unless the anchor has its own `aria-label` or `aria-labelledby`. Set a `disabled` state to block
 * navigation and remove the anchor from the tab order.
 *
 * @since 22.1
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- Attribute component on a native element.
  selector: 'a[dfCardLink]',
  hostDirectives: [{ directive: ɵDfButtonHost, inputs: ['disabled', 'tabindex'] }],
  host: {
    class: 'df-card df-card-button df-card-link',
    '[class.df-card-borderless]': 'borderless()'
  },
  template: '<ng-content />'
})
export class DfCardLink {
  /**
   * Hides the card border.
   *
   * @defaultValue `false`
   */
  readonly borderless = input(false, { transform: booleanAttribute });

  constructor() {
    suppressInitialTransition();
    useDfCardStyles();
  }
}

/** Joins content cards from the sm breakpoint and stacks them with spacing below it. @since 22.1 */
@Component({
  selector: 'df-card-group',
  host: { class: 'df-card-group' },
  template: '<ng-content />'
})
export class DfCardGroup {
  constructor() {
    useDfCardStyles();
  }
}
