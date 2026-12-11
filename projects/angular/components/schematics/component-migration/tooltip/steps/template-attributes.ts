import {
  AST,
  ASTWithSource,
  Binary,
  Interpolation,
  LiteralPrimitive,
  TemplateLiteral,
  TmplAstBoundAttribute,
  TmplAstBoundText,
  TmplAstElement,
  TmplAstText,
  TmplAstTextAttribute,
  Unary
} from '@angular/compiler';
import { mapStaticPlacement } from '../../shared/static-placement';
import {
  findTemplateAttribute,
  getStartTagAttribute,
  getTemplateAttributeValue,
  isBoundTemplateAttribute,
  isTextTemplateAttribute,
  removeStartTagAttribute,
  removeTemplateAttribute,
  renameStartTagAttribute,
  renameTemplateAttribute,
  setTemplateAttributeValue
} from '../../shared/template-attributes';
import { insertStartTagAttributes, TemplateEdit } from '../../shared/template-edits';
import { unparse } from '../../shared/unparser';
import {
  getAutoCloseAttribute,
  getCloseDelayAttribute,
  getContainerAttribute,
  getOpenDelayAttribute,
  getTooltipClassAttribute,
  getTooltipReference,
  getTooltipTruncateAttribute,
  getTriggersAttribute,
  TooltipAttribute,
  TooltipTemplateTodoContext
} from './template-todos';

type TooltipContentAttribute = TmplAstTextAttribute | TmplAstBoundAttribute;

interface TooltipTemplateContext {
  templateReferenceNames: Set<string>;
}

interface TooltipTemplateEditResult {
  migrated: boolean;
  overflow: boolean;
  todos: TooltipTemplateTodoContext;
}

interface TooltipMigrationTarget {
  contentAttribute: string;
  i18nAttribute: string;
  placementAttribute: string;
  sizeAttribute: string;
  animatedAttribute: string;
  disabledSupported: boolean;
}

const DF_TOOLTIP_TARGET: TooltipMigrationTarget = {
  contentAttribute: 'dfTooltip',
  i18nAttribute: 'i18n-dfTooltip',
  placementAttribute: 'dfTooltipPlacement',
  sizeAttribute: 'dfTooltipSize',
  animatedAttribute: 'dfTooltipAnimated',
  disabledSupported: true
};

const DF_OVERFLOW_TOOLTIP_TARGET: TooltipMigrationTarget = {
  contentAttribute: 'dfOverflowTooltip',
  i18nAttribute: 'i18n-dfOverflowTooltip',
  placementAttribute: 'dfOverflowTooltipPlacement',
  sizeAttribute: 'dfOverflowTooltipSize',
  animatedAttribute: 'dfOverflowTooltipAnimated',
  disabledSupported: false
};

function getTooltipContentAttribute(element: TmplAstElement): TooltipContentAttribute | undefined {
  return findTemplateAttribute(element, 'ngbTooltip');
}

function editTooltipI18nAttribute(element: TmplAstElement, edits: TemplateEdit[], target: TooltipMigrationTarget) {
  renameStartTagAttribute(element, 'i18n-ngbTooltip', target.i18nAttribute, edits);
}

function addOverflowMarkerAttribute(element: TmplAstElement, edits: TemplateEdit[]) {
  insertStartTagAttributes(element, ['dfOverflowTooltip'], edits);
}

export function hasTooltipI18nAttribute(element: TmplAstElement): boolean {
  return !!getStartTagAttribute(element, 'i18n-ngbTooltip');
}

function isStringLiteralExpression(value: string): boolean {
  return /^(['"`])[\s\S]*\1$/.test(value);
}

function isTemplateReferenceContent(attribute: TooltipContentAttribute, context: TooltipTemplateContext): boolean {
  if (!isBoundTemplateAttribute(attribute)) {
    return false;
  }

  const value = getTemplateAttributeValue(attribute);
  return !!value && context.templateReferenceNames.has(value);
}

function getStaticTooltipClassSize(attribute: TooltipAttribute | undefined): 'sm' | 'lg' | null {
  if (!attribute || !isTextTemplateAttribute(attribute)) {
    return null;
  }

  const classNames = attribute.value.split(/\s+/).filter(Boolean);
  if (classNames.length !== 1) {
    return null;
  }

  if (classNames[0] === 'tooltip-inner-sm') {
    return 'sm';
  }
  if (classNames[0] === 'tooltip-inner-lg') {
    return 'lg';
  }

  return null;
}

function hasUnsupportedBoundTooltipClass(attribute: TooltipAttribute | undefined): boolean {
  return !!attribute && isBoundTemplateAttribute(attribute);
}

function hasUnsupportedStaticTooltipClass(attribute: TooltipAttribute | undefined): boolean {
  return !!attribute && isTextTemplateAttribute(attribute) && !getStaticTooltipClassSize(attribute);
}

function getStaticTriggers(attribute: TooltipAttribute | undefined): string | null {
  return attribute && isTextTemplateAttribute(attribute) ? attribute.value.trim() : null;
}

function isManualTrigger(attribute: TooltipAttribute | undefined): boolean {
  if (!attribute) {
    return false;
  }

  const triggers = getStaticTriggers(attribute);
  return !!triggers && triggers.includes('manual');
}

function hasCustomTriggers(attribute: TooltipAttribute | undefined): boolean {
  return !!attribute && getStaticTriggers(attribute) !== 'hover focus';
}

function editPlacement(
  element: TmplAstElement,
  edits: TemplateEdit[],
  todos: TooltipTemplateTodoContext,
  target: TooltipMigrationTarget
) {
  const placement = findTemplateAttribute(element, 'placement');
  if (!placement) {
    return;
  }

  if (isTextTemplateAttribute(placement)) {
    const mappedPlacement = mapStaticPlacement(placement.value);
    if (mappedPlacement) {
      renameTemplateAttribute(placement, target.placementAttribute, edits);
      setTemplateAttributeValue(placement, mappedPlacement, edits);
    } else {
      edits.push(removeTemplateAttribute(placement));
    }
    return;
  }

  renameTemplateAttribute(placement, target.placementAttribute, edits);
  todos.dynamicPlacement = true;
}

function editDisableTooltip(
  element: TmplAstElement,
  edits: TemplateEdit[],
  todos: TooltipTemplateTodoContext,
  target: TooltipMigrationTarget
) {
  const disabled = findTemplateAttribute(element, 'disableTooltip');
  if (!disabled) {
    return;
  }

  if (target.disabledSupported) {
    renameTemplateAttribute(disabled, 'dfTooltipDisabled', edits);
  } else {
    todos.overflowDisabled = true;
    edits.push(removeTemplateAttribute(disabled));
  }
}

function editAnimation(element: TmplAstElement, edits: TemplateEdit[], target: TooltipMigrationTarget) {
  const animation = findTemplateAttribute(element, 'animation');
  if (!animation) {
    return;
  }

  renameTemplateAttribute(animation, target.animatedAttribute, edits);
}

function editTooltipClass(
  element: TmplAstElement,
  edits: TemplateEdit[],
  todos: TooltipTemplateTodoContext,
  contentMigrated: boolean,
  target: TooltipMigrationTarget
) {
  const tooltipClass = getTooltipClassAttribute(element);
  const size = getStaticTooltipClassSize(tooltipClass);

  if (size && contentMigrated) {
    edits.push(removeTemplateAttribute(tooltipClass!));
    insertStartTagAttributes(element, [`${target.sizeAttribute}="${size}"`], edits);
    return;
  }

  if (hasUnsupportedBoundTooltipClass(tooltipClass)) {
    todos.customClass = true;
    edits.push(removeTemplateAttribute(tooltipClass!));
  } else if (hasUnsupportedStaticTooltipClass(tooltipClass)) {
    todos.customClass = true;
    edits.push(removeTemplateAttribute(tooltipClass!));
  }
}

function editTooltipTruncate(
  element: TmplAstElement,
  edits: TemplateEdit[],
  todos: TooltipTemplateTodoContext,
  overflow: boolean
) {
  const truncate = getTooltipTruncateAttribute(element);
  if (!truncate) {
    return;
  }

  if (!overflow) {
    todos.truncate = true;
  }
  edits.push(removeTemplateAttribute(truncate));
}

// A tooltip content expression and the element's rendered content are compared as a sequence of
// "parts": static text chunks interleaved with dynamic expressions. This lets us recognize
// equivalent content across different syntaxes, e.g. the interpolated text `{{ a }} - {{ b }}` is
// the same content as the bound expression `a + ' - ' + b`.
type ContentPart = { kind: 'text'; value: string } | { kind: 'expr'; value: string };

function flattenConcatExpression(ast: AST): ContentPart[] {
  if (ast instanceof ASTWithSource) {
    return flattenConcatExpression(ast.ast);
  }
  if (!(ast instanceof Unary) && ast instanceof Binary && ast.operation === '+') {
    // Note: this + operation could be string concatenation or numeric addition
    // The probability of having the same operands with concatenation in one place and addition in the other is low
    // enough that we can process the + as concatenation for the purpose of comparing content equivalence
    return [...flattenConcatExpression(ast.left), ...flattenConcatExpression(ast.right)];
  }
  if (ast instanceof LiteralPrimitive && typeof ast.value === 'string') {
    return [{ kind: 'text', value: ast.value }];
  }
  if (ast instanceof TemplateLiteral) {
    const parts: ContentPart[] = [];
    for (let i = 0; i < ast.elements.length; i++) {
      parts.push({ kind: 'text', value: ast.elements[i].text });
      const expression = i < ast.expressions.length ? ast.expressions[i] : null;
      if (expression !== null) {
        parts.push(...flattenConcatExpression(expression));
      }
    }
    return parts;
  }
  if (ast instanceof Interpolation) {
    const parts: ContentPart[] = [];
    ast.strings.forEach((text, index) => {
      if (text) {
        parts.push({ kind: 'text', value: text });
      }
      const expression = ast.expressions[index];
      if (expression) {
        parts.push(...flattenConcatExpression(expression));
      }
    });
    return parts;
  }

  return [{ kind: 'expr', value: unparse(ast) }];
}

function getContentAttributeParts(attribute: TooltipContentAttribute): ContentPart[] | null {
  if (isTextTemplateAttribute(attribute)) {
    return [{ kind: 'text', value: attribute.value }];
  }
  return flattenConcatExpression(attribute.value);
}

function getElementContentParts(element: TmplAstElement): ContentPart[] | null {
  if (element.children.length === 0) {
    return null;
  }

  const parts: ContentPart[] = [];
  for (const child of element.children) {
    if (child instanceof TmplAstText) {
      parts.push({ kind: 'text', value: child.value });
      continue;
    }

    if (!(child instanceof TmplAstBoundText)) {
      // Nested elements, ICU expansions, etc. can't be safely compared against the attribute value.
      return null;
    }

    parts.push(...flattenConcatExpression(child.value));
  }

  return parts;
}

// Leading/trailing whitespace around content is insignificant (it's how templates are usually
// formatted), and whitespace between dynamic parts is collapsed into a single space.
function normalizeContentParts(parts: ContentPart[]): ContentPart[] {
  return parts
    .reduce((normalized, part) => {
      const last = normalized[normalized.length - 1];
      if (last && last.kind === 'text' && part.kind === 'text') {
        last.value += part.value;
      } else {
        normalized.push(part);
      }
      return normalized;
    }, [] as ContentPart[])
    .map((part, index) => {
      if (part.kind !== 'text') {
        return part;
      }

      let { value } = part;
      if (index === 0) {
        value = value.replace(/^\s+/, '');
      }
      if (index === parts.length - 1) {
        value = value.replace(/\s+$/, '');
      }
      value = value.replace(/\s+/g, ' ');
      return { kind: 'text', value } as const;
    })
    .filter((part) => part.kind !== 'text' || part.value.length > 0);
}

function contentPartsEqual(a: ContentPart[], b: ContentPart[]): boolean {
  return (
    a.length === b.length && a.every((part, index) => part.kind === b[index].kind && part.value === b[index].value)
  );
}

function hasBareI18nAttribute(element: TmplAstElement): boolean {
  const content = element.sourceSpan.start.file.content;
  const start = element.sourceSpan.start.offset;
  const end = element.startSourceSpan?.end.offset ?? content.indexOf('>', start) + 1;
  const startTag = content.slice(start, end);
  return /\si18n(?=\s|=|>|\/)/.test(startTag);
}

function isDuplicatedOverflowContent(element: TmplAstElement, contentAttribute: TooltipContentAttribute): boolean {
  // Only dedupe when both sides agree on translation: either both are marked for i18n (the host's own
  // i18n attribute will keep driving translation) or neither is. Otherwise removing the tooltip content
  // could silently drop or duplicate a translation.
  if (hasBareI18nAttribute(element) !== hasTooltipI18nAttribute(element)) {
    return false;
  }

  const elementParts = getElementContentParts(element);
  const attributeParts = elementParts && getContentAttributeParts(contentAttribute);
  if (!elementParts || !attributeParts) {
    return false;
  }

  return contentPartsEqual(normalizeContentParts(elementParts), normalizeContentParts(attributeParts));
}

function canMigrateTooltipContent(
  contentAttribute: TooltipContentAttribute,
  element: TmplAstElement,
  context: TooltipTemplateContext,
  todos: TooltipTemplateTodoContext
): boolean {
  const tooltipReference = getTooltipReference(element);

  if (isTemplateReferenceContent(contentAttribute, context)) {
    todos.templateContent = true;
    return false;
  }
  if (tooltipReference) {
    todos.templateReference = true;
    return false;
  }

  return true;
}

function editTriggers(
  element: TmplAstElement,
  edits: TemplateEdit[],
  todos: TooltipTemplateTodoContext,
  contentMigrated: boolean
) {
  const triggers = getTriggersAttribute(element);
  if (!triggers) {
    return;
  }

  if (isManualTrigger(triggers)) {
    todos.manualTrigger = true;
  } else if (hasCustomTriggers(triggers)) {
    todos.customTriggers = true;
  }

  if (contentMigrated) {
    edits.push(removeTemplateAttribute(triggers));
  }
}

function editAutoClose(
  element: TmplAstElement,
  edits: TemplateEdit[],
  todos: TooltipTemplateTodoContext,
  contentMigrated: boolean
) {
  const autoClose = getAutoCloseAttribute(element);
  if (!autoClose) {
    return;
  }

  todos.autoClose = true;
  if (contentMigrated) {
    edits.push(removeTemplateAttribute(autoClose));
  }
}

function editOpenCloseDelay(
  element: TmplAstElement,
  edits: TemplateEdit[],
  todos: TooltipTemplateTodoContext,
  contentMigrated: boolean
) {
  const openDelay = getOpenDelayAttribute(element);
  const closeDelay = getCloseDelayAttribute(element);
  if (!openDelay && !closeDelay) {
    return;
  }

  todos.openCloseDelay = true;
  if (contentMigrated) {
    if (openDelay) {
      edits.push(removeTemplateAttribute(openDelay));
    }
    if (closeDelay) {
      edits.push(removeTemplateAttribute(closeDelay));
    }
  }
}

function editContainer(element: TmplAstElement, edits: TemplateEdit[]) {
  const container = getContainerAttribute(element);
  if (!container) {
    return;
  }

  edits.push(removeTemplateAttribute(container));
}

export function editTooltipElement(
  element: TmplAstElement,
  context: TooltipTemplateContext,
  edits: TemplateEdit[]
): TooltipTemplateEditResult {
  const todos: TooltipTemplateTodoContext = {};
  const contentAttribute = getTooltipContentAttribute(element);

  if (!contentAttribute) {
    if (hasTooltipI18nAttribute(element)) {
      removeStartTagAttribute(element, 'i18n-ngbTooltip', edits);
      todos.orphanI18n = true;
    }
    return { migrated: false, overflow: false, todos };
  }

  const contentMigrated = canMigrateTooltipContent(contentAttribute, element, context, todos);
  const truncateAttribute = getTooltipTruncateAttribute(element);
  const overflow = contentMigrated && !!truncateAttribute;
  const target = overflow ? DF_OVERFLOW_TOOLTIP_TARGET : DF_TOOLTIP_TARGET;

  if (contentMigrated) {
    const overflowContentReused = overflow && isDuplicatedOverflowContent(element, contentAttribute);

    if (overflowContentReused) {
      edits.push(removeTemplateAttribute(contentAttribute));
      if (hasTooltipI18nAttribute(element)) {
        removeStartTagAttribute(element, 'i18n-ngbTooltip', edits);
      }
      todos.overflowContentReused = true;
      addOverflowMarkerAttribute(element, edits);
    } else {
      renameTemplateAttribute(contentAttribute, target.contentAttribute, edits);
      editTooltipI18nAttribute(element, edits, target);
      if (
        isBoundTemplateAttribute(contentAttribute) &&
        !(getTemplateAttributeValue(contentAttribute) ?? '').includes('{{')
      ) {
        todos.dynamicContent = !isStringLiteralExpression(getTemplateAttributeValue(contentAttribute) ?? '');
      }
    }

    editPlacement(element, edits, todos, target);
    editDisableTooltip(element, edits, todos, target);
    editAnimation(element, edits, target);
    editContainer(element, edits);
  }

  editTooltipClass(element, edits, todos, contentMigrated, target);
  editTooltipTruncate(element, edits, todos, overflow);
  editTriggers(element, edits, todos, contentMigrated);
  editAutoClose(element, edits, todos, contentMigrated);
  editOpenCloseDelay(element, edits, todos, contentMigrated);

  return { migrated: contentMigrated, overflow, todos };
}
