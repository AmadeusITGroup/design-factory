import { BindingType, TmplAstBoundEvent, TmplAstElement, TmplAstNode, TmplAstText } from '@angular/compiler';
import * as ts from 'typescript';
import { editStandaloneComponentImportsForModules } from '../shared/component-imports';
import { addNamedImports } from '../shared/import-edits';
import { createTemplateMigrationResult } from '../shared/template-result';
import {
  findTemplateElementsWithAncestors,
  getElementInnerSource,
  getStaticClassTokens,
  TemplateEdit
} from '../shared/template-edits';
import { editTemplateTodos, MigrationTodo, removeTemplateTodo } from '../shared/todo-comments';
import {
  ComponentMigrationDefinition,
  ComponentMigrationSourceContext,
  ComponentMigrationTemplateResult,
  StandaloneImportRequirement
} from '../shared/types';
import { migrateCheckboxStyle } from './steps/styles';

const CHECKBOX_MODULE = '@design-factory/angular/checkbox';
const CHECKBOX_BUTTON_MODULE = '@design-factory/angular/buttongroup/checkbox';
const FORM_FIELD_MODULE = '@design-factory/angular/form-field';
const ANGULAR_CORE_MODULE = '@angular/core';
const PREFIX_CONFIG_SERVICE_MODULE = '@reef/core';
const PREFIX_CONFIG_SERVICE_MEMBER = 'prefixConfigService';
const BUTTON_GROUP_CLASSES = new Set(['btn-group', 'btn-group-vertical']);
const FORM_CHECK_CLASSES = new Set(['form-check']);
const BUTTON_GROUP_LAYOUT_CLASSES = new Set([
  ...BUTTON_GROUP_CLASSES,
  'btn-group-sm',
  'btn-group-lg',
  'df-btn-group-spaced'
]);
const SUPPORTED_CHECKBOX_ATTRIBUTES = new Set([
  'id',
  'checked',
  'disabled',
  'required',
  'indeterminate',
  'aria-label',
  'aria-labelledby',
  'aria-describedby',
  'formControlName',
  'prefixId'
]);
const SUPPORTED_CHECKBOX_BINDINGS = new Set([
  'id',
  'checked',
  'disabled',
  'required',
  'indeterminate',
  'aria-label',
  'aria-labelledby',
  'aria-describedby',
  'formControl',
  'formControlName',
  'formField',
  'prefixId'
]);

const CHECKBOX_IMPORT: StandaloneImportRequirement = {
  moduleName: CHECKBOX_MODULE,
  symbolName: 'DfCheckbox'
};
const FORM_FIELD_IMPORT: StandaloneImportRequirement = {
  moduleName: FORM_FIELD_MODULE,
  symbolName: 'DfFormField'
};
const CHECKBOX_GROUP_IMPORT: StandaloneImportRequirement = {
  moduleName: CHECKBOX_MODULE,
  symbolName: 'DfCheckboxGroup'
};
const LABEL_IMPORT: StandaloneImportRequirement = {
  moduleName: FORM_FIELD_MODULE,
  symbolName: 'DfLabel'
};
const CHECKBOX_BUTTON_IMPORT: StandaloneImportRequirement = {
  moduleName: CHECKBOX_BUTTON_MODULE,
  symbolName: 'DfCheckboxButton'
};
const CHECKBOX_BUTTON_GROUP_IMPORT: StandaloneImportRequirement = {
  moduleName: CHECKBOX_BUTTON_MODULE,
  symbolName: 'DfCheckboxButtonGroup'
};

const UNSUPPORTED_TODO: MigrationTodo = {
  code: 'checkbox.unsupported-structure',
  marker: 'human',
  message: 'Legacy checkbox markup was not migrated because its structure or bindings require review.'
};
function getUnsupportedReasonTodo(reasons: string[]): MigrationTodo {
  return {
    code: 'checkbox.unsupported-reason',
    message: `Not migrated because: ${reasons.join('; ')}.`
  };
}
const SELECT_ALL_TODO: MigrationTodo = {
  code: 'checkbox.select-all',
  marker: 'human',
  message:
    'Convert select-all state to df-checkbox-group and df-checkbox-group-parent after reviewing child ownership and validation.'
};
const DYNAMIC_CLASS_TODO: MigrationTodo = {
  code: 'checkbox.dynamic-class',
  marker: 'human',
  message: 'Dynamic legacy checkbox classes were not migrated. Review their target component and state mapping.'
};
const REVIEW_TODO: MigrationTodo = {
  code: 'checkbox.review',
  message:
    'This checkbox was migrated automatically. Verify checked state, form integration, behavior, visual appearance, and accessible name.'
};

interface CheckboxPair {
  input: TmplAstElement;
  label: TmplAstElement;
  prefixIdExpression: string | null;
}

function isWhitespaceNode(node: TmplAstNode): boolean {
  return node instanceof TmplAstText && node.value.trim() === '';
}

function directElements(element: TmplAstElement): TmplAstElement[] | null {
  const elements: TmplAstElement[] = [];
  for (const child of element.children) {
    if (isWhitespaceNode(child)) {
      continue;
    }
    if (!(child instanceof TmplAstElement)) {
      return null;
    }
    elements.push(child);
  }
  return elements;
}

function hasStaticClass(element: TmplAstElement, className: string): boolean {
  return getStaticClassTokens(element).includes(className);
}

function hasAnyStaticClass(element: TmplAstElement, classes: Set<string>): boolean {
  return getStaticClassTokens(element).some((className) => classes.has(className));
}

function hasDynamicClass(element: TmplAstElement): boolean {
  return element.inputs.some(
    (input) => input.name === 'class' || input.name === 'ngClass' || input.type === BindingType.Class
  );
}

function staticAttribute(element: TmplAstElement, name: string): string | null {
  return element.attributes.find((attribute) => attribute.name === name)?.value ?? null;
}

function isCheckboxInput(element: TmplAstElement, className: 'form-check-input' | 'btn-check'): boolean {
  return (
    element.name === 'input' && staticAttribute(element, 'type') === 'checkbox' && hasStaticClass(element, className)
  );
}

function getEventHandlerSource(output: TmplAstBoundEvent): string {
  const content = output.sourceSpan.start.file.content;
  return content.slice(output.handlerSpan.start.offset, output.handlerSpan.end.offset).trim();
}

function hasNgModelBinding(input: TmplAstElement): boolean {
  return (
    input.inputs.some((binding) => binding.name === 'ngModel') ||
    input.outputs.some((output) => output.name === 'ngModelChange')
  );
}

/**
 * `[ngModelOptions]="{ standalone: true }"` only prevents the native `ngModel` from auto-registering
 * into a parent `NgForm`. An Angular `df-checkbox` is not an `ngModel` host and never registers, so
 * that flag is already the Angular default and is safe to drop. Any other option (notably
 * `updateOn`, or a non-standalone shape) changes registration or commit timing that the Angular
 * control cannot reproduce, so it must keep blocking migration.
 */
function hasDroppableNgModelOptions(input: TmplAstElement): boolean {
  const optionsBinding = input.inputs.find((binding) => binding.name === 'ngModelOptions');
  if (!optionsBinding) {
    return true;
  }
  const source = optionsBinding.sourceSpan.toString().replace(/\s+/g, '');
  return /^\[ngModelOptions\]=("|')\{standalone:true,?\}\1$/.test(source);
}

function hasSimpleNgModelBinding(input: TmplAstElement): boolean {
  if (!hasNgModelBinding(input)) {
    return true;
  }

  return (
    input.inputs.some((binding) => binding.name === 'ngModel') &&
    !input.attributes.some((attribute) => attribute.name === 'name' || attribute.name === 'formControlName') &&
    !input.inputs.some((binding) => binding.name === 'formControl' || binding.name === 'formField') &&
    hasDroppableNgModelOptions(input)
  );
}

function isTwoWayNgModelBinding(input: TmplAstElement): boolean {
  return input.inputs.some(
    (binding) => binding.name === 'ngModel' && /^\s*\[\(ngModel\)\]/.test(binding.sourceSpan.toString())
  );
}

function getCheckboxEventBinding(input: TmplAstElement): string | null {
  if (input.outputs.length === 0) {
    return '';
  }
  if (input.outputs.length !== 1) {
    return null;
  }

  const output = input.outputs[0];
  const handler = getEventHandlerSource(output);
  if (output.name === 'ngModelChange') {
    const ngModel = getBoundAttributeExpression(input, 'ngModel');
    const changeHandler = isTwoWayNgModelBinding(input) && ngModel ? `${ngModel} = $event` : handler;
    return `(checkedChange)="${changeHandler}"`;
  }
  if (output.name !== 'change') {
    return null;
  }

  const nonBooleanEventReference = handler
    .replace(/\$event\.(?:target|currentTarget)\.checked/g, '')
    .includes('$event');
  if (nonBooleanEventReference) {
    return null;
  }

  return `(checkedChange)="${handler.replace(/\$event\.(?:target|currentTarget)\.checked/g, '$event')}"`;
}

function isAttributeIdBinding(input: TmplAstElement): boolean {
  return input.inputs.some(
    (binding) => binding.name === 'id' && /^\s*\[attr\.id\]/.test(binding.sourceSpan.toString())
  );
}

function hasCompetingCheckboxStateBindings(input: TmplAstElement): boolean {
  const hasFormStateBinding =
    input.attributes.some((attribute) => attribute.name === 'formControlName') ||
    input.inputs.some((binding) => ['formControlName', 'formControl', 'formField'].includes(binding.name));
  const hasExplicitCheckboxState =
    input.attributes.some((attribute) => attribute.name === 'checked') ||
    input.inputs.some((binding) => ['checked', 'ngModel'].includes(binding.name));
  return hasFormStateBinding && hasExplicitCheckboxState;
}

function getUnsupportedInputReasons(input: TmplAstElement): string[] {
  const reasons: string[] = [];

  for (const attribute of input.attributes) {
    if (
      attribute.name !== 'class' &&
      attribute.name !== 'type' &&
      attribute.name !== 'name' &&
      attribute.name !== 'value' &&
      !SUPPORTED_CHECKBOX_ATTRIBUTES.has(attribute.name)
    ) {
      reasons.push(`unsupported static attribute "${attribute.name}"`);
    }
  }

  for (const binding of input.inputs) {
    if (binding.name === 'ngModelOptions' && hasDroppableNgModelOptions(input)) {
      continue;
    }
    if (binding.name !== 'ngModel' && !SUPPORTED_CHECKBOX_BINDINGS.has(binding.name)) {
      reasons.push(`unsupported binding "[${binding.name}]"`);
    }
  }

  if (isAttributeIdBinding(input)) {
    reasons.push('id is bound via [attr.id]; use a plain id or [id]');
  }
  if (hasCompetingCheckboxStateBindings(input)) {
    reasons.push('competing form-control and checked/ngModel state bindings');
  }
  if (!hasSimpleNgModelBinding(input)) {
    const hasNamedNgModel =
      input.inputs.some((binding) => binding.name === 'ngModel') &&
      input.attributes.some((attribute) => attribute.name === 'name');
    if (hasNamedNgModel) {
      reasons.push(
        'named ngModel registers a control into an enclosing template-driven NgForm via its "name" — dropping ' +
          'the name would detach it from form.value/reset/validation. Migrate to [checked] only after confirming ' +
          'there is no enclosing <form>/ngForm, otherwise move the control to Reactive or Signal Forms'
      );
    } else {
      reasons.push(
        'ngModel binding is not isolated (has formControlName, formControl, formField, or an ngModelOptions other than { standalone: true })'
      );
    }
  }

  if (input.outputs.length > 1) {
    reasons.push('input has more than one event listener');
  } else if (input.outputs.length === 1) {
    const output = input.outputs[0];
    if (output.name === 'change') {
      if (getCheckboxEventBinding(input) === null) {
        reasons.push(
          'native (change) handler reads the Event object, but checkedChange emits a boolean — migrate the template AND ' +
            'refactor the handler to take that boolean (change its signature to (checked: boolean) and drop the ' +
            '$event.target.checked read), or drop the handler if the form binding already tracks the value'
        );
      }
    } else if (output.name !== 'ngModelChange') {
      reasons.push(`unsupported event "(${output.name})" (native events such as (click) must be reviewed by a human)`);
    }
  }

  if (input.references.length > 0) {
    reasons.push('input has a template reference (#ref)');
  }

  return reasons;
}

function getUnsupportedLabelReasons(label: TmplAstElement): string[] {
  const reasons: string[] = [];
  if (label.inputs.some((input) => input.name !== 'for' && input.name !== 'prefixFor')) {
    reasons.push('label has bound inputs other than [for]/[prefixFor]');
  }
  if (label.outputs.length > 0) {
    reasons.push('label has event listeners');
  }
  return reasons;
}

function getCheckboxPairReasons(elements: TmplAstElement[], className: 'form-check-input' | 'btn-check'): string[] {
  if (elements.length !== 2) {
    return ['expected exactly one input.' + className + '[type=checkbox] and one matching <label>'];
  }

  const input = elements.find((element) => isCheckboxInput(element, className));
  const label = elements.find((element) => element.name === 'label');
  if (!input || !label) {
    return [`missing input.${className}[type=checkbox] or <label>`];
  }

  const reasons = [...getUnsupportedInputReasons(input), ...getUnsupportedLabelReasons(label)];
  if (!hasMatchingLabelReference(input, label)) {
    reasons.push('label "for"/"prefixFor" does not match the input "id"/"prefixId"');
  }
  return reasons;
}

function getUnsupportedFormCheckReasons(element: TmplAstElement): string[] {
  if (!hasSupportedFormCheckHost(element)) {
    return [`unsupported host element <${element.name}>; only <div> and <li> are migrated`];
  }
  const elements = directElements(element);
  if (!elements) {
    return ['form-check has a non-element child (text/interpolation/other node)'];
  }
  const reasons = getCheckboxPairReasons(elements, 'form-check-input');
  return reasons.length > 0 ? reasons : ['legacy checkbox markup requires review'];
}

function hasUnsupportedCheckboxBindings(input: TmplAstElement): boolean {
  return getUnsupportedInputReasons(input).length > 0;
}

function getForwardedCheckboxAttributes(input: TmplAstElement, usesPrefixId: boolean): string {
  const boundAttributeNames = new Set(input.inputs.map((binding) => binding.name));
  const attributes = [...input.attributes, ...input.inputs]
    .filter((attribute) => {
      const name = attribute.name;
      if (name === 'prefixId' || name === 'ngModel' || (usesPrefixId && name === 'id')) {
        return false;
      }
      return (
        (SUPPORTED_CHECKBOX_ATTRIBUTES.has(name) || SUPPORTED_CHECKBOX_BINDINGS.has(name)) &&
        (!input.attributes.some((staticAttribute) => staticAttribute === attribute) || !boundAttributeNames.has(name))
      );
    })
    .map((attribute) => {
      if (attribute.name === 'id' && attribute.sourceSpan.toString().includes('{{')) {
        const interpolationExpression = getAttributeExpression(input, 'id');
        return interpolationExpression ? `[id]="${interpolationExpression}"` : attribute.sourceSpan.toString();
      }
      return attribute.sourceSpan.toString();
    });
  const i18nAriaLabel = getI18nAttribute(input, 'i18n-aria-label');
  if (i18nAriaLabel) {
    attributes.push(i18nAriaLabel);
  }
  const ngModel = getBoundAttributeExpression(input, 'ngModel');
  if (ngModel) {
    attributes.push(`[checked]="${ngModel}"`);
  }
  return attributes.join(' ');
}

function getI18nAttribute(element: TmplAstElement, name: string): string {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return (
    element.startSourceSpan
      .toString()
      .match(new RegExp(`\\s${escapedName}(?=\\s|=|/?>)(?:\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s>]+))?`))?.[0]
      .trim() ?? ''
  );
}

function getLabelI18nAttribute(label: TmplAstElement): string {
  return getI18nAttribute(label, 'i18n');
}

function getBoundAttributeExpression(element: TmplAstElement, name: string): string | null {
  const value = element.inputs.find((input) => input.name === name)?.value;
  return value && 'source' in value && typeof value.source === 'string' ? value.source : null;
}

function escapeForDoubleQuotedAttribute(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function getAngularStringLiteral(value: string): string {
  return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r/g, '\\r').replace(/\n/g, '\\n')}'`;
}

function getInterpolationExpression(value: string): string | null {
  const interpolation = /{{\s*([^{}]+?)\s*}}/g;
  const parts: string[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = interpolation.exec(value))) {
    if (match.index > lastIndex) {
      parts.push(getAngularStringLiteral(value.slice(lastIndex, match.index)));
    }
    parts.push(match[1]);
    lastIndex = interpolation.lastIndex;
  }

  if (lastIndex === 0) {
    return null;
  }
  if (lastIndex < value.length) {
    parts.push(getAngularStringLiteral(value.slice(lastIndex)));
  }
  return parts.length > 0 ? parts.join(' + ') : null;
}

function getAttributeExpression(element: TmplAstElement, name: string): string | null {
  const staticValue = staticAttribute(element, name);
  if (staticValue !== null) {
    return getInterpolationExpression(staticValue) ?? getAngularStringLiteral(staticValue);
  }

  const boundExpression = getBoundAttributeExpression(element, name);
  return boundExpression ? (getInterpolationExpression(boundExpression) ?? boundExpression) : null;
}

function getPrefixedIdBinding(prefixIdExpression: string | null): string | null {
  return prefixIdExpression
    ? `[id]="${escapeForDoubleQuotedAttribute(`${PREFIX_CONFIG_SERVICE_MEMBER}.prefixId(${prefixIdExpression})`)}"`
    : null;
}

function getMatchingPrefixIdExpression(input: TmplAstElement, label: TmplAstElement): string | null {
  const inputPrefixIdExpression = getAttributeExpression(input, 'prefixId');
  const labelPrefixForExpression = getAttributeExpression(label, 'prefixFor');
  return inputPrefixIdExpression && inputPrefixIdExpression === labelPrefixForExpression
    ? inputPrefixIdExpression
    : null;
}

function hasMatchingLabelReference(input: TmplAstElement, label: TmplAstElement): boolean {
  const inputIdExpression = getAttributeExpression(input, 'id');
  const labelForExpression = getAttributeExpression(label, 'for');
  const inputPrefixIdExpression = getAttributeExpression(input, 'prefixId');
  const labelPrefixForExpression = getAttributeExpression(label, 'prefixFor');

  if (inputPrefixIdExpression || labelPrefixForExpression) {
    return (
      inputPrefixIdExpression === labelPrefixForExpression &&
      !!inputPrefixIdExpression &&
      (!inputIdExpression || inputIdExpression === labelForExpression) &&
      (!inputIdExpression || inputIdExpression === inputPrefixIdExpression)
    );
  }

  return !!inputIdExpression && inputIdExpression === labelForExpression;
}

function getCheckboxPair(elements: TmplAstElement[], className: 'form-check-input' | 'btn-check'): CheckboxPair | null {
  if (elements.length !== 2) {
    return null;
  }

  const input = elements.find((element) => isCheckboxInput(element, className));
  const label = elements.find((element) => element.name === 'label');
  if (
    !input ||
    !label ||
    hasUnsupportedCheckboxBindings(input) ||
    label.inputs.some((input) => input.name !== 'for' && input.name !== 'prefixFor') ||
    label.outputs.length > 0 ||
    !hasMatchingLabelReference(input, label)
  ) {
    return null;
  }

  return { input, label, prefixIdExpression: getMatchingPrefixIdExpression(input, label) };
}

/**
 * Tags allowed as an extra, non-label sibling inside a `.form-check` (e.g. a tooltip trigger or a
 * decorative icon next to the checkbox). Deliberately narrow: anything that could be a form
 * control, a nested checkbox, or an interactive element is excluded so it can never be mistaken
 * for — or swallow — the label.
 */
const NON_INTERACTIVE_SIBLING_TAGS = new Set(['span', 'i', 'small', 'em', 'strong', 'sup', 'sub']);

/**
 * Property/attribute bindings that are purely presentational and safe to carry over on a preserved
 * sibling: they set display state (title/tooltip text, classes, inline styles, ARIA/data via
 * `[attr.*]`) and evaluate in the same component context after the element is relocated verbatim
 * into the generated `df-form-field`. Any binding NOT on this list (a component input, a directive
 * input, `ngTemplateOutlet`, etc.) keeps the sibling — and the whole block — as legacy markup.
 */
const INERT_SIBLING_BINDINGS = new Set(['title', 'class', 'ngClass', 'style', 'id']);

function hasOnlyInertBindings(element: TmplAstElement): boolean {
  return element.inputs.every(
    (binding) => binding.type === BindingType.Attribute || INERT_SIBLING_BINDINGS.has(binding.name)
  );
}

/**
 * A sibling that may sit inside a `.form-check` alongside the input + matching label without
 * blocking migration: a known non-interactive tag carrying only inert presentational bindings
 * (`[title]`, `[class]`, `[ngClass]`, `[style]`, `[attr.*]`), no event listeners, and no template
 * reference. It is re-emitted verbatim in place (never consumed as label content); the label is
 * resolved solely by the id/for or prefixId/prefixFor association, so an extra tooltip/icon can
 * never corrupt the accessible name, and its own bindings keep evaluating unchanged.
 */
function isNonInteractiveSibling(element: TmplAstElement): boolean {
  return (
    NON_INTERACTIVE_SIBLING_TAGS.has(element.name) &&
    hasOnlyInertBindings(element) &&
    element.outputs.length === 0 &&
    element.references.length === 0 &&
    !isCheckboxInput(element, 'form-check-input') &&
    !isCheckboxInput(element, 'btn-check')
  );
}

/**
 * Conservative form-check pairing that tolerates extra non-interactive siblings (tooltip/icon) in
 * addition to the one input and its one matching label — resolving the label strictly by id/for or
 * prefixId/prefixFor association, never by position or content gathering. Returns null if there is
 * not exactly one checkbox input, not exactly one matching label, or any sibling that is not a
 * recognised non-interactive element.
 */
function getFormCheckPairWithSiblings(elements: TmplAstElement[]): CheckboxPair | null {
  const inputs = elements.filter((element) => isCheckboxInput(element, 'form-check-input'));
  const labels = elements.filter((element) => element.name === 'label');
  if (inputs.length !== 1 || labels.length !== 1) {
    return null;
  }
  const [input] = inputs;
  const [label] = labels;
  const others = elements.filter((element) => element !== input && element !== label);
  if (others.some((element) => !isNonInteractiveSibling(element))) {
    return null;
  }
  if (
    hasUnsupportedCheckboxBindings(input) ||
    label.inputs.some((binding) => binding.name !== 'for' && binding.name !== 'prefixFor') ||
    label.outputs.length > 0 ||
    !hasMatchingLabelReference(input, label)
  ) {
    return null;
  }
  return { input, label, prefixIdExpression: getMatchingPrefixIdExpression(input, label) };
}

function isToggleSwitch(element: TmplAstElement): boolean {
  return hasStaticClass(element, 'form-switch');
}

function isCheckboxFormCheck(element: TmplAstElement): boolean {
  const elements = directElements(element);
  return (
    hasStaticClass(element, 'form-check') &&
    !isToggleSwitch(element) &&
    !!elements?.some((child) => isCheckboxInput(child, 'form-check-input'))
  );
}

function hasSupportedFormCheckHost(element: TmplAstElement): boolean {
  return element.name === 'div' || element.name === 'li';
}

function getFormCheckPair(element: TmplAstElement): CheckboxPair | null {
  if (!isCheckboxFormCheck(element) || hasDynamicClass(element)) {
    return null;
  }
  const elements = directElements(element);
  return elements ? getCheckboxPair(elements, 'form-check-input') : null;
}

/**
 * Standalone form-check pairing: the strict two-child pairing, or, failing that, the conservative
 * sibling-tolerant pairing (input + matching label + non-interactive extras). Kept separate from
 * `getFormCheckPair` so the fieldset-group path, which renders label content into a shared
 * `df-checkbox-group` and cannot re-host extra siblings, stays strict.
 */
function getStandaloneFormCheckPair(element: TmplAstElement): CheckboxPair | null {
  if (!isCheckboxFormCheck(element) || hasDynamicClass(element)) {
    return null;
  }
  const elements = directElements(element);
  if (!elements) {
    return null;
  }
  return getCheckboxPair(elements, 'form-check-input') ?? getFormCheckPairWithSiblings(elements);
}

function getPreservedHostAttributes(element: TmplAstElement, legacyClasses: Set<string>): string {
  const source = element.startSourceSpan.start.file.content;
  const attributesStart = element.startSourceSpan.start.offset + element.name.length + 1;
  const attributesEnd = element.startSourceSpan.end.offset - 1;
  const classAttribute = element.attributes.find((attribute) => attribute.name === 'class');
  const preservedAttributes = classAttribute
    ? `${source.slice(attributesStart, classAttribute.sourceSpan.start.offset)}${source.slice(classAttribute.sourceSpan.end.offset, attributesEnd)}`
    : source.slice(attributesStart, attributesEnd);
  const remainingClasses = getStaticClassTokens(element).filter((className) => !legacyClasses.has(className));

  return [preservedAttributes.trim(), remainingClasses.length > 0 ? `class="${remainingClasses.join(' ')}"` : '']
    .filter(Boolean)
    .join(' ');
}

function getFormCheckMarkup(element: TmplAstElement, pair: CheckboxPair): string {
  const attributes = getForwardedCheckboxAttributes(pair.input, !!pair.prefixIdExpression);
  const prefixedIdBinding = getPrefixedIdBinding(pair.prefixIdExpression);
  const i18nAttribute = getLabelI18nAttribute(pair.label);
  const eventBinding = getCheckboxEventBinding(pair.input)!;
  const content = getElementInnerSource(pair.label).trim();
  const wrapperAttributes = getPreservedHostAttributes(element, FORM_CHECK_CLASSES);
  const preservedSiblings = (directElements(element) ?? [])
    .filter((child) => child !== pair.input && child !== pair.label)
    .map((child) => child.sourceSpan.toString())
    .join('\n  ');
  const checkboxMarkup = `<df-checkbox${attributes ? ` ${attributes}` : ''}${prefixedIdBinding ? ` ${prefixedIdBinding}` : ''}${i18nAttribute ? ` ${i18nAttribute}` : ''}${eventBinding ? ` ${eventBinding}` : ''}>${content}</df-checkbox>`;
  const formFieldBody = preservedSiblings ? `${checkboxMarkup}\n  ${preservedSiblings}` : checkboxMarkup;
  const formFieldMarkup = `<df-form-field${element.name === 'div' && wrapperAttributes ? ` ${wrapperAttributes}` : ''}>\n  ${formFieldBody}\n</df-form-field>`;

  return element.name === 'li'
    ? `<li${wrapperAttributes ? ` ${wrapperAttributes}` : ''}>\n  ${formFieldMarkup.replaceAll('\n', '\n  ')}\n</li>`
    : formFieldMarkup;
}

function hasSelectAllMarker(element: TmplAstElement): boolean {
  const source = element.sourceSpan.toString().toLowerCase();
  return source.includes('select all') || source.includes('indeterminate');
}

function getFieldsetGroupMarkup(
  element: TmplAstElement
): { markup: string; imports: StandaloneImportRequirement[] } | null {
  if (element.name !== 'fieldset' || element.attributes.length > 0 || element.inputs.length > 0) {
    return null;
  }

  const children = directElements(element);
  if (!children || children.length < 2) {
    return null;
  }

  const legend = children[0];
  const pairs = children.slice(1).map(getFormCheckPair);
  if (legend.name !== 'legend' || pairs.some((pair) => !pair)) {
    return null;
  }

  const checkboxMarkup = pairs
    .map((pair) => {
      const attributes = getForwardedCheckboxAttributes(pair!.input, !!pair!.prefixIdExpression);
      const prefixedIdBinding = getPrefixedIdBinding(pair!.prefixIdExpression);
      const i18nAttribute = getLabelI18nAttribute(pair!.label);
      const eventBinding = getCheckboxEventBinding(pair!.input)!;
      return `    <df-checkbox${attributes ? ` ${attributes}` : ''}${prefixedIdBinding ? ` ${prefixedIdBinding}` : ''}${i18nAttribute ? ` ${i18nAttribute}` : ''}${eventBinding ? ` ${eventBinding}` : ''}>${getElementInnerSource(pair!.label).trim()}</df-checkbox>`;
    })
    .join('\n');
  const wrapperAttributes = getPreservedHostAttributes(element, new Set());
  return {
    markup: `<df-form-field${wrapperAttributes ? ` ${wrapperAttributes}` : ''}>\n  <df-label>${getElementInnerSource(legend).trim()}</df-label>\n  <df-checkbox-group>\n${checkboxMarkup}\n  </df-checkbox-group>\n</df-form-field>`,
    imports: [CHECKBOX_IMPORT, CHECKBOX_GROUP_IMPORT, FORM_FIELD_IMPORT, LABEL_IMPORT]
  };
}

function getButtonGroupMarkup(
  element: TmplAstElement
): { markup: string; imports: StandaloneImportRequirement[] } | null {
  if (!hasAnyStaticClass(element, BUTTON_GROUP_CLASSES) || hasDynamicClass(element)) {
    return null;
  }

  const classes = getStaticClassTokens(element);
  const children = directElements(element);
  if (!children || children.length === 0 || children.length % 2 !== 0) {
    return null;
  }

  const pairs: CheckboxPair[] = [];
  for (let index = 0; index < children.length; index += 2) {
    const pair = getCheckboxPair(children.slice(index, index + 2), 'btn-check');
    if (!pair) {
      return null;
    }
    pairs.push(pair);
  }

  const appearances = new Set(
    pairs.map((pair) =>
      hasStaticClass(pair.label, 'btn-outline-primary')
        ? 'outline'
        : hasStaticClass(pair.label, 'btn-primary')
          ? 'solid'
          : null
    )
  );
  if (
    appearances.has(null) ||
    appearances.size !== 1 ||
    pairs.some((pair) => pair.label.inputs.length > 0 || pair.label.outputs.length > 0)
  ) {
    return null;
  }

  const groupAttributes = [
    getPreservedHostAttributes(element, BUTTON_GROUP_LAYOUT_CLASSES),
    appearances.has('outline') ? 'appearance="outline"' : '',
    classes.includes('df-btn-group-spaced') ? 'spaced' : '',
    classes.includes('btn-group-vertical') ? 'orientation="vertical"' : '',
    classes.includes('btn-group-sm') ? 'size="sm"' : classes.includes('btn-group-lg') ? 'size="lg"' : ''
  ].filter(Boolean);
  const buttonMarkup = pairs
    .map((pair) => {
      const attributes = getForwardedCheckboxAttributes(pair.input, !!pair.prefixIdExpression);
      const prefixedIdBinding = getPrefixedIdBinding(pair.prefixIdExpression);
      const i18nAttribute = getLabelI18nAttribute(pair.label);
      const eventBinding = getCheckboxEventBinding(pair.input)!;
      return `  <df-checkbox-button${attributes ? ` ${attributes}` : ''}${prefixedIdBinding ? ` ${prefixedIdBinding}` : ''}${i18nAttribute ? ` ${i18nAttribute}` : ''}${eventBinding ? ` ${eventBinding}` : ''}>${getElementInnerSource(pair.label).trim()}</df-checkbox-button>`;
    })
    .join('\n');

  return {
    markup: `<df-checkbox-button-group${groupAttributes.length ? ` ${groupAttributes.join(' ')}` : ''}>\n${buttonMarkup}\n</df-checkbox-button-group>`,
    imports: [CHECKBOX_BUTTON_IMPORT, CHECKBOX_BUTTON_GROUP_IMPORT]
  };
}

function getUnsupportedButtonGroupReasons(element: TmplAstElement): string[] {
  const reasons: string[] = [];
  if (hasDynamicClass(element)) {
    reasons.push('button group has a dynamic class binding');
  }

  const children = directElements(element);
  if (!children || children.length === 0 || children.length % 2 !== 0) {
    reasons.push('button group children are not an even number of input/label pairs');
    return reasons;
  }

  const pairs: CheckboxPair[] = [];
  for (let index = 0; index < children.length; index += 2) {
    const slice = children.slice(index, index + 2);
    const pair = getCheckboxPair(slice, 'btn-check');
    if (pair) {
      pairs.push(pair);
    } else {
      reasons.push(...getCheckboxPairReasons(slice, 'btn-check'));
    }
  }

  const appearances = new Set(
    pairs.map((pair) =>
      hasStaticClass(pair.label, 'btn-outline-primary')
        ? 'outline'
        : hasStaticClass(pair.label, 'btn-primary')
          ? 'solid'
          : null
    )
  );
  if (pairs.length > 0 && (appearances.has(null) || appearances.size !== 1)) {
    reasons.push(
      'button labels use mixed or unrecognized appearances (need all btn-primary or all btn-outline-primary)'
    );
  }
  if (pairs.some((pair) => pair.label.inputs.length > 0 || pair.label.outputs.length > 0)) {
    reasons.push('button label has bindings or event listeners');
  }

  return reasons.length > 0 ? [...new Set(reasons)] : ['legacy button-check group requires review'];
}

function migrateCheckboxTemplate(template: string): ComponentMigrationTemplateResult {
  const edits: TemplateEdit[] = [];
  const standaloneImports: StandaloneImportRequirement[] = [];
  const migratedRanges: Array<{ start: number; end: number }> = [];

  for (const { element } of findTemplateElementsWithAncestors(template, (candidate) => candidate.name === 'fieldset')) {
    const result = getFieldsetGroupMarkup(element);
    if (!result) {
      continue;
    }
    editTemplateTodos(element, [REVIEW_TODO], edits);
    edits.push({ start: element.sourceSpan.start.offset, end: element.sourceSpan.end.offset, text: result.markup });
    standaloneImports.push(...result.imports);
    migratedRanges.push({ start: element.sourceSpan.start.offset, end: element.sourceSpan.end.offset });
  }

  for (const { element } of findTemplateElementsWithAncestors(template, (candidate) =>
    hasAnyStaticClass(candidate, BUTTON_GROUP_CLASSES)
  )) {
    const result = getButtonGroupMarkup(element);
    if (result) {
      editTemplateTodos(element, [REVIEW_TODO], edits);
      edits.push({ start: element.sourceSpan.start.offset, end: element.sourceSpan.end.offset, text: result.markup });
      standaloneImports.push(...result.imports);
    } else if (
      element.children.some((child) => child instanceof TmplAstElement && hasStaticClass(child, 'btn-check'))
    ) {
      editTemplateTodos(
        element,
        [UNSUPPORTED_TODO, getUnsupportedReasonTodo(getUnsupportedButtonGroupReasons(element))],
        edits
      );
    }
  }

  for (const { element, ancestors } of findTemplateElementsWithAncestors(template, isCheckboxFormCheck)) {
    if (
      migratedRanges.some(
        (range) => element.sourceSpan.start.offset >= range.start && element.sourceSpan.end.offset <= range.end
      )
    ) {
      continue;
    }
    if (ancestors.some((ancestor) => hasStaticClass(ancestor, 'form-check'))) {
      continue;
    }
    if (!hasSupportedFormCheckHost(element)) {
      editTemplateTodos(
        element,
        [UNSUPPORTED_TODO, getUnsupportedReasonTodo(getUnsupportedFormCheckReasons(element))],
        edits
      );
      continue;
    }
    if (hasSelectAllMarker(element)) {
      editTemplateTodos(element, [SELECT_ALL_TODO], edits);
      continue;
    }
    const pair = getStandaloneFormCheckPair(element);
    if (pair) {
      editTemplateTodos(element, [REVIEW_TODO], edits);
      const resolvedTodo = removeTemplateTodo(element, UNSUPPORTED_TODO.code);
      if (resolvedTodo) {
        edits.push(resolvedTodo);
      }
      edits.push({
        start: element.sourceSpan.start.offset,
        end: element.sourceSpan.end.offset,
        text: getFormCheckMarkup(element, pair)
      });
      standaloneImports.push(CHECKBOX_IMPORT, FORM_FIELD_IMPORT);
    } else if (hasDynamicClass(element)) {
      editTemplateTodos(element, [DYNAMIC_CLASS_TODO], edits);
    } else {
      editTemplateTodos(
        element,
        [UNSUPPORTED_TODO, getUnsupportedReasonTodo(getUnsupportedFormCheckReasons(element))],
        edits
      );
    }
  }

  return createTemplateMigrationResult(template, edits, standaloneImports);
}

function countCheckboxUsages(template: string): number {
  return findTemplateElementsWithAncestors(
    template,
    (element) => hasStaticClass(element, 'btn-check') || isCheckboxFormCheck(element)
  ).length;
}

function componentUsesPrefixedCheckboxId(templates: string[]): boolean {
  return templates.some((template) => template.includes(`${PREFIX_CONFIG_SERVICE_MEMBER}.prefixId(`));
}

function hasClassMemberNamed(component: ts.ClassDeclaration, memberName: string): boolean {
  return component.members.some(
    (member) => 'name' in member && member.name?.getText(component.getSourceFile()) === memberName
  );
}

function editPrefixConfigServiceInjection(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const edits: TemplateEdit[] = [];
  let needsAngularInjectImport = false;
  let needsPrefixConfigServiceImport = false;

  for (const [component, templates] of context.templatesByComponent) {
    if (!componentUsesPrefixedCheckboxId(templates) || hasClassMemberNamed(component, PREFIX_CONFIG_SERVICE_MEMBER)) {
      continue;
    }

    const firstMember = component.members[0];
    edits.push(
      firstMember
        ? {
            start: firstMember.getStart(context.sourceFile),
            end: firstMember.getStart(context.sourceFile),
            text: `protected readonly ${PREFIX_CONFIG_SERVICE_MEMBER} = inject(PrefixConfigService);\n\n  `
          }
        : {
            start: component.getEnd() - 1,
            end: component.getEnd() - 1,
            text: `\n  protected readonly ${PREFIX_CONFIG_SERVICE_MEMBER} = inject(PrefixConfigService);\n`
          }
    );
    needsAngularInjectImport = true;
    needsPrefixConfigServiceImport = true;
  }

  if (needsAngularInjectImport) {
    edits.push(...addNamedImports(context.sourceFile, ANGULAR_CORE_MODULE, ['inject']));
  }
  if (needsPrefixConfigServiceImport) {
    edits.push(...addNamedImports(context.sourceFile, PREFIX_CONFIG_SERVICE_MODULE, ['PrefixConfigService']));
  }
  return edits;
}

function migrateCheckboxSourceFile(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const indirectImportsTodo: MigrationTodo = {
    code: 'checkbox.indirect-component-imports',
    message: 'Component imports use an indirect value. Add the required checkbox components after verifying its shape.'
  };
  return [
    ...editStandaloneComponentImportsForModules(
      context,
      [CHECKBOX_MODULE, CHECKBOX_BUTTON_MODULE, FORM_FIELD_MODULE],
      indirectImportsTodo
    ),
    ...editPrefixConfigServiceInjection(context)
  ];
}

export const checkboxMigration: ComponentMigrationDefinition = {
  id: 'checkbox',
  countLegacyTemplateUsages: countCheckboxUsages,
  migrateTemplate: migrateCheckboxTemplate,
  migrateStyle: migrateCheckboxStyle,
  migrateSourceFile: migrateCheckboxSourceFile
};
