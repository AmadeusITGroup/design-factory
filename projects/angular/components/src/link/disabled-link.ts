import { Directive } from '@angular/core';
import { ɵDfButtonHost } from '@design-factory/angular/button';

/**
 * Directive to apply disabled-link behavior for native `<a>` elements.
 *
 * It applies button-like disabled semantics (`aria-disabled`, keyboard and click blocking, and tabindex handling)
 * without applying button visual styles.
 *
 * @since 22.0
 */
@Directive({
  selector: 'a[dfDisabledLink]',
  hostDirectives: [
    {
      directive: ɵDfButtonHost,
      inputs: ['disabled: dfDisabledLink']
    }
  ]
})
export class DfDisabledLink {}
