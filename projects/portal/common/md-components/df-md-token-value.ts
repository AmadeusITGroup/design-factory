import { Component, computed, inject, input } from '@angular/core';
import { TokensService } from '@design-factory/df-portal-common/services/tokens';

/**
 * Component to display the value of a tier 2 token,
 * for example to display the value of df/color/dataVisualization/categorical/default/primary
 */
@Component({
  selector: 'df-md-token-value',
  template: `{{ value$() }}`
})
export class MdTokenValueComponent {
  readonly name = input('');
  readonly #tokensService = inject(TokensService);

  readonly value$ = computed(() => {
    const { $type, $value } = this.#tokensService.getTokenValue(this.name().replaceAll('-', '/'), 2)();
    return $type === 'color' ? $value.toUpperCase() : $value;
  });
}
