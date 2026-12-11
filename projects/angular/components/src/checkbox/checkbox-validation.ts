import { schema, validateTree } from '@angular/forms/signals';

/**
 * Requires at least one checkbox value in an object to be selected.
 *
 * Apply this schema to an object containing only the checkbox values that belong to one group.
 * When none are selected, it returns an `atLeastOneChecked` tree error path for every checkbox field
 * so the group can render its invalid state.
 *
 * @example
 * ```ts
 * readonly preferences = form(this.model, (schemaPath) => {
 *   apply(schemaPath.channels, atLeastOneChecked);
 * });
 * ```
 *
 * @since 22.1
 */
export const atLeastOneChecked = schema<Record<string, boolean>>((path) => {
  validateTree(path, ({ value, fieldTree }) => {
    if (Object.values(value()).some(Boolean)) {
      return null;
    }
    return [
      { kind: 'atLeastOneChecked' },
      ...Object.keys(fieldTree).map((key) => ({ kind: 'atLeastOneChecked', fieldTree: fieldTree[key] }))
    ];
  });
});
