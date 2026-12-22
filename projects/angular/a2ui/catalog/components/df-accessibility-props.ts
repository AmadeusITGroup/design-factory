import type { A2uiRendererService } from '@a2ui/angular';

/**
 * The `@accessibility` label and description of a component, as plain strings (or `undefined`).
 *
 * A2UI writes `aria-label` / `aria-description` straight onto the element marked with
 * `a2uiAccessibilityTarget`. Controls whose focusable element lives inside a DF component
 * (`df-checkbox`, `df-slider`) cannot be marked, so their renderers forward these values through
 * the DF control API instead.
 */
export function accessibilityText(props: object): { label?: string; description?: string } {
  const a11y = (props as Record<string, { value(): unknown } | undefined>)['@accessibility']?.value() as
    { label?: unknown; description?: unknown } | undefined;
  const text = (v: unknown) => (typeof v === 'string' && v !== '' ? v : undefined);
  return { label: text(a11y?.label), description: text(a11y?.description) };
}

let nextInstanceId = 0;

/**
 * A DOM id prefix unique to one rendered component instance. The component id is not enough:
 * a `List` template renders the same component id once per row (told apart by `dataContextPath`).
 */
export function uniqueInstanceId(prefix: string): string {
  return `${prefix}-${nextInstanceId++}`;
}

/**
 * Whether the component carries a `required` validation check (a `@checks` rule calling the `required`
 * function), so the renderer can show the DF mandatory indicator. The check itself still decides validity.
 *
 * The binder evaluates the rules into `isValid` / `validationErrors` and drops them from the resolved props, so the
 * rules are read from the component model of the surface.
 * shortcut: read once per props change, not reactive to a rule replaced without any prop change.
 */
export function hasRequiredCheck(renderer: A2uiRendererService, surfaceId: string, componentId: string): boolean {
  const properties = renderer.surfaceGroup.getSurface(surfaceId)?.componentsModel.get(componentId)?.properties;
  const checks = properties?.['@checks'] ?? properties?.['checks'];
  return (
    Array.isArray(checks) &&
    checks.some((rule) => {
      const condition = (rule as { condition?: Record<string, unknown> } | null)?.condition;
      return condition?.['call'] === 'required' || condition?.['@call'] === 'required';
    })
  );
}
