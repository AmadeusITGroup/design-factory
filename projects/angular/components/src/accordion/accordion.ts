import { UseDirective } from '@design-factory/angular/internals';
import { booleanAttribute, Component, input } from '@angular/core';
import { DfAccordionBase } from './accordion.base';

/**
 * An accordion is a vertically stacked list of headers that reveal or hide associated sections of content
 *
 * Each header and content section is called an accordion-item.
 *
 * This component is a container for these items and provides an API to handle them.
 *
 * @since 22.0.0
 */
@Component({
  selector: 'df-accordion',
  imports: [UseDirective],
  template: `
    <div [dfUse]="directives.accordionDirective" class="df-accordion {{ state.accordionClassName() }}" role="region">
      <ng-content />
    </div>
  `
})
export class DfAccordion extends DfAccordionBase {
  /**
   * If `true`, only one accordion-item at the time can stay open.
   *
   * @defaultValue `false`
   */
  readonly closeOthers = input(false, { transform: booleanAttribute });

  /**
   * Collapses an item with the given id.
   *
   * Has no effect if the itemId does not correspond to any item.
   *
   * @param itemId - the id of the item to collapse.
   * @param animated - when set, overrides the accordion's `animated` setting for this operation only.
   */
  public async collapse(itemId: string, animated?: boolean) {
    await this.api.collapse(itemId, animated);
  }

  /**
   * Collapses all items.
   *
   * @param animated - when set, overrides the accordion's `animated` setting for this operation only.
   */
  public async collapseAll(animated?: boolean) {
    await this.api.collapseAll(animated);
  }
}
