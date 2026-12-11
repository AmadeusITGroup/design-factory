import { Component, computed } from '@angular/core';
import { AccessibilityTargetDirective, CatalogComponent } from '@a2ui/angular';
import { DividerApi } from '@a2ui/web_core/catalogs/basic/v1';
import { DfSeparator, type DfSeparatorOrientation } from '@design-factory/angular/separator';

/**
 * Design Factory renderer for the A2UI Divider (A2UI 1.0). Renders df-separator and
 * maps the A2UI axis vocabulary to the DF orientation input. A2UI exposes no
 * spacing prop, so spacing is applied as a direct margin on the df-separator element, honouring
 * the --a2ui-divider-spacing token bridge (DF recommends spacing on the element
 * itself, e.g. `<df-separator class="my-4" />`).
 */
@Component({
  selector: 'df-a2ui-divider',
  imports: [AccessibilityTargetDirective, DfSeparator],
  template: `<df-separator
    a2uiAccessibilityTarget
    [orientation]="orientation()"
    [style]="spacingStyle()"
    [style.flex]="weight()"
  />`
})
export class DfDividerComponent extends CatalogComponent<typeof DividerApi> {
  readonly orientation = computed<DfSeparatorOrientation>(() => this.props()['axis']?.value() ?? 'horizontal');

  readonly weight = computed(() => this.props()['weight']?.value() ?? null);

  // Spacing is applied on the CROSS axis only so the separator keeps its full length:
  // a horizontal separator gets block (top/bottom) margin, a vertical one gets inline
  // (left/right) margin. Honours --a2ui-divider-spacing with a DF spacing fallback.
  readonly spacingStyle = computed(() => {
    const spacing = 'var(--a2ui-divider-spacing, var(--df-spacing-3))';
    return this.orientation() === 'vertical' ? { 'margin-inline': spacing } : { 'margin-block': spacing };
  });
}
