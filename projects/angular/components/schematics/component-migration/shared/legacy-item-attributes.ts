import { TmplAstElement } from '@angular/compiler';
import {
  escapeForDoubleQuotedAttribute,
  getLiteralStringValue,
  LegacyValueBinding,
  ResolvedLegacyValueBinding
} from './legacy-value-binding';
import { findBoundAttribute, findTextAttribute } from './template-edits';
import { unparseAsBindingExpression } from './unparser';

export interface ValueAttribute {
  expression: string;
  render: string;
}

export interface NameBinding {
  kind: 'static' | 'bound';
  value: string;
}

export interface GroupNameResolution {
  attributeText?: string;
  failure?: true;
}

/** Resolves a static or bound `value` attribute/binding into its expression and rendered source. */
export function getValueAttribute(element: TmplAstElement): ValueAttribute | null {
  const boundValue = findBoundAttribute(element, 'value');
  if (boundValue) {
    const expression = unparseAsBindingExpression(boundValue.value);
    return { expression, render: `[value]="${escapeForDoubleQuotedAttribute(expression)}"` };
  }

  const staticValue = findTextAttribute(element, 'value');
  return staticValue
    ? {
        expression: JSON.stringify(staticValue.value),
        render: `value="${escapeForDoubleQuotedAttribute(staticValue.value)}"`
      }
    : null;
}

/** Returns whether an element has a static HTML checked attribute. */
export function hasStaticCheckedAttribute(element: TmplAstElement): boolean {
  return findTextAttribute(element, 'checked') !== undefined;
}

/** Returns the initial group value when exactly one option is statically checked. */
export function getInitialCheckedValueAttribute(
  options: Array<{ staticChecked: boolean; valueAttribute: ValueAttribute | null }>
): string | null {
  const checkedOptions = options.filter((option) => option.staticChecked);
  return checkedOptions.length === 1 ? (checkedOptions[0].valueAttribute?.render ?? null) : null;
}

/** Resolves a static or bound `name` attribute/binding. */
export function getNameBinding(element: TmplAstElement): NameBinding | null {
  const boundName = findBoundAttribute(element, 'name');
  if (boundName) {
    return { kind: 'bound', value: unparseAsBindingExpression(boundName.value) };
  }
  const staticName = findTextAttribute(element, 'name');
  return staticName ? { kind: 'static', value: staticName.value } : null;
}

/**
 * Resolves a group's item `name` bindings into an attribute to hoist onto the group element, or a
 * failure when the items don't share one obvious `name`. A uniform static `name` needs nothing
 * hoisted (the group owns grouping); a uniform bound `name` is hoisted as `[name]`; a mix of
 * present/absent, differing static values, or differing bound expressions is a failure.
 */
export function getGroupNameResolution(bindings: Array<NameBinding | null>): GroupNameResolution {
  if (bindings.every((binding) => binding === null)) {
    return {};
  }
  if (bindings.some((binding) => binding === null)) {
    return { failure: true };
  }

  const presentBindings = bindings as NameBinding[];
  const [firstBinding] = presentBindings;
  if (presentBindings.every((binding) => binding.kind === 'static')) {
    return {};
  }

  const allSame = presentBindings.every(
    (binding) => binding.kind === firstBinding.kind && binding.value === firstBinding.value
  );
  if (!allSame) {
    return { failure: true };
  }
  return firstBinding.kind === 'bound'
    ? { attributeText: `[name]="${escapeForDoubleQuotedAttribute(firstBinding.value)}"` }
    : {};
}

/**
 * Returns the raw source text of an element's start tag (e.g. `<input type="radio" ...>`),
 * needed to recover attributes that Angular's template parser consumes entirely out of
 * `element.attributes` and doesn't expose on the AST at all - namely `i18n`/`i18n-*` translation
 * markers (see {@link getRawStartTagAttributeText} and {@link getRawI18nAttributeTexts}).
 */
export function getStartTagSourceText(element: TmplAstElement): string {
  const content = element.sourceSpan.start.file.content;
  const start = element.sourceSpan.start.offset;
  const end = element.startSourceSpan?.end.offset ?? content.indexOf('>', start) + 1;
  return content.slice(start, end);
}

/**
 * Angular's template parser consumes a bare `i18n` attribute (and any `i18n-<attrName>`
 * translation marker for another attribute, e.g. `i18n-aria-label`) into i18n metadata and
 * strips it out of `element.attributes` entirely - it isn't reachable at all from the parsed
 * AST. The only way to recover its exact source text (so it can be re-attached to a different
 * element than the one it originated from) is to pattern-match it out of the element's raw start
 * tag source.
 */
export function getRawStartTagAttributeText(element: TmplAstElement, name: string): string | null {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = new RegExp(`\\s${escapedName}(?:\\s*=\\s*("[^"]*"|'[^']*'))?(?=\\s|/?>)`).exec(
    getStartTagSourceText(element)
  );
  if (!match) {
    return null;
  }
  const value = match[1];
  return value ? `${name}=${value.replace(/^'([^']*)'$/, '"$1"')}` : name;
}

export function getRawI18nAttributeTexts(element: TmplAstElement): string[] {
  const matches = getStartTagSourceText(element).match(
    /\si18n(?:-[\w:-]+)?(?:\s*=\s*(?:"[^"]*"|'[^']*'))?(?=\s|\/?>)/g
  );
  return matches?.map((match) => match.trim()) ?? [];
}

/**
 * Renders the `i18n` translation marker (if any) from an element whose *content* became a
 * generated element's inner content (its own start tag - and thus this attribute - is otherwise
 * discarded, since only its inner content is preserved).
 */
export function getI18nAttributesText(element: TmplAstElement): string {
  return getRawStartTagAttributeText(element, 'i18n') ?? '';
}

/** Returns the exact source text for an attribute or binding node. */
export function getRawSourceText(
  element: TmplAstElement,
  node: { sourceSpan: { start: { offset: number }; end: { offset: number } } }
): string {
  const content = element.sourceSpan.start.file.content;
  return content.slice(node.sourceSpan.start.offset, node.sourceSpan.end.offset);
}

/** Returns source attributes/inputs/outputs on `element` that are not in `consumedNames`. */
export function getPreservedAttributesText(element: TmplAstElement, consumedNames: Set<string>): string {
  const attributes = [...element.attributes, ...element.inputs, ...element.outputs]
    .filter((node) => !consumedNames.has(node.name))
    .sort((left, right) => left.sourceSpan.start.offset - right.sourceSpan.start.offset)
    .map((node) => getRawSourceText(element, node));
  attributes.push(...getRawI18nAttributeTexts(element));

  return attributes.join(' ');
}

/**
 * Resolves an item's rendered `value` attribute: its own explicit `value` when present, otherwise
 * - when the group's resolved binding is a rewritten `[checked]="model === x"` comparison and the
 * item's own binding is that same comparison kind - the comparison's "other side" (the operand
 * that isn't the model expression), which becomes the item's implicit value.
 */
export function getItemValueExpression(
  valueAttribute: ValueAttribute | null,
  itemBinding: LegacyValueBinding | null,
  groupBinding: ResolvedLegacyValueBinding
): ValueAttribute | null {
  if (valueAttribute) {
    return valueAttribute;
  }
  if (groupBinding.kind !== 'checkedComparison' || itemBinding?.kind !== 'checkedComparison') {
    return null;
  }
  const expression =
    itemBinding.leftExpression === groupBinding.modelExpression
      ? itemBinding.rightExpression
      : itemBinding.leftExpression;
  const literalValue = getLiteralStringValue(expression);
  return {
    expression,
    render:
      literalValue !== null
        ? `value="${escapeForDoubleQuotedAttribute(literalValue)}"`
        : `[value]="${escapeForDoubleQuotedAttribute(expression)}"`
  };
}

export function renderRadioOptionMarkup(
  tagName: string,
  valueAttribute: ValueAttribute | null,
  itemBinding: LegacyValueBinding | null,
  groupBinding: ResolvedLegacyValueBinding | null,
  additionalAttributes: Array<string | null>,
  labelContent: string
): string {
  const renderedValue = groupBinding
    ? getItemValueExpression(valueAttribute, itemBinding, groupBinding)
    : valueAttribute;
  const attributes = [renderedValue?.render, ...additionalAttributes].filter(
    (attribute): attribute is string => !!attribute
  );
  const attributesText = attributes.length > 0 ? ` ${attributes.join(' ')}` : '';
  return `<${tagName}${attributesText}>${labelContent}</${tagName}>`;
}
