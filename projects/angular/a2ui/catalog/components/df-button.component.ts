import { Component, computed, effect, inject, isDevMode, signal, untracked } from '@angular/core';
import {
  A2uiRendererService,
  AccessibilityTargetDirective,
  CatalogComponent,
  ComponentHostComponent
} from '@a2ui/angular';
import { DataContext } from '@a2ui/web_core';
import type { Action } from '@a2ui/web_core/v1_0';
import { DfButton } from '@design-factory/angular/button';
import { DfButtonApi } from './df-button.api';

/**
 * Design Factory renderer for the A2UI Button (1.0). Renders a native button carrying the
 * DfButton directive and dispatches the A2UI action through the surface.
 */
@Component({
  selector: 'df-a2ui-button',
  imports: [AccessibilityTargetDirective, DfButton, ComponentHostComponent],
  template: `
    <button
      dfButton
      [variant]="dfVariant()"
      [appearance]="dfAppearance()"
      [disabled]="props()['isValid']?.value() === false"
      [style.flex]="weight()"
      a2uiAccessibilityTarget
      (click)="handleClick()"
    >
      @if (child()) {
        <a2ui-v09-component-host [componentKey]="child()!" [surfaceId]="surfaceId()" />
      }
    </button>
  `
})
export class DfButtonComponent extends CatalogComponent<typeof DfButtonApi> {
  private readonly rendererService = inject(A2uiRendererService);

  readonly surface = computed(() => this.rendererService.surfaceGroup.getSurface(this.surfaceId()));

  readonly variant = computed(() => this.props()['variant']?.value() ?? 'default');
  readonly child = computed(() => this.props()['child']?.value());

  readonly weight = computed(() => this.props()['weight']?.value() ?? null);

  // `status: 'danger'` is for destructive actions; it keeps the appearance chosen by `variant`.
  readonly dfVariant = computed(() => {
    if (this.props()['status']?.value() === 'danger') {
      return 'danger';
    }
    return this.variant() === 'primary' ? 'primary' : 'neutral';
  });
  // One solid button per view (Button guidelines): only `primary` is solid, `default` is the outline secondary.
  readonly dfAppearance = computed(() => {
    const variant = this.variant();
    return variant === 'primary' ? 'solid' : variant === 'borderless' ? 'text' : 'outline';
  });

  /** Type of the child component model, kept current as the model is created, replaced or removed. */
  private readonly childType = signal<string | undefined>(undefined);
  private warnedIconOnly = false;

  constructor() {
    super();
    effect((onCleanup) => {
      const child = this.child() as { id: string } | string | undefined;
      const id = typeof child === 'string' ? child : child?.id;
      const surface = id ? this.surface() : undefined;
      if (!id || !surface) {
        this.childType.set(undefined);
        return;
      }
      // The child may arrive after the button, or be replaced by a component of another type.
      const created = surface.componentsModel.onCreated.subscribe((model) => {
        if (model.id === id) {
          this.childType.set(model.type);
        }
      });
      const deleted = surface.componentsModel.onDeleted.subscribe((deletedId) => {
        if (deletedId === id) {
          this.childType.set(undefined);
        }
      });
      untracked(() => this.childType.set(surface.componentsModel.get(id)?.type));
      onCleanup(() => {
        created.unsubscribe();
        deleted.unsubscribe();
      });
    });
    // Button accessibility guideline: an icon-only button needs an accessible label. Warns once per button.
    effect(() => {
      const label = (this.props()['@accessibility']?.value() as { label?: unknown } | undefined)?.label;
      if (isDevMode() && !this.warnedIconOnly && this.childType() === 'Icon' && !(typeof label === 'string' && label)) {
        this.warnedIconOnly = true;
        console.warn(
          `A2UI Button "${this.componentId()}" contains only an Icon: set @accessibility.label to give it an accessible name.`
        );
      }
    });
  }

  handleClick(): void {
    // The binder resolves `action` to an async closure; the declared action object is on `raw`.
    const action = this.props()['action']?.raw as Action | undefined;
    if (action) {
      const surface = this.surface();
      if (surface) {
        const dataContext = new DataContext(surface, this.dataContextPath());
        const resolvedAction = dataContext.resolveAction(action);
        void surface.dispatchAction(resolvedAction, this.componentId());
      }
    }
  }
}
