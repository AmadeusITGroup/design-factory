import { Component, computed, inject, isDevMode } from '@angular/core';
import { A2uiRendererService, AccessibilityTargetDirective, CatalogComponent } from '@a2ui/angular';
import { DataContext } from '@a2ui/web_core';
import type { Action } from '@a2ui/web_core/v1_0';
import { DfToggle } from '@design-factory/angular/toggle';
import { ToggleApi } from './df-toggle.api';

let nextDescriptionId = 0;

// shortcut: not localized, `label` is optional in the catalog; extend the schema or add i18n if a localized name is needed.
const FALLBACK_ARIA_LABEL = 'Toggle';

@Component({
  selector: 'df-a2ui-toggle',
  imports: [AccessibilityTargetDirective, DfToggle],
  template: `
    <df-toggle
      a2uiAccessibilityTarget
      [style.flex]="weight()"
      [checked]="value()"
      [disabled]="disabled()"
      [aria-label]="ariaLabel()"
      [aria-describedby]="description() ? descriptionId : undefined"
      (checkedChange)="handleCheckedChange($event)"
    >
      @if (label(); as toggleLabel) {
        {{ toggleLabel }}
      }
    </df-toggle>
    @if (description(); as toggleDescription) {
      <span hidden [id]="descriptionId">{{ toggleDescription }}</span>
    }
  `
})
export class DfToggleComponent extends CatalogComponent<typeof ToggleApi> {
  protected readonly descriptionId = `df-a2ui-toggle-description-${nextDescriptionId++}`;
  private readonly rendererService = inject(A2uiRendererService);

  readonly weight = computed(() => (this.props()['weight']?.value() as number | undefined) ?? null);
  readonly surface = computed(() => this.rendererService.surfaceGroup.getSurface(this.surfaceId()));

  readonly value = computed(() => (this.props()['value']?.value() as boolean | undefined) ?? false);
  readonly label = computed(() => this.props()['label']?.value() as string | undefined);
  readonly disabled = computed(() => (this.props()['disabled']?.value() as boolean | undefined) ?? false);
  // df-toggle forwards `aria-label` to its inner switch and clears it on the host, so the name goes
  // through the input: the `@accessibility` label, else the visible `label`, else a generic fallback
  // so the switch is never nameless (and a dev-mode warning asks the payload for a real name).
  readonly ariaLabel = computed(() => {
    const a11y = this.props()['@accessibility']?.value() as { label?: unknown } | undefined;
    const name = (typeof a11y?.label === 'string' && a11y.label) || this.label();
    if (name) {
      return name;
    }
    if (isDevMode()) {
      console.warn(
        `A2UI Toggle "${this.componentId()}" has no \`label\` or \`@accessibility.label\`: using "${FALLBACK_ARIA_LABEL}" as its accessible name.`
      );
    }
    return FALLBACK_ARIA_LABEL;
  });

  // The a2uiAccessibilityTarget lands on the non-focusable df-toggle host, so screen readers never reach
  // `aria-description` there. df-toggle has no description input: link the text through its `aria-describedby`.
  readonly description = computed(() => {
    const a11y = this.props()['@accessibility']?.value() as { description?: unknown } | undefined;
    return typeof a11y?.description === 'string' && a11y.description ? a11y.description : null;
  });

  handleCheckedChange(checked: boolean): void {
    // Write the new state back to the bound data model (two-way binding).
    this.props()['value']?.onUpdate(checked);

    // The binder resolves `action` to an async closure; the declared action object is on `raw`.
    const action = this.props()['action']?.raw as Action | undefined;
    const surface = this.surface();
    if (action && surface) {
      const dataContext = new DataContext(surface, this.dataContextPath());
      // Only an event carries the checked context; a functionCall is forwarded unchanged.
      const withContext =
        'event' in action
          ? { event: { ...action.event, context: { ...(action.event.context ?? {}), checked } } }
          : action;
      void surface.dispatchAction(dataContext.resolveAction(withContext), this.componentId());
    }
  }
}
