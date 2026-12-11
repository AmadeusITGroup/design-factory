import {
  ASTWithSource,
  BindingType,
  Element as HtmlElement,
  HtmlParser,
  Interpolation,
  LiteralPrimitive,
  parseTemplate,
  TmplAstBoundText,
  TmplAstElement,
  TmplAstForLoopBlock,
  TmplAstIfBlock,
  TmplAstNode,
  TmplAstSwitchBlock,
  TmplAstTemplate,
  TmplAstText,
  Unary
} from '@angular/compiler';
import { editStandaloneComponentImportsForModules } from '../shared/component-imports';
import { getNodeChildCollections, getSignificantChildren } from '../shared/control-flow';
import { getRawI18nAttributeTexts, getRawStartTagAttributeText } from '../shared/legacy-item-attributes';
import { escapeForDoubleQuotedAttribute } from '../shared/legacy-value-binding';
import { migrateLegacyStyleSelectors } from '../shared/style-todos';
import {
  editEndTagName,
  editStartTagName,
  editStaticClassTokens,
  findBoundAttribute,
  findTemplateElementsWithAncestors,
  findTextAttribute,
  getDescendantElements,
  getElementInnerSource,
  getStaticClassTokens,
  getStaticOrInterpolatedClassTokens,
  hasAttributeOrInput,
  hasDynamicClassBinding,
  insertStartTagAttributes,
  removeTextAttribute,
  TemplateEdit,
  TemplateElementMatch,
  visitTemplateNodes
} from '../shared/template-edits';
import { createTemplateMigrationResult } from '../shared/template-result';
import { editTemplateTodos, MigrationTodo, removeTemplateTodo } from '../shared/todo-comments';
import { ComponentMigrationDefinition, StandaloneImportRequirement } from '../shared/types';
import { unparse } from '../shared/unparser';

const INPUT_MODULE = '@design-factory/angular/input';
const FORM_FIELD_MODULE = '@design-factory/angular/form-field';
const BUTTON_MODULE = '@design-factory/angular/button';
const NEW_INPUTS = new Set(['dfInput', 'dfNumberInput', 'dfTextArea']);
const TEXT_TYPES = new Set([
  'date',
  'datetime-local',
  'email',
  'month',
  'password',
  'search',
  'tel',
  'text',
  'time',
  'url',
  'week'
]);
const OTHER_CONTROLS = new Set([
  'checkbox',
  'radio',
  'file',
  'hidden',
  'range',
  'color',
  'button',
  'submit',
  'reset',
  'image'
]);
const INPUT_CLASSES = new Set(['form-control', 'form-control-sm', 'form-control-lg', 'form-control-plaintext']);
const GROUP_CLASSES = new Set([
  'input-group',
  'input-group-sm',
  'input-group-lg',
  'df-input-prepend',
  'df-input-append'
]);
const FORM_SIZE_CLASSES = new Set(['form-sm', 'form-lg']);
const GROUP_INPUT_CLASSES = new Set([...INPUT_CLASSES, 'df-input-withicon', 'prepend', 'append']);
const ADDON_WRAPPER_CLASSES = new Set(['input-group-prepend', 'input-group-append']);
const COL_FORM_LABEL_CLASSES = new Set(['col-form-label', 'col-form-label-sm', 'col-form-label-lg']);
const LABEL_CLASSES = new Set(['form-label', 'form-control-label', ...COL_FORM_LABEL_CLASSES]);
const COMPLEX_LAYOUT_CLASSES = new Set(['input-group', 'form-floating', 'df-input-append', 'df-input-prepend']);
const STATE_CLASSES = new Set([
  'is-invalid',
  'is-valid',
  'ng-invalid',
  'ng-valid',
  'ng-touched',
  'has-error',
  'has-success',
  'was-validated'
]);
const NATIVE_ATTRIBUTES = new Set([
  'id',
  'class',
  'title',
  'role',
  'tabindex',
  'lang',
  'dir',
  'hidden',
  'accesskey',
  'translate',
  'style'
]);
const BUTTON_ATTRIBUTES = new Set([
  ...NATIVE_ATTRIBUTES,
  'type',
  'name',
  'value',
  'disabled',
  'autofocus',
  'form',
  'formaction',
  'formenctype',
  'formmethod',
  'formnovalidate',
  'formtarget'
]);
const INPUT_ATTRIBUTES = new Set([
  ...NATIVE_ATTRIBUTES,
  'type',
  'name',
  'value',
  'placeholder',
  'autocomplete',
  'autocorrect',
  'autocapitalize',
  'spellcheck',
  'inputmode',
  'pattern',
  'min',
  'max',
  'step',
  'minlength',
  'maxlength',
  'size',
  'required',
  'disabled',
  'readonly',
  'autofocus',
  'list',
  'enterkeyhint',
  'form',
  'formControlName',
  'ngModel'
]);
const INPUT_BINDINGS = new Set([
  ...INPUT_ATTRIBUTES,
  'readOnly',
  'ngModel',
  'ngModelOptions',
  'formControl',
  'formField'
]);
const TEXTAREA_ATTRIBUTES = new Set([...INPUT_ATTRIBUTES, 'rows', 'cols', 'wrap']);
const TEXTAREA_BINDINGS = new Set([...INPUT_BINDINGS, 'rows', 'cols', 'wrap']);
const HINT_ELEMENTS = new Set(['div', 'span', 'small', 'p']);
const LABEL_ATTRIBUTES = new Set([...NATIVE_ATTRIBUTES, 'for']);
const OWNED_ATTRIBUTES = new Set(['id', 'type', 'value', 'disabled', 'readonly', 'required', 'aria-describedby']);
const REVIEW_TODO: MigrationTodo = {
  code: 'input.review',
  message:
    'This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility.'
};

function staticClasses(element: TmplAstElement, classes: ReadonlySet<string>): boolean {
  return getStaticOrInterpolatedClassTokens(element).some((name) => classes.has(name));
}

type FormSize = 'sm' | 'lg';

function findInputMigrationElements(template: string): TemplateElementMatch[] {
  const elements = findTemplateElementsWithAncestors(template, () => true);
  if (!/ngbPaginationPages|ngbDatepicker|dfDatepickerRange/.test(template)) {
    return elements;
  }
  const datepickers: TmplAstNode[] = elements
    .filter(
      ({ element }) =>
        (element.name === 'input' && hasAttributeOrInput(element, 'ngbDatepicker')) ||
        hasAttributeOrInput(element, 'dfDatepickerRange')
    )
    .map(({ element }) => element);
  const excluded: TmplAstNode[] = [];
  visitTemplateNodes(
    parseTemplate(template, 'component-template.html', { preserveWhitespaces: true, preserveLineEndings: true }).nodes,
    (node) => {
      if (node instanceof TmplAstTemplate) {
        const attributes = [...node.attributes, ...node.inputs, ...node.templateAttrs];
        if (attributes.some((attribute) => attribute.name === 'ngbPaginationPages')) {
          excluded.push(node);
        }
        if (attributes.some((attribute) => attribute.name === 'dfDatepickerRange')) {
          datepickers.push(node);
        }
      }
    }
  );
  const contains = (outer: TmplAstNode, inner: TmplAstNode) =>
    inner.sourceSpan.start.offset >= outer.sourceSpan.start.offset &&
    inner.sourceSpan.end.offset <= outer.sourceSpan.end.offset;
  excluded.push(
    ...datepickers,
    ...elements
      .filter(
        ({ element }) => isLegacyGroup(element) && datepickers.some((datepicker) => contains(element, datepicker))
      )
      .map(({ element }) => element)
  );
  return elements.filter(({ element }) => !excluded.some((node) => contains(node, element)));
}

function legacySize(element: TmplAstElement, prefix: string): FormSize | undefined {
  const classes = getStaticClassTokens(element);
  return classes.includes(`${prefix}-sm`) ? 'sm' : classes.includes(`${prefix}-lg`) ? 'lg' : undefined;
}

function inheritedFormSizing(ancestors: TmplAstElement[]): { size?: FormSize; reasons: string[] } {
  const sizes = new Set<FormSize>();
  const reasons: string[] = [];
  for (const ancestor of ancestors) {
    if (ancestor.name === 'ng-container' || ancestor.name === 'ng-template') {
      continue;
    }
    for (const name of getStaticClassTokens(ancestor)) {
      if (FORM_SIZE_CLASSES.has(name)) {
        sizes.add(name === 'form-sm' ? 'sm' : 'lg');
      }
    }
    if (
      ancestor.inputs.some(
        (binding) =>
          FORM_SIZE_CLASSES.has(binding.name) ||
          ((binding.name === 'class' || binding.name === 'ngClass') &&
            /\bform-(?:sm|lg)\b/.test(unparse(binding.value)))
      )
    ) {
      reasons.push('dynamic inherited form sizing needs review');
    }
  }
  if (sizes.size > 1) {
    reasons.push('conflicting form-sm and form-lg scopes need review');
  }
  return { size: sizes.size === 1 ? [...sizes][0] : undefined, reasons: [...new Set(reasons)] };
}

function isNewInput(element: TmplAstElement): boolean {
  return hasAttributeOrInput(element, NEW_INPUTS);
}

function isOtherControl(element: TmplAstElement): boolean {
  return OTHER_CONTROLS.has(findTextAttribute(element, 'type')?.value ?? '');
}

function isLegacyInput(element: TmplAstElement): boolean {
  return (
    (element.name === 'input' || element.name === 'textarea') &&
    !isNewInput(element) &&
    !isOtherControl(element) &&
    (staticClasses(element, INPUT_CLASSES) ||
      element.inputs.some(
        (binding) =>
          INPUT_CLASSES.has(binding.name) ||
          ((binding.name === 'class' || binding.name === 'ngClass') && /\bform-control\b/.test(unparse(binding.value)))
      ))
  );
}

function associationKey(element: TmplAstElement, name: string): string | undefined {
  const attribute = findTextAttribute(element, name);
  if (attribute) {
    return attribute.value ? JSON.stringify(attribute.value) : undefined;
  }
  const binding = findBoundAttribute(element, name);
  return binding ? unparse(binding.value) : undefined;
}

function labelTargets(label: TmplAstElement, elements: TemplateElementMatch[]): TmplAstElement[] {
  const key = associationKey(label, 'for');
  return key === undefined
    ? []
    : elements.map(({ element }) => element).filter((element) => associationKey(element, 'id') === key);
}

function isLegacyLabel(element: TmplAstElement, elements: TemplateElementMatch[]): boolean {
  if (
    element.name !== 'label' ||
    staticClasses(element, new Set(['visually-hidden', 'form-check-label', 'btn', 'df-form-switch-name']))
  ) {
    return false;
  }
  const targets = labelTargets(element, elements);
  if (targets.length && targets.every((target) => target.name === 'input' && isOtherControl(target))) {
    return false;
  }
  return (
    staticClasses(element, LABEL_CLASSES) ||
    hasAttributeOrInput(element, 'prefixFor') ||
    associationKey(element, 'for') !== undefined
  );
}

function unsupportedTodos(element: TmplAstElement, reasons: string[], edits: TemplateEdit[]) {
  editTemplateTodos(
    element,
    [
      {
        code: 'input.unsupported-structure',
        marker: 'human',
        message: 'This legacy label or input requires review before migration.'
      },
      { code: 'input.unsupported-reason', message: `Not migrated because: ${reasons.join('; ')}.` }
    ],
    edits
  );
}

function hasValidationState(element: TmplAstElement): boolean {
  return (
    staticClasses(element, STATE_CLASSES) ||
    element.inputs.some(
      (binding) =>
        STATE_CLASSES.has(binding.name) ||
        ((binding.name === 'class' || binding.name === 'ngClass') &&
          /\b(?:is-invalid|is-valid|ng-invalid|ng-touched|has-error|has-success|was-validated)\b/.test(
            unparse(binding.value)
          ))
    )
  );
}

function hasComplexLayout(element: TmplAstElement): boolean {
  return (
    staticClasses(element, COMPLEX_LAYOUT_CLASSES) ||
    element.inputs.some(
      (binding) =>
        COMPLEX_LAYOUT_CLASSES.has(binding.name) ||
        ((binding.name === 'class' || binding.name === 'ngClass') &&
          /\b(?:input-group|form-floating|df-input-append|df-input-prepend)\b/.test(unparse(binding.value)))
    )
  );
}

function attributeReasons(element: TmplAstElement, attributes: Set<string>, bindings: Set<string>): string[] {
  const reasons: string[] = [];
  if (element.attributes.filter((attribute) => attribute.name === 'class').length > 1) {
    reasons.push('duplicate class attributes need their effective styling checked');
  }
  for (const attribute of element.attributes) {
    if (!attributes.has(attribute.name) && !/^(?:data-|aria-|i18n(?:-|$))/.test(attribute.name)) {
      reasons.push(`unsupported attribute or directive "${attribute.name}"`);
    }
    if (['aria-invalid', 'aria-required'].includes(attribute.name)) {
      reasons.push(`explicit "${attribute.name}" conflicts with control-managed state`);
    }
    if (['required', 'disabled', 'readonly'].includes(attribute.name) && attribute.value === 'false') {
      reasons.push(`native boolean attribute "${attribute.name}" has a literal false string`);
    }
  }
  for (const binding of element.inputs) {
    if (
      binding.type === BindingType.Class ||
      binding.type === BindingType.Style ||
      binding.type === BindingType.Animation
    ) {
      continue;
    }
    if (!bindings.has(binding.name) && !/^(?:data-|aria-|i18n(?:-|$))/.test(binding.name)) {
      reasons.push(`unsupported binding or directive "${binding.name}"`);
    }
    if (
      ['aria-invalid', 'aria-required'].includes(binding.name) ||
      (binding.type === BindingType.Attribute && OWNED_ATTRIBUTES.has(binding.name))
    ) {
      reasons.push(
        `binding "${binding.sourceSpan.toString().split('=')[0]}" conflicts with component-owned attributes`
      );
    }
  }
  return reasons;
}

function inputReasons(
  { element, ancestors }: TemplateElementMatch,
  groups: ReadonlySet<TmplAstElement> = new Set()
): string[] {
  const textarea = element.name === 'textarea';
  const reasons = attributeReasons(
    element,
    textarea ? TEXTAREA_ATTRIBUTES : INPUT_ATTRIBUTES,
    textarea ? TEXTAREA_BINDINGS : INPUT_BINDINGS
  );
  const sizing = inheritedFormSizing(ancestors);
  reasons.push(...sizing.reasons);
  const explicitSize = legacySize(element, 'form-control');
  if (sizing.size && explicitSize && sizing.size !== explicitSize) {
    reasons.push('explicit input size conflicts with inherited form sizing');
  }
  if (textarea) {
    const content = textareaContentValue(element);
    if (content === undefined) {
      reasons.push('textarea content cannot be safely mapped to a value binding');
    } else if (
      content &&
      ['value', 'formControl', 'formControlName', 'formField', 'ngModel'].some((name) =>
        hasAttributeOrInput(element, name)
      )
    ) {
      reasons.push('textarea content competes with a value or form binding');
    }
    if (content && element.i18n && !textareaTranslationKey(element)) {
      reasons.push('textarea content belongs to an enclosing translation message');
    }
    if (ancestors.some((ancestor) => ancestor.name === 'df-input-group')) {
      reasons.push('textarea is not supported inside df-input-group');
    }
  } else if (findBoundAttribute(element, 'type')) {
    reasons.push('dynamic input type needs its possible values and model type checked');
  } else {
    const type = findTextAttribute(element, 'type')?.value ?? 'text';
    if (type === 'number' ? !inputComponent(element) : !TEXT_TYPES.has(type)) {
      reasons.push(
        type === 'number'
          ? 'number input needs its numeric versus string model contract checked'
          : `unsupported input type "${type}"`
      );
    }
    if (inputComponent(element) === 'DfNumberInput') {
      const inputmode = findTextAttribute(element, 'inputmode');
      const binding = findBoundAttribute(element, 'inputmode');
      const value = binding?.value instanceof ASTWithSource ? binding.value.ast : binding?.value;
      if (
        (inputmode && !['numeric', 'decimal'].includes(inputmode.value)) ||
        (binding &&
          (binding.type === BindingType.Attribute ||
            !(value instanceof LiteralPrimitive) ||
            (value.value !== 'numeric' && value.value !== 'decimal')))
      ) {
        reasons.push('numeric inputmode must be a known numeric or decimal value supported by DfNumberInput');
      }
    }
  }
  if (element.outputs.some((output) => output.name === 'touch' || output.name === 'valueChange')) {
    reasons.push('native event binding collides with a component output');
  }
  if (hasDynamicClassBinding(element) || hasValidationState(element)) {
    reasons.push('dynamic classes or explicit validation state need a behavior-preserving mapping');
  }
  if (
    getStaticClassTokens(element).some(
      (name) =>
        (name.startsWith('df-input-') &&
          !(name === 'df-input-withicon' && ancestors.some((ancestor) => groups.has(ancestor)))) ||
        name === 'form-control-plaintext'
    )
  ) {
    reasons.push('legacy input composition or plaintext styling needs review');
  }
  if (
    ancestors.some((ancestor) => (!groups.has(ancestor) && hasComplexLayout(ancestor)) || hasValidationState(ancestor))
  ) {
    reasons.push('surrounding input group, floating label, inherited size, or validation state needs review');
  }
  const formBindings = ['formControl', 'formControlName', 'formField', 'ngModel'].filter((name) =>
    hasAttributeOrInput(element, name)
  );
  if (formBindings.length > 1 || (formBindings.length && hasAttributeOrInput(element, 'value'))) {
    reasons.push('competing value and form bindings need their source of truth checked');
  }
  if (staticClasses(element, new Set(['form-control-sm'])) && staticClasses(element, new Set(['form-control-lg']))) {
    reasons.push('conflicting input sizes');
  }
  return reasons;
}

function mandatoryIndicators(label: TmplAstElement): TmplAstElement[] {
  return getDescendantElements(label).filter((element) => staticClasses(element, new Set(['mandatory-indicator'])));
}

function isSimpleIndicator(element: TmplAstElement): boolean {
  return (
    element.name === 'span' &&
    getStaticClassTokens(element).every((name) => name === 'mandatory-indicator') &&
    element.attributes.every(
      (attribute) => attribute.name === 'class' || (attribute.name === 'aria-hidden' && attribute.value === 'true')
    ) &&
    !element.inputs.length &&
    !element.outputs.length &&
    !element.references.length &&
    element.children.every((child) => child instanceof TmplAstText) &&
    getElementInnerSource(element).trim() === '*'
  );
}

function labelInfoTooltip(label: TmplAstElement): { element: TmplAstElement; attributes: string[] } | undefined {
  const icons = getDescendantElements(label).filter(
    (element) => hasAttributeOrInput(element, 'ngbTooltip') || hasAttributeOrInput(element, 'dfTooltip')
  );
  if (icons.length !== 1) {
    return undefined;
  }
  const [icon] = icons;
  const tooltips = [...icon.attributes, ...icon.inputs].filter((attribute) =>
    ['ngbTooltip', 'dfTooltip'].includes(attribute.name)
  );
  if (
    tooltips.length !== 1 ||
    !label.children.includes(icon) ||
    !['span', 'i'].includes(icon.name) ||
    !staticClasses(icon, new Set(['fa-info-circle', 'fa-circle-info', 'fa-info', 'icon-info'])) ||
    getSignificantChildren(icon.children).length ||
    icon.outputs.length ||
    icon.references.length ||
    icon.attributes.some(
      (attribute) =>
        !['class', tooltips[0].name, `i18n-${tooltips[0].name}`].includes(attribute.name) &&
        !(attribute.name === 'aria-hidden' && attribute.value === 'true')
    ) ||
    icon.inputs.some((binding) => binding.name !== tooltips[0].name)
  ) {
    return undefined;
  }
  const tooltip = tooltips[0];
  const binding = findBoundAttribute(icon, tooltip.name);
  const value = binding?.value instanceof ASTWithSource ? binding.value.ast : binding?.value;
  if (
    binding
      ? binding.type !== BindingType.Property ||
        !(value instanceof Interpolation || (value instanceof LiteralPrimitive && typeof value.value === 'string'))
      : !findTextAttribute(icon, tooltip.name)?.value.trim()
  ) {
    return undefined;
  }
  const translations = getRawI18nAttributeTexts(icon);
  if (translations.some((attribute) => !attribute.startsWith(`i18n-${tooltip.name}`))) {
    return undefined;
  }
  return {
    element: icon,
    attributes: [
      tooltip.sourceSpan.toString().replace(tooltip.name, 'infoTooltip'),
      ...translations.map((attribute) => attribute.replace(`i18n-${tooltip.name}`, 'i18n-infoTooltip'))
    ]
  };
}

function labelHasAsterisk(label: TmplAstElement): boolean {
  const tooltip = labelInfoTooltip(label)?.element;
  const content = getElementInnerSource(label);
  return (tooltip ? content.replace(tooltip.sourceSpan.toString(), '') : content).includes('*');
}

function labelReasons(label: TmplAstElement): string[] {
  const reasons = attributeReasons(label, LABEL_ATTRIBUTES, LABEL_ATTRIBUTES);
  const infoTooltip = labelInfoTooltip(label);
  if (
    !infoTooltip &&
    getDescendantElements(label).some(
      (element) => hasAttributeOrInput(element, 'ngbTooltip') || hasAttributeOrInput(element, 'dfTooltip')
    )
  ) {
    reasons.push(
      'label information tooltip requires one direct information icon with text-only content and no custom behavior'
    );
  }
  if (label.references.length || label.outputs.length) {
    reasons.push('label references or event listeners depend on the native label host');
  }
  if (hasDynamicClassBinding(label)) {
    reasons.push('dynamic label classes need review');
  }
  if (
    label.attributes.some((attribute) => attribute.name.startsWith('aria-')) ||
    label.inputs.some((binding) => binding.name.startsWith('aria-'))
  ) {
    reasons.push('label ARIA attributes need to target the inner native label');
  }
  if (
    getDescendantElements(label).some(
      (element) =>
        element !== infoTooltip?.element &&
        (['input', 'textarea', 'select', 'button', 'a', 'ng-template'].includes(element.name) ||
          element.inputs.length ||
          element.outputs.length ||
          element.references.length)
    )
  ) {
    reasons.push('interactive or bound label content needs review');
  }
  const indicators = mandatoryIndicators(label);
  if (
    indicators.length > 1 ||
    indicators.some((indicator) => !label.children.includes(indicator) || !isSimpleIndicator(indicator))
  ) {
    reasons.push('conditional or customized mandatory indicator needs review');
  }
  if (staticClasses(label, new Set(['col-form-label-sm'])) && staticClasses(label, new Set(['col-form-label-lg']))) {
    reasons.push('conflicting label sizes');
  }
  return reasons;
}

function reviewMigration(element: TmplAstElement, edits: TemplateEdit[]) {
  for (const code of ['input.unsupported-structure', 'input.unsupported-reason']) {
    const resolvedTodo = removeTemplateTodo(element, code);
    if (resolvedTodo) {
      edits.push(resolvedTodo);
    }
  }
  editTemplateTodos(element, [REVIEW_TODO], edits);
}

function textareaContentValue(element: TmplAstElement): string | undefined {
  const values: string[] = [];
  for (const child of element.children) {
    if (child instanceof TmplAstText) {
      values.push(child.value);
    } else if (child instanceof TmplAstBoundText) {
      values.push(
        child.value instanceof ASTWithSource ? (child.value.source ?? unparse(child.value)) : unparse(child.value)
      );
    } else {
      return undefined;
    }
  }
  const value = values.join('').replace(/\r\n?/g, '\n');
  // The source-preserving parser only strips the initial LF, not an initial CRLF.
  return getElementInnerSource(element).startsWith('\r') ? value.slice(1) : value;
}

function textareaTranslationKey(element: TmplAstElement) {
  if (!element.i18n) {
    return undefined;
  }
  const html = new HtmlParser().parse(`${element.startSourceSpan.toString()}</textarea>`, 'textarea.html')
    .rootNodes[0] as HtmlElement;
  return html.attrs.find((attribute) => attribute.name === 'i18n')?.keySpan;
}

function inputComponent(element: TmplAstElement): 'DfInput' | 'DfNumberInput' | 'DfTextArea' | undefined {
  if (element.name === 'textarea') {
    return 'DfTextArea';
  }
  if (hasAttributeOrInput(element, 'dfNumberInput')) {
    return 'DfNumberInput';
  }
  if (hasAttributeOrInput(element, 'dfInput') || findTextAttribute(element, 'type')?.value !== 'number') {
    return 'DfInput';
  }
  if (hasAttributeOrInput(element, 'formField')) {
    return undefined;
  }
  // Native number inputs already use Angular's numeric accessor with classic forms.
  if (['ngModel', 'formControl', 'formControlName'].some((name) => hasAttributeOrInput(element, name))) {
    return 'DfNumberInput';
  }
  const binding = findBoundAttribute(element, 'value');
  const value = binding?.value instanceof ASTWithSource ? binding.value.ast : binding?.value;
  if (value instanceof Interpolation || (value instanceof LiteralPrimitive && typeof value.value === 'string')) {
    return 'DfInput';
  }
  if (
    (value instanceof LiteralPrimitive && (typeof value.value === 'number' || value.value === null)) ||
    (value instanceof Unary && value.expr instanceof LiteralPrimitive && typeof value.expr.value === 'number')
  ) {
    return 'DfNumberInput';
  }
  if (binding) {
    return undefined;
  }
  return findTextAttribute(element, 'value') ? 'DfInput' : 'DfNumberInput';
}

function migrateInput(element: TmplAstElement, edits: TemplateEdit[], grouped = false) {
  const size = legacySize(element, 'form-control');
  const textarea = element.name === 'textarea';
  const component = inputComponent(element)!;
  const attributes = [component.replace(/^Df/, 'df'), ...(size ? [`dfSize="${size}"`] : [])];
  if (textarea) {
    const value = textareaContentValue(element)!;
    if (value) {
      attributes.push(`value="${escapeForDoubleQuotedAttribute(value)}"`);
      const key = textareaTranslationKey(element);
      if (key) {
        edits.push({
          start: element.startSourceSpan.start.offset + key.start.offset,
          end: element.startSourceSpan.start.offset + key.end.offset,
          text: 'i18n-value'
        });
      }
    }
    if (element.endSourceSpan && element.startSourceSpan.end.offset < element.endSourceSpan.start.offset) {
      edits.push({
        start: element.startSourceSpan.end.offset,
        end: element.endSourceSpan.start.offset,
        text: ''
      });
    }
  }
  editStaticClassTokens(element, grouped ? GROUP_INPUT_CLASSES : INPUT_CLASSES, edits);
  insertStartTagAttributes(element, attributes, edits);
  const readonly = findBoundAttribute(element, 'readOnly');
  if (readonly) {
    edits.push({ start: readonly.keySpan.start.offset, end: readonly.keySpan.end.offset, text: 'readonly' });
  }
  reviewMigration(element, edits);
  const nativeReferences = element.references.filter((reference) => !reference.value);
  if (nativeReferences.length) {
    editTemplateTodos(
      element,
      [
        {
          code: 'input.native-reference',
          message:
            `${nativeReferences.map((reference) => `#${reference.name}`).join(', ')} now resolves to ${component} instead of ${textarea ? 'HTMLTextAreaElement' : 'HTMLInputElement'}. ` +
            'Review template and TypeScript consumers: focus() is supported, but native blur(), select(), value access and view queries may need adapting.'
        }
      ],
      edits
    );
  }
}

function migrateLabel(label: TmplAstElement, edits: TemplateEdit[], newField: boolean) {
  editStartTagName(label, 'df-label', edits);
  editEndTagName(label, 'df-label', edits);
  const originalClasses = getStaticClassTokens(label);
  const classes = originalClasses.filter(
    (name) => !LABEL_CLASSES.has(name) || (!newField && COL_FORM_LABEL_CLASSES.has(name))
  );
  const addedClass = originalClasses.includes('form-label') ? (newField ? undefined : 'mb-3') : 'd-inline-block';
  if (addedClass && !classes.includes(addedClass)) {
    classes.push(addedClass);
  }
  const classAttribute = findTextAttribute(label, 'class');
  if (classAttribute) {
    if (classes.length) {
      const span = classAttribute.valueSpan ?? classAttribute.sourceSpan;
      edits.push({
        start: span.start.offset,
        end: span.end.offset,
        text: classAttribute.valueSpan ? classes.join(' ') : `class="${classes.join(' ')}"`
      });
    } else {
      edits.push(removeTextAttribute(classAttribute));
    }
  }
  const size = legacySize(label, 'col-form-label');
  const indicators = mandatoryIndicators(label);
  const infoTooltip = labelInfoTooltip(label);
  insertStartTagAttributes(
    label,
    [
      ...(!classAttribute && classes.length ? [`class="${classes.join(' ')}"`] : []),
      ...(size ? [`size="${size}"`] : []),
      ...(indicators.length ? ['required'] : []),
      ...(infoTooltip?.attributes ?? [])
    ],
    edits
  );
  for (const indicator of indicators) {
    edits.push({ start: indicator.sourceSpan.start.offset, end: indicator.sourceSpan.end.offset, text: '' });
  }
  reviewMigration(label, edits);
  if (infoTooltip) {
    edits.push({
      start: infoTooltip.element.sourceSpan.start.offset,
      end: infoTooltip.element.sourceSpan.end.offset,
      text: ''
    });
    editTemplateTodos(
      label,
      [
        {
          code: 'input.info-aria-label',
          message:
            'Fill the df-label infoAriaLabel input with a meaningful accessible name for the information tooltip icon, and translate it when needed.'
        }
      ],
      edits
    );
  }
  if (classes.some((name) => COL_FORM_LABEL_CLASSES.has(name))) {
    editTemplateTodos(
      label,
      [
        {
          code: 'input.label-layout',
          marker: 'human',
          message:
            'Legacy col-form-label classes were retained to preserve alignment. Change this layout to use df-form-field or explicit grid/spacing, then remove the legacy label classes after checking alignment and sizing.'
        }
      ],
      edits
    );
  }
}

function isLegacyHint(element: TmplAstElement): boolean {
  return HINT_ELEMENTS.has(element.name) && staticClasses(element, new Set(['form-text']));
}

function associatedHints(
  children: TmplAstNode[],
  control: TmplAstElement,
  elements: TemplateElementMatch[]
): TmplAstElement[] {
  const describedBy = findTextAttribute(control, 'aria-describedby')?.value.split(/\s+/).filter(Boolean) ?? [];
  return children.filter((child): child is TmplAstElement => {
    if (!(child instanceof TmplAstElement)) {
      return false;
    }
    const id = findTextAttribute(child, 'id')?.value;
    return (
      isLegacyHint(child) &&
      !!id &&
      describedBy.includes(id) &&
      elements.filter(({ element }) => findTextAttribute(element, 'id')?.value === id).length === 1 &&
      !child.inputs.length &&
      !child.outputs.length &&
      !child.references.length &&
      !getDescendantElements(child).length &&
      attributeReasons(child, NATIVE_ATTRIBUTES, NATIVE_ATTRIBUTES).length === 0
    );
  });
}

function fieldHints(
  parent: TmplAstElement,
  control: TmplAstElement,
  elements: TemplateElementMatch[]
): TmplAstElement[] {
  const hints = associatedHints(parent.children, control, elements);
  const describedBy = findTextAttribute(control, 'aria-describedby')?.value.split(/\s+/).filter(Boolean) ?? [];
  return hints.every(
    (hint, index) => findTextAttribute(hint, 'id')!.value === describedBy[describedBy.length - hints.length + index]
  )
    ? hints
    : [];
}

function migrateHint(hint: TmplAstElement, edits: TemplateEdit[]) {
  editStartTagName(hint, 'df-hint', edits);
  editEndTagName(hint, 'df-hint', edits);
  editStaticClassTokens(hint, new Set(['form-text']), edits);
  reviewMigration(hint, edits);
}

function removeHintDescriptions(control: TmplAstElement, hints: TmplAstElement[], edits: TemplateEdit[]) {
  if (!hints.length) {
    return;
  }
  const description = findTextAttribute(control, 'aria-describedby')!;
  const hintIds = new Set(hints.map((hint) => findTextAttribute(hint, 'id')!.value));
  const remaining = description.value.split(/\s+/).filter((id) => id && !hintIds.has(id));
  if (remaining.length) {
    edits.push({
      start: description.valueSpan!.start.offset,
      end: description.valueSpan!.end.offset,
      text: escapeForDoubleQuotedAttribute(remaining.join(' ')).replace(/'/g, '&#39;')
    });
  } else {
    edits.push(removeTextAttribute(description));
  }
}

function canWrap(
  parent: TmplAstElement,
  label: TmplAstElement,
  input: TmplAstElement,
  hints: TmplAstElement[]
): boolean {
  const children = parent.children.filter((child) => !(child instanceof TmplAstText && child.value.trim() === ''));
  return (
    parent.name === 'div' &&
    children.length === 2 + hints.length &&
    children[0] === label &&
    children[1] === input &&
    children.slice(2).every((child) => child instanceof TmplAstElement && hints.includes(child)) &&
    !parent.references.length &&
    !parent.outputs.length &&
    !hasDynamicClassBinding(parent) &&
    !getStaticClassTokens(parent).some((name) => name === 'row' || name.startsWith('d-') || name.includes('grid')) &&
    attributeReasons(parent, NATIVE_ATTRIBUTES, new Set([...NATIVE_ATTRIBUTES, 'formGroup', 'formGroupName']))
      .length === 0 &&
    (!labelHasAsterisk(label) || mandatoryIndicators(label).length === 1)
  );
}

interface InputGroupPlan {
  element: TmplAstElement;
  input?: TmplAstElement;
  wrappers: TmplAstElement[];
  addons: Array<{
    element: TmplAstElement;
    text: boolean;
    icon: boolean;
    button: boolean;
    side: 'Start' | 'End';
    clear?: { label?: TmplAstElement; wrapper?: TmplAstElement };
  }>;
  size?: FormSize;
  inheritedSize?: FormSize;
  reasons: string[];
}

function isLegacyGroup(element: TmplAstElement): boolean {
  return element.name !== 'df-input-group' && staticClasses(element, new Set(['input-group']));
}

function isIconAddon(element: TmplAstElement): boolean {
  if (['df-icon', ':svg:svg'].includes(element.name)) {
    return true;
  }
  if (!['span', 'div', 'i'].includes(element.name)) {
    return false;
  }
  const children = getSignificantChildren(element.children);
  return (
    children.every(
      (child) =>
        child instanceof TmplAstElement &&
        (staticClasses(child, new Set(['visually-hidden', 'sr-only'])) || isIconAddon(child))
    ) &&
    (getStaticClassTokens(element).some((name) => /^(?:fa(?:-|$)|icon-)/.test(name)) ||
      children.some((child) => child instanceof TmplAstElement && isIconAddon(child)))
  );
}

function hasClearIcon(element: TmplAstElement): boolean {
  return [element, ...getDescendantElements(element)].some((node) =>
    staticClasses(node, new Set(['fa-times', 'fa-xmark', 'icon-clear', 'icon-close']))
  );
}

function planClearButton(
  button: TmplAstElement,
  control: TmplAstElement | undefined
): InputGroupPlan['addons'][number]['clear'] {
  const click = button.outputs.find((output) => output.name === 'click');
  if (
    !control ||
    inputComponent(control) === 'DfNumberInput' ||
    button.name !== 'button' ||
    button.sourceSpan.start.offset < control.sourceSpan.start.offset ||
    !staticClasses(button, new Set(['input-group-text'])) ||
    staticClasses(button, new Set(['btn'])) ||
    !hasClearIcon(button) ||
    !click ||
    click.target ||
    button.outputs.length !== 1 ||
    button.references.length ||
    getRawStartTagAttributeText(button, 'i18n') ||
    button.attributes.some(
      (attribute) => !['class', 'type', 'aria-label', 'i18n-aria-label'].includes(attribute.name)
    ) ||
    button.inputs.some((binding) => binding.name !== 'aria-label')
  ) {
    return undefined;
  }
  const statements = unparse(click.handler)
    .split(';')
    .map((statement) => statement.trim())
    .filter(Boolean);
  const focusCalls = new Set(
    control.references.filter((reference) => !reference.value).map((reference) => `${reference.name}.focus()`)
  );
  if (
    !/^[\w$]+(?:\.[\w$]+)*\.set\((?:''|"")\)$/.test(statements[0] ?? '') ||
    statements.slice(1).some((statement) => statement !== '$event.preventDefault()' && !focusCalls.has(statement)) ||
    (findTextAttribute(button, 'type')?.value !== 'button' && !statements.includes('$event.preventDefault()'))
  ) {
    return undefined;
  }
  const children = getSignificantChildren(button.children);
  const labels = children.filter(
    (child): child is TmplAstElement =>
      child instanceof TmplAstElement && staticClasses(child, new Set(['visually-hidden', 'sr-only']))
  );
  if (
    labels.length > 1 ||
    children.some((child) => !(child instanceof TmplAstElement) || (!labels.includes(child) && !isIconAddon(child))) ||
    getDescendantElements(button).some(
      (child) => child.inputs.length || child.outputs.length || child.references.length
    ) ||
    labels.some(
      (label) =>
        label.attributes.some((attribute) => !['class', 'i18n'].includes(attribute.name)) ||
        !getStaticClassTokens(label).every((name) => ['visually-hidden', 'sr-only'].includes(name)) ||
        !label.children.every((child) => child instanceof TmplAstText)
    )
  ) {
    return undefined;
  }
  return { label: labels[0] };
}

function planInputGroup(match: TemplateElementMatch, elements: TemplateElementMatch[]): InputGroupPlan {
  const { element, ancestors } = match;
  const plan: InputGroupPlan = { element, wrappers: [], addons: [], reasons: [] };
  const reasons = plan.reasons;
  const sizing = inheritedFormSizing([...ancestors, element]);
  plan.inheritedSize = sizing.size;
  reasons.push(...sizing.reasons);
  const controls = getDescendantElements(element).filter(
    (child) => child.name === 'input' || child.name === 'textarea'
  );
  const control = controls[0];
  if (controls.length !== 1 || control.name !== 'input' || !element.children.includes(control)) {
    reasons.push('input group requires exactly one unconditional direct input');
  } else {
    plan.input = control;
    if (isNewInput(control)) {
      if (hasValidationState(control)) {
        reasons.push('grouped control has explicit validation state');
      }
    } else {
      reasons.push(
        ...inputReasons(
          elements.find((candidate) => candidate.element === control)!,
          new Set([element])
        )
      );
    }
  }
  reasons.push(
    ...attributeReasons(element, NATIVE_ATTRIBUTES, new Set([...NATIVE_ATTRIBUTES, 'formGroup', 'formGroupName']))
  );
  if (element.name !== 'div' || element.references.length || hasDynamicClassBinding(element)) {
    reasons.push('input group host, references, or dynamic classes need review');
  }
  if (
    hasValidationState(element) ||
    ancestors.some((ancestor) => hasComplexLayout(ancestor) || hasValidationState(ancestor)) ||
    staticClasses(
      element,
      new Set(['has-validation', 'df-is-empty', 'df-disabled', 'df-readonly', 'df-focused', 'form-floating'])
    )
  ) {
    reasons.push('input group has external validation, layout, or disabled/readonly styling');
  }
  const sizes = new Set(
    [...getStaticClassTokens(element), ...(control ? getStaticClassTokens(control) : [])]
      .filter((name) => ['input-group-sm', 'input-group-lg', 'form-control-sm', 'form-control-lg'].includes(name))
      .map((name) => (name.endsWith('-sm') ? ('sm' as const) : ('lg' as const)))
  );
  if (
    sizes.size > 1 ||
    (control && sizes.size && hasAttributeOrInput(control, 'dfSize')) ||
    (sizing.size && sizes.size && !sizes.has(sizing.size))
  ) {
    reasons.push('input group and control sizes need a consistent mapping');
  }
  plan.size = [...sizes][0];

  function collect(nodes: TmplAstNode[], sourceWrapper?: TmplAstElement) {
    for (const node of getSignificantChildren(nodes)) {
      if (node === plan.input) {
        continue;
      }
      if (node instanceof TmplAstIfBlock || node instanceof TmplAstForLoopBlock || node instanceof TmplAstSwitchBlock) {
        for (const children of getNodeChildCollections(node)) {
          if (getSignificantChildren(children).length > 1) {
            reasons.push('conditional addon branches need a single root for Angular named-slot projection');
          } else {
            collect(children);
          }
        }
        continue;
      }
      if (!(node instanceof TmplAstElement)) {
        reasons.push('input group contains unsupported text, templates, or deferred content');
        continue;
      }
      const wrapper = staticClasses(node, ADDON_WRAPPER_CLASSES);
      if (wrapper) {
        const children = getSignificantChildren(node.children);
        const nodeMatch = elements.find((candidate) => candidate.element === node)!;
        const clear =
          children.length === 1 && children[0] instanceof TmplAstElement && planClearButton(children[0], control);
        const icon =
          children.length === 1 &&
          children[0] instanceof TmplAstElement &&
          staticClasses(children[0], new Set(['input-group-text'])) &&
          isIconAddon(children[0]);
        if (
          node.name !== 'div' ||
          nodeMatch.hasStructuralDirective ||
          node.attributes.some((attribute) => attribute.name !== 'class') ||
          (!icon && getStaticClassTokens(node).some((name) => !ADDON_WRAPPER_CLASSES.has(name))) ||
          node.inputs.some(
            (binding) => !clear || binding.type !== BindingType.Class || binding.name !== 'df-is-empty'
          ) ||
          node.outputs.length ||
          node.references.length ||
          children.length !== 1 ||
          !(children[0] instanceof TmplAstElement)
        ) {
          reasons.push('addon wrapper has behavior, attributes, or multiple children that cannot be discarded');
          continue;
        }
        plan.wrappers.push(node);
        collect(node.children, node);
        continue;
      }
      const text = ['span', 'div', 'i'].includes(node.name) && staticClasses(node, new Set(['input-group-text']));
      const button =
        node.name === 'button' &&
        staticClasses(node, new Set(['input-group-text'])) &&
        !staticClasses(node, new Set(['btn'])) &&
        !hasAttributeOrInput(node, new Set(['dfButton', 'dfIconButton']));
      const dropdown =
        node.name === 'df-dropdown' &&
        element.children.includes(node) &&
        node.references.some(
          (reference) =>
            !reference.value &&
            element.children.some((toggle) => {
              if (!(toggle instanceof TmplAstElement) || toggle.name !== 'button' || !control) {
                return false;
              }
              const binding = findBoundAttribute(toggle, 'dfDropdownToggle');
              const toggleBeforeControl = toggle.sourceSpan.start.offset < control.sourceSpan.start.offset;
              const menuBeforeControl = node.sourceSpan.start.offset < control.sourceSpan.start.offset;
              return (
                !!binding && unparse(binding.value) === reference.name && toggleBeforeControl === menuBeforeControl
              );
            })
        );
      if (!text && !dropdown && node.name !== 'button' && node.name !== 'df-addon-text') {
        reasons.push(`unsupported input-group addon "${node.name}"`);
        continue;
      }
      if (text || button) {
        reasons.push(
          ...attributeReasons(
            node,
            button ? BUTTON_ATTRIBUTES : NATIVE_ATTRIBUTES,
            button ? BUTTON_ATTRIBUTES : NATIVE_ATTRIBUTES
          )
        );
        if (node.references.length || hasDynamicClassBinding(node)) {
          reasons.push('converted addon references or dynamic classes need review');
        }
        if (
          getDescendantElements(node).some((child) =>
            ['input', 'textarea', 'select', 'button', 'a'].includes(child.name)
          )
        ) {
          reasons.push('addon contains nested interactive controls');
        }
        if (
          button &&
          (findBoundAttribute(node, 'type') ||
            !['button', 'submit', 'reset'].includes(findTextAttribute(node, 'type')?.value ?? 'submit'))
        ) {
          reasons.push('addon button type needs review');
        }
      }
      if (hasAttributeOrInput(node, new Set(['dfAddonStart', 'dfAddonEnd', 'ngProjectAs']))) {
        reasons.push('addon already has explicit projection metadata');
      }
      const side = !control || node.sourceSpan.start.offset < control.sourceSpan.start.offset ? 'Start' : 'End';
      const clear = button ? planClearButton(node, control) : undefined;
      if (clear) {
        clear.wrapper = sourceWrapper;
      }
      plan.addons.push({ element: node, text, icon: text && isIconAddon(node), button, side, clear });
    }
  }
  collect(element.children);
  return plan;
}

function migrateInputGroup(plan: InputGroupPlan, edits: TemplateEdit[], imports: StandaloneImportRequirement[]) {
  const { element, size } = plan;
  editStartTagName(element, 'df-input-group', edits);
  editEndTagName(element, 'df-input-group', edits);
  editStaticClassTokens(element, new Set([...GROUP_CLASSES, ...FORM_SIZE_CLASSES]), edits);
  insertStartTagAttributes(element, size ? [`size="${size}"`] : [], edits);
  for (const wrapper of plan.wrappers) {
    if (getStaticClassTokens(wrapper).some((name) => !ADDON_WRAPPER_CLASSES.has(name))) {
      editStaticClassTokens(wrapper, ADDON_WRAPPER_CLASSES, edits);
      continue;
    }
    edits.push({ start: wrapper.startSourceSpan.start.offset, end: wrapper.startSourceSpan.end.offset, text: '' });
    if (wrapper.endSourceSpan) {
      edits.push({ start: wrapper.endSourceSpan.start.offset, end: wrapper.endSourceSpan.end.offset, text: '' });
    }
  }
  imports.push({ moduleName: INPUT_MODULE, symbolName: 'DfInputGroup' });
  for (const addon of plan.addons) {
    if (addon.icon) {
      editStaticClassTokens(addon.element, new Set(['input-group-text']), edits);
      continue;
    }
    if (addon.clear) {
      editStartTagName(addon.element, 'df-input-clear', edits);
      editEndTagName(addon.element, 'df-input-clear', edits);
      editStaticClassTokens(
        addon.element,
        new Set(
          getStaticClassTokens(addon.element).filter(
            (name) => name === 'input-group-text' || /^(?:fa(?:-|$)|fa[brsldt]$|icon-)/.test(name)
          )
        ),
        edits
      );
      const type = findTextAttribute(addon.element, 'type');
      if (type) {
        edits.push(removeTextAttribute(type));
      }
      const ariaLabel = findBoundAttribute(addon.element, 'aria-label');
      if (ariaLabel?.type === BindingType.Attribute) {
        edits.push({
          start: ariaLabel.keySpan.start.offset,
          end: ariaLabel.keySpan.end.offset,
          text: 'aria-label'
        });
      }
      const attributes = addon.clear.wrapper?.inputs.map((binding) => binding.sourceSpan.toString()) ?? [];
      const label = addon.clear.label;
      if (label && !hasAttributeOrInput(addon.element, 'aria-label')) {
        const text = label.children
          .map((child) => (child as TmplAstText).value)
          .join('')
          .trim();
        attributes.push(`aria-label="${escapeForDoubleQuotedAttribute(text)}"`);
        const i18n = getRawStartTagAttributeText(label, 'i18n');
        if (i18n && !getRawStartTagAttributeText(addon.element, 'i18n-aria-label')) {
          attributes.push(i18n.replace(/^i18n/, 'i18n-aria-label'));
        }
      }
      insertStartTagAttributes(addon.element, attributes, edits);
      edits.push({
        start: addon.element.startSourceSpan.end.offset,
        end: addon.element.endSourceSpan!.start.offset,
        text: ''
      });
      editTemplateTodos(
        addon.element,
        [
          {
            code: 'input.clear-review',
            message:
              'df-input-clear already resets and focuses its input and handles empty/disabled/readonly state. ' +
              'Review the retained click handler and visibility binding; remove redundant code only after checking model synchronization and application side effects.'
          }
        ],
        edits
      );
      imports.push({ moduleName: INPUT_MODULE, symbolName: 'DfInputClear' });
      continue;
    }
    const attributes = [`dfAddon${addon.side}`];
    if (addon.text) {
      editStartTagName(addon.element, 'df-addon-text', edits);
      editEndTagName(addon.element, 'df-addon-text', edits);
      editStaticClassTokens(addon.element, new Set(['input-group-text']), edits);
      imports.push({ moduleName: INPUT_MODULE, symbolName: 'DfAddonText' });
    } else if (addon.button) {
      editStaticClassTokens(addon.element, new Set(['input-group-text']), edits);
      attributes.push('dfButton', 'variant="neutral"', 'appearance="outline"');
      const type = findTextAttribute(addon.element, 'type');
      if (type?.value === 'button') {
        edits.push(removeTextAttribute(type));
      } else if (!hasAttributeOrInput(addon.element, 'type')) {
        attributes.push('type="submit"');
      }
      const buttonSize = size ?? plan.inheritedSize;
      if (buttonSize) {
        attributes.push(`size="${buttonSize}"`);
      }
      imports.push({ moduleName: BUTTON_MODULE, symbolName: 'DfButton' });
      if (hasClearIcon(addon.element)) {
        editTemplateTodos(
          addon.element,
          [
            {
              code: 'input.clear-review',
              message:
                'Consider df-input-clear only after preserving this application-specific clear handler, visibility and submit behavior. Do not drop callbacks or other side effects.'
            }
          ],
          edits
        );
      }
    }
    insertStartTagAttributes(addon.element, attributes, edits);
    imports.push({ moduleName: INPUT_MODULE, symbolName: `DfAddon${addon.side}` });
  }
  reviewMigration(element, edits);
}

function migrateTemplate(template: string) {
  const elements = findInputMigrationElements(template);
  const edits: TemplateEdit[] = [];
  const imports: StandaloneImportRequirement[] = [];
  const migratedInputs = new Set<TmplAstElement>();
  const migratedLabels = new Set<TmplAstElement>();
  const migratedHints = new Set<TmplAstElement>();
  const fieldSizes = new Map<TmplAstElement, FormSize | undefined>();
  const groupPlans = elements
    .filter(({ element }) => isLegacyGroup(element))
    .map((match) => planInputGroup(match, elements));
  const groups = new Set(groupPlans.filter((plan) => !plan.reasons.length).map((plan) => plan.element));
  const groupedInputs = new Set(groupPlans.filter((plan) => groups.has(plan.element)).map((plan) => plan.input!));
  for (const plan of groupPlans) {
    if (plan.reasons.length) {
      unsupportedTodos(plan.element, [...new Set(plan.reasons)], edits);
    } else {
      migrateInputGroup(plan, edits, imports);
    }
  }

  for (const match of elements.filter(
    ({ element }) => isLegacyInput(element) || (groupedInputs.has(element) && !isNewInput(element))
  )) {
    if (match.ancestors.some((ancestor) => isLegacyGroup(ancestor) && !groups.has(ancestor))) {
      continue;
    }
    const reasons = inputReasons(match, groups);
    if (reasons.length) {
      unsupportedTodos(match.element, reasons, edits);
      continue;
    }
    migrateInput(match.element, edits, groupedInputs.has(match.element));
    migratedInputs.add(match.element);
    imports.push({
      moduleName: INPUT_MODULE,
      symbolName: inputComponent(match.element)!
    });
  }

  for (const { element: label, ancestors } of elements.filter(({ element }) => isLegacyLabel(element, elements))) {
    const targets = labelTargets(label, elements);
    const reasons = labelReasons(label);
    const sizing = inheritedFormSizing(ancestors);
    reasons.push(...sizing.reasons);
    const explicitSize = legacySize(label, 'col-form-label');
    if (sizing.size && explicitSize && sizing.size !== explicitSize) {
      reasons.push('explicit label size conflicts with inherited form sizing');
    }
    if (
      ancestors.some(
        (ancestor) => (!groups.has(ancestor) && hasComplexLayout(ancestor)) || hasValidationState(ancestor)
      )
    ) {
      reasons.push('surrounding input group, floating label, inherited size, or validation state needs review');
    }
    if (
      ancestors.some((ancestor) => ancestor.name === 'df-form-field') &&
      labelHasAsterisk(label) &&
      mandatoryIndicators(label).length === 0
    ) {
      reasons.push('literal required text could duplicate the parent form field mandatory indicator');
    }
    if (associationKey(label, 'for') === undefined) {
      reasons.push('label requires a non-empty for association');
    } else if (targets.length > 1) {
      reasons.push('duplicate id/for targets need review');
    }
    if (
      targets.length === 1 &&
      ancestors.some(
        (ancestor) => ancestor.name === 'df-form-field' && !getDescendantElements(ancestor).includes(targets[0])
      )
    ) {
      reasons.push('label association targets a control outside its enclosing form field');
    }
    if (
      ancestors.some((ancestor) => ancestor.name === 'df-form-field') &&
      (targets.length !== 1 || (!migratedInputs.has(targets[0]) && !isNewInput(targets[0])))
    ) {
      reasons.push('enclosing form field requires a known migrated control for label state inference');
    }
    if (reasons.length) {
      unsupportedTodos(label, reasons, edits);
      continue;
    }
    migratedLabels.add(label);
    imports.push({ moduleName: FORM_FIELD_MODULE, symbolName: 'DfLabel' });
  }

  for (const { element: input, ancestors } of elements.filter(
    ({ element }) => migratedInputs.has(element) || groups.has(element)
  )) {
    if (ancestors.some((ancestor) => groups.has(ancestor))) {
      continue;
    }
    const parent = ancestors[ancestors.length - 1];
    if (
      !parent ||
      ancestors.some((ancestor) => ancestor.name === 'df-form-field' || ancestor.name === 'df-input-group')
    ) {
      continue;
    }
    const labels = parent.children.filter(
      (child): child is TmplAstElement => child instanceof TmplAstElement && migratedLabels.has(child)
    );
    const control = groupPlans.find((plan) => plan.element === input)?.input ?? input;
    const hints = fieldHints(parent, control, elements);
    if (
      labels.length === 1 &&
      labelTargets(labels[0], elements)[0] === control &&
      canWrap(parent, labels[0], input, hints)
    ) {
      editStartTagName(parent, 'df-form-field', edits);
      editEndTagName(parent, 'df-form-field', edits);
      editStaticClassTokens(parent, new Set(['form-group', ...FORM_SIZE_CLASSES]), edits);
      const size = inheritedFormSizing(ancestors).size;
      fieldSizes.set(parent, size);
      insertStartTagAttributes(parent, size ? [`size="${size}"`] : [], edits);
      imports.push({ moduleName: FORM_FIELD_MODULE, symbolName: 'DfFormField' });
      for (const hint of hints) {
        migrateHint(hint, edits);
        migratedHints.add(hint);
        imports.push({ moduleName: FORM_FIELD_MODULE, symbolName: 'DfHint' });
      }
      removeHintDescriptions(control, hints, edits);
    }
  }

  if (elements.some(({ element }) => isLegacyHint(element) && !migratedHints.has(element))) {
    const roots = new Set(
      parseTemplate(template, 'component-template.html', { preserveWhitespaces: true, preserveLineEndings: true })
        .nodes.filter((node) => node instanceof TmplAstElement)
        .map((node) => node.sourceSpan.start.offset)
    );
    for (const match of elements.filter(({ element }) => migratedInputs.has(element) || isNewInput(element))) {
      const control = match.element;
      const parentGroup = match.ancestors.at(-1);
      const root =
        groupPlans.find((plan) => groups.has(plan.element) && plan.input === control)?.element ??
        (parentGroup?.name === 'df-input-group' ? parentGroup : control);
      const rootMatch = elements.find(({ element }) => element === root)!;
      const parent = rootMatch.ancestors.at(-1);
      const siblings =
        parent?.children ??
        elements.filter(({ element }) => roots.has(element.sourceSpan.start.offset)).map(({ element }) => element);
      const field = rootMatch.ancestors.find((ancestor) => ancestor.name === 'df-form-field');
      if (!siblings.includes(root) || (parent && fieldSizes.has(parent)) || (field && field !== parent)) {
        continue;
      }
      const hints = (
        field ? fieldHints(field, control, elements) : associatedHints(siblings, control, elements)
      ).filter((hint) => !migratedHints.has(hint));
      if (
        field &&
        !getSignificantChildren(field.children).every(
          (child) =>
            child === root ||
            (child instanceof TmplAstElement &&
              (child.name === 'df-label' || migratedLabels.has(child) || hints.includes(child)))
        )
      ) {
        continue;
      }
      for (const hint of hints) {
        migrateHint(hint, edits);
        migratedHints.add(hint);
        imports.push({ moduleName: FORM_FIELD_MODULE, symbolName: 'DfHint' });
      }
      if (field) {
        removeHintDescriptions(control, hints, edits);
      }
    }
  }

  for (const { element: label, ancestors } of elements.filter(({ element }) => migratedLabels.has(element))) {
    migrateLabel(
      label,
      edits,
      ancestors.some((ancestor) => fieldSizes.has(ancestor))
    );
    const control = labelTargets(label, elements)[0];
    const field = [...ancestors]
      .reverse()
      .find((ancestor) => fieldSizes.has(ancestor) || ancestor.name === 'df-form-field');
    const controlRoot = field?.children.find(
      (child) =>
        child === control ||
        (child instanceof TmplAstElement &&
          child.children.includes(control) &&
          (groups.has(child) ||
            (child.name === 'df-input-group' &&
              getSignificantChildren(child.children).every(
                (addon) =>
                  addon === control ||
                  (addon instanceof TmplAstElement &&
                    (['df-addon-text', 'button', 'df-input-clear'].includes(addon.name) || isIconAddon(addon)))
              ))))
    );
    const inferred =
      control &&
      (migratedInputs.has(control) || isNewInput(control)) &&
      field &&
      (fieldSizes.has(field) ||
        (controlRoot &&
          getSignificantChildren(field.children).every(
            (child) =>
              child === label ||
              child === controlRoot ||
              (child instanceof TmplAstElement &&
                (migratedHints.has(child) || ['df-hint', 'df-error'].includes(child.name)))
          )));
    const forBinding = findBoundAttribute(label, 'for');
    if (inferred) {
      for (const attribute of [findTextAttribute(label, 'for'), forBinding, findTextAttribute(label, 'i18n-for')]) {
        if (attribute) {
          edits.push(removeTextAttribute(attribute));
        }
      }
    } else if (forBinding?.type === BindingType.Attribute) {
      edits.push({ start: forBinding.keySpan.start.offset, end: forBinding.keySpan.end.offset, text: 'for' });
    }
  }

  for (const { element, ancestors } of elements) {
    const field = [...ancestors].reverse().find((ancestor) => fieldSizes.has(ancestor));
    const fieldSize = field ? fieldSizes.get(field) : undefined;
    const group = groupPlans.find((plan) => plan.element === element && groups.has(element));
    if (group) {
      if (group.inheritedSize && !group.size && fieldSize !== group.inheritedSize) {
        insertStartTagAttributes(element, `size="${group.inheritedSize}"`, edits);
      }
      continue;
    }
    const input = migratedInputs.has(element);
    if (!input && !migratedLabels.has(element)) {
      continue;
    }
    const size = inheritedFormSizing(ancestors).size;
    if (!size || legacySize(element, input ? 'form-control' : 'col-form-label')) {
      continue;
    }
    const parentGroup = groupPlans.find((plan) => groups.has(plan.element) && plan.input === element);
    if (input && parentGroup && (parentGroup.size ?? parentGroup.inheritedSize) === size) {
      continue;
    }
    const control = !input ? labelTargets(element, elements)[0] : undefined;
    const controlOverridesSize = control && hasAttributeOrInput(control, 'dfSize');
    if (fieldSize === size && !controlOverridesSize) {
      continue;
    }
    insertStartTagAttributes(element, `${input ? 'dfSize' : 'size'}="${size}"`, edits);
  }

  return createTemplateMigrationResult(template, edits, imports);
}

export const inputMigration: ComponentMigrationDefinition = {
  id: 'input',
  countLegacyTemplateUsages: (template) => {
    const elements = findInputMigrationElements(template);
    return elements.filter(
      ({ element }) =>
        isLegacyGroup(element) || isLegacyInput(element) || isLegacyLabel(element, elements) || isLegacyHint(element)
    ).length;
  },
  migrateTemplate,
  migrateStyle: (context) =>
    migrateLegacyStyleSelectors(context, {
      componentId: 'input',
      classes: new Set([
        ...INPUT_CLASSES,
        ...LABEL_CLASSES,
        ...COMPLEX_LAYOUT_CLASSES,
        ...FORM_SIZE_CLASSES,
        ...GROUP_CLASSES,
        ...ADDON_WRAPPER_CLASSES,
        'form-text',
        'input-group-text',
        'mandatory-indicator',
        'df-input-withicon'
      ]),
      elements: new Set(['label'])
    }),
  migrateSourceFile: (context) =>
    editStandaloneComponentImportsForModules(context, [INPUT_MODULE, FORM_FIELD_MODULE, BUTTON_MODULE], {
      code: 'input.indirect-component-imports',
      message:
        'Component imports use an indirect value. Add the required input and form-field imports after verifying its shape.'
    })
};
