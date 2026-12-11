import type { BoundProperty } from '@a2ui/angular';

/**
 * `group` when the component carries an `@accessibility` label or description, otherwise `null`.
 *
 * The A2UI accessibility target is a DF element whose own role cannot be named (`df-card`, and
 * `df-accordion` / `df-alert` whose semantic role sits on an inner element). Upstream only adds
 * `role="group"` when it labels the universal host, so a labelled target needs its own role for
 * `aria-label` to be announced. Unlabelled components keep no extra role.
 */
export function namedGroupRole(props: Record<string, BoundProperty>): 'group' | null {
  const a11y = props['@accessibility']?.value() as { label?: unknown; description?: unknown } | undefined;
  return a11y?.label || a11y?.description ? 'group' : null;
}
