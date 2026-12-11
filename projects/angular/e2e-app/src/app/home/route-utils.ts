/** Shared types and helpers for the home page route index. */

export type RouteEntry = {
  component: string;
  variant: string;
  isDeprecated: boolean;
  /** Pre-prefixed with `/` so templates can bind `[routerLink]` directly. */
  routerLink: string;
  /** Lowercased haystack used by fuzzy search. Built once at parse time. */
  searchKey: string;
};

export type RouteCell = {
  component: string;
  current: RouteEntry[];
  deprecated: RouteEntry[];
};

function capitalize(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/**
 * Parse a generated route path. Shape is `<component>/<variant>` with an
 * optional leading `legacy/` segment that flags the route as deprecated.
 */
export function parseTestRoute(path: string): RouteEntry {
  const segments = path.split('/').filter(Boolean);
  const isDeprecated = segments[0] === 'legacy';
  const rest = isDeprecated ? segments.slice(1) : segments;
  const component = rest[0] ?? '';
  const variant = rest.slice(1).join('-');
  return {
    component: capitalize(component),
    variant,
    isDeprecated,
    routerLink: `/${path}`,
    searchKey: `${component} ${variant} ${path}`.toLowerCase()
  };
}

/**
 * Group entries into one cell per component family, splitting current vs
 * deprecated. Variants are sorted by name and families alphabetically so the
 * grid is stable regardless of input order.
 */
export function groupByComponent(entries: readonly RouteEntry[]): RouteCell[] {
  const cells = new Map<string, RouteCell>();
  for (const entry of entries) {
    let cell = cells.get(entry.component);
    if (!cell) {
      cell = { component: entry.component, current: [], deprecated: [] };
      cells.set(entry.component, cell);
    }
    (entry.isDeprecated ? cell.deprecated : cell.current).push(entry);
  }
  for (const cell of cells.values()) {
    cell.current.sort((a, b) => a.variant.localeCompare(b.variant));
    cell.deprecated.sort((a, b) => a.variant.localeCompare(b.variant));
  }
  return [...cells.values()].sort((a, b) => a.component.localeCompare(b.component));
}
