import { Component, computed, inject, isDevMode } from '@angular/core';
import { A2uiRendererService, AccessibilityTargetDirective, CatalogComponent } from '@a2ui/angular';
import { DataContext } from '@a2ui/web_core';
import type { Action } from '@a2ui/web_core/v1_0';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';
import { ToggleApi } from './df-toggle.api';

let nextDescriptionId = 0;

// `label` is optional in the catalog, so a localizable fallback keeps the switch named.
const FALLBACK_ARIA_LABEL = $localize`:@@df.a2ui.toggle.label:Toggle`;
// The Toggle guidelines always show the current state after the switch.
const DEFAULT_ON_LABEL = $localize`:@@df.a2ui.toggle.on:On`;
const DEFAULT_OFF_LABEL = $localize`:@@df.a2ui.toggle.off:Off`;

@Component({
  selector: 'df-a2ui-toggle',
  imports: [AccessibilityTargetDirective, DfLabel, DfToggle],
  // `weight` sits on this wrapper, never on df-toggle: df-toggle forwards clicks on its whole host to the
  // switch, so a stretched host would make the whole row clickable. The column layout keeps the
  // description label above the switch, and df-toggle only as wide as the switch and its state text.
  styles: `
    .df-a2ui-toggle {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    .df-a2ui-toggle df-label {
      margin-bottom: var(--df-spacing-2);
    }
  `,
  template: `
    <div class="df-a2ui-toggle" [style.flex]="weight()">
      @if (label(); as toggleLabel) {
        <df-label [for]="labelAssociated() ? toggle : undefined">{{ toggleLabel }}</df-label>
      }
      <df-toggle
        #toggle
        a2uiAccessibilityTarget
        [checked]="value()"
        [disabled]="disabled()"
        [aria-label]="ariaLabel()"
        [aria-describedby]="description() ? descriptionId : undefined"
        (checkedChange)="handleCheckedChange($event)"
      >
        {{ stateLabel() }}
      </df-toggle>
      @if (description(); as toggleDescription) {
        <span hidden [id]="descriptionId">{{ toggleDescription }}</span>
      }
    </div>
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
  readonly onLabel = computed(() => this.props()['onLabel']?.value() as string | undefined);
  readonly offLabel = computed(() => this.props()['offLabel']?.value() as string | undefined);
  // The state label follows the current value and is always shown, as the Toggle guidelines require.
  readonly stateLabel = computed(() =>
    this.value() ? this.onLabel() || DEFAULT_ON_LABEL : this.offLabel() || DEFAULT_OFF_LABEL
  );

  private readonly accessibilityLabel = computed(() => {
    const a11y = this.props()['@accessibility']?.value() as { label?: unknown } | undefined;
    return typeof a11y?.label === 'string' && a11y.label ? a11y.label : undefined;
  });
  // An associated df-label names the switch through `aria-labelledby`, which would override `aria-label`,
  // so the description label is only associated when no `@accessibility.label` is set.
  readonly labelAssociated = computed(() => !!this.label() && !this.accessibilityLabel());
  // df-toggle forwards `aria-label` to its inner switch and clears it on the host. The name order is the
  // `@accessibility` label, else the associated description label (no `aria-label`), else a generic fallback
  // so the switch is never nameless (and a dev-mode warning asks the payload for a real name).
  readonly ariaLabel = computed(() => {
    const name = this.accessibilityLabel();
    if (name) {
      return name;
    }
    if (this.label()) {
      return null;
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
