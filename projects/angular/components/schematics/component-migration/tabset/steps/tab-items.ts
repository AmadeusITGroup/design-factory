import {
  ASTWithSource,
  BindingType,
  Chain,
  TmplAstBoundAttribute,
  TmplAstBoundEvent,
  TmplAstBoundText,
  TmplAstElement,
  TmplAstNode,
  TmplAstReference,
  TmplAstTemplate,
  TmplAstText,
  TmplAstTextAttribute
} from '@angular/compiler';
import { getSignificantChildren } from '../../shared/control-flow';
import { getRawStartTagAttributeText } from '../../shared/legacy-item-attributes';
import { escapeForDoubleQuotedAttribute } from '../../shared/legacy-value-binding';
import {
  getElementInnerSource,
  hasAttributeOrInput,
  replaceElement,
  TemplateEdit,
  visitTemplateNodes
} from '../../shared/template-edits';
import { MigrationTodo } from '../../shared/todo-comments';
import {
  addTodo,
  getBoundValueText,
  getEventHandlerText,
  getI18nAttributeMarkers,
  getLineIndent,
  getSourceText,
  getSpanText,
  getStructuralDirectiveSource,
  quoteSource,
  renameAttributeSource,
  RenderedAttribute,
  renderStartTag,
  TemplateElementInfo
} from './template-source';

export interface TabItemParts {
  info: TemplateElementInfo;
  link: TmplAstElement;
  content?: TmplAstTemplate;
}

export interface TabsetItemContext {
  /** Source of the expression bound to the legacy `activeId`, used to detect redundant link click handlers. */
  activeIdExpression: string | null;
  /** Content retention of the tabset: `null` when it is bound to an expression. */
  keepContent: boolean | null;
  /** TODOs placed once on the tabset host. */
  hostTodos: MigrationTodo[];
}

export interface TabItemResult {
  edits: TemplateEdit[];
  todos: MigrationTodo[];
  usesLabelTemplate: boolean;
}

interface ItemAttributes {
  attributes: RenderedAttribute[];
  hiddenExpression: string | null;
  dropped: string[];
}

const IGNORED_ITEM_ATTRIBUTES = new Set(['ngbNavItem', 'role', 'tabindex']);
const IGNORED_LINK_ATTRIBUTES = new Set([
  'ngbNavLink',
  'href',
  'type',
  'role',
  'tabindex',
  'routerLinkActive',
  'data-text'
]);
const LEGACY_ITEM_CLASSES = new Set(['nav-item', 'nav-link', 'active', 'disabled']);
const INTERACTIVE_ELEMENTS = new Set(['a', 'button', 'input', 'select', 'textarea']);
const CLOSE_PATTERN = /close|remove|delete|dismiss/i;
const INDEX_ID_PATTERN = /^(?:\$index|i|index)(?:\s*[+-]\s*\d+)?$/;
const STRING_LITERAL_PATTERN = /^(['"])([^'"]*)\1$/;

const IDS_TODO_MESSAGE =
  'Tab ids are now strings that also become DOM ids. Use stable string ids, update the bound selected values and TypeScript comparisons, and keep ids and their <id>-panel ids unique on the page.';
export const KEEP_CONTENT_TODO: MigrationTodo = {
  code: 'tabset.keep-content',
  marker: 'human',
  message:
    'destroyOnHide=false was mapped to keepContent. Retained panels are now created when first displayed instead of immediately; verify code that relies on hidden panels being initialized.'
};

export function getTabItemParts(info: TemplateElementInfo): TabItemParts | null {
  let link: TmplAstElement | undefined;
  let content: TmplAstTemplate | undefined;

  if (!info.element.endSourceSpan) {
    return null;
  }

  for (const child of getSignificantChildren(info.element.children)) {
    if (!link && child instanceof TmplAstElement && isLegacyLink(child)) {
      link = child;
    } else if (!content && isLegacyContentTemplate(child)) {
      content = child;
    } else {
      return null;
    }
  }

  return link ? { info, link, content } : null;
}

function isLegacyLink(element: TmplAstElement): boolean {
  return (element.name === 'a' || element.name === 'button') && hasAttributeOrInput(element, 'ngbNavLink');
}

function isLegacyContentTemplate(node: TmplAstNode): node is TmplAstTemplate {
  return (
    node instanceof TmplAstTemplate &&
    node.tagName === 'ng-template' &&
    node.attributes.length === 1 &&
    node.attributes[0].name === 'ngbNavContent' &&
    node.inputs.length === 0 &&
    node.outputs.length === 0 &&
    node.references.length === 0 &&
    node.templateAttrs.length === 0
  );
}

export function hasRouterLink(parts: TabItemParts): boolean {
  return hasAttributeOrInput(parts.link, 'routerLink');
}

const KEYBOARD_EVENT_PATTERN = /^key(?:down|up)\b/;
const PREVENT_DEFAULT_PATTERN = /^\$event\.preventDefault\(\)$/;

function isRedundantLinkHandler(output: TmplAstBoundEvent, context: TabsetItemContext): boolean {
  const isKeyboard = output.name === 'keydown' || output.name === 'keyup';
  if (!isKeyboard && output.name !== 'click') {
    return false;
  }
  const handler = output.handler instanceof ASTWithSource ? output.handler : null;
  if (!handler?.source) {
    return false;
  }
  const source = handler.source;
  const statements = handler.ast instanceof Chain ? handler.ast.expressions : [handler.ast];
  return statements.every((statement) => {
    const text = source.slice(statement.span.start, statement.span.end).trim();
    return isKeyboard ? PREVENT_DEFAULT_PATTERN.test(text) : isActiveIdAssignment(text, context);
  });
}

function isActiveIdAssignment(statement: string, context: TabsetItemContext): boolean {
  if (!context.activeIdExpression) {
    return false;
  }
  const assignee = /^([\w$.]+)\s*=(?!=)/.exec(statement)?.[1];
  return assignee === context.activeIdExpression.trim();
}

function isOverlayDirective(name: string): boolean {
  return /tooltip|popover|dropdown/i.test(name);
}

function getCustomClasses(attribute: TmplAstTextAttribute): string[] {
  return attribute.value.split(/\s+/).filter((token) => token && !LEGACY_ITEM_CLASSES.has(token));
}

function getId(
  attribute: TmplAstTextAttribute | TmplAstBoundAttribute,
  hostTodos: MigrationTodo[]
): RenderedAttribute | null {
  const start = attribute.sourceSpan.start.offset;
  const source = getSourceText(attribute);
  const isStatic = attribute instanceof TmplAstTextAttribute;
  const value = (isStatic ? attribute.value : getBoundValueText(attribute)).trim();
  const literal = isStatic ? null : STRING_LITERAL_PATTERN.exec(value);

  if (!value) {
    return null;
  }
  if (literal) {
    return { start, text: `id="${literal[2]}"` };
  }
  if (isStatic && !/^\d+$/.test(value)) {
    return { start, text: renameAttributeSource(source, 'ngbNavItem', 'id') };
  }

  addTodo(hostTodos, { code: 'tabset.ids', message: IDS_TODO_MESSAGE });
  if (/^\d+$/.test(value)) {
    return { start, text: `id="${value}"` };
  }
  if (INDEX_ID_PATTERN.test(value)) {
    return { start, text: `[id]="'' + (${value})"` };
  }
  return { start, text: renameAttributeSource(source, 'ngbNavItem', 'id') };
}

function getKeepContent(
  start: number,
  destroyOnHide: string,
  isStatic: boolean,
  context: TabsetItemContext
): RenderedAttribute | null {
  const value = destroyOnHide.trim();
  if (value === 'false' || value === 'true' || isStatic) {
    const keepContent = value === 'false';
    if (keepContent === context.keepContent) {
      return null;
    }
    if (keepContent) {
      addTodo(context.hostTodos, KEEP_CONTENT_TODO);
    }
    return { start, text: keepContent ? 'keepContent' : '[keepContent]="false"' };
  }

  addTodo(context.hostTodos, KEEP_CONTENT_TODO);
  return { start, text: `[keepContent]="!(${escapeForDoubleQuotedAttribute(value)})"` };
}

function getItemAttributes(
  parts: TabItemParts,
  routed: boolean,
  context: TabsetItemContext,
  todos: MigrationTodo[]
): ItemAttributes {
  const { element: item } = parts.info;
  const result: ItemAttributes = { attributes: [], hiddenExpression: null, dropped: [] };
  let logicalId: RenderedAttribute | null = null;
  let domId: TmplAstTextAttribute | TmplAstBoundAttribute | null = null;

  addReferences(item.references, result, todos);

  for (const attribute of item.attributes) {
    const start = attribute.sourceSpan.start.offset;
    if (attribute.name === 'ngbNavItem') {
      logicalId = routed ? null : getId(attribute, context.hostTodos);
    } else if (attribute.name === 'domId') {
      domId = attribute;
    } else if (attribute.name === 'disabled') {
      result.attributes.push({ start, text: 'disabled' });
    } else if (attribute.name === 'destroyOnHide') {
      const keepContent = routed ? null : getKeepContent(start, attribute.value, true, context);
      if (keepContent) {
        result.attributes.push(keepContent);
      }
    } else if (attribute.name === 'class') {
      const customClasses = getCustomClasses(attribute);
      if (customClasses.length > 0) {
        result.dropped.push(`class="${customClasses.join(' ')}"`);
      }
    } else if (!IGNORED_ITEM_ATTRIBUTES.has(attribute.name)) {
      result.dropped.push(getSourceText(attribute));
    }
  }

  for (const input of item.inputs) {
    const start = input.sourceSpan.start.offset;
    const value = getBoundValueText(input);
    if (input.name === 'ngbNavItem') {
      logicalId = routed ? null : getId(input, context.hostTodos);
    } else if (input.name === 'domId') {
      domId = input;
    } else if (input.name === 'disabled') {
      result.attributes.push({ start, text: getSourceText(input) });
    } else if (input.name === 'destroyOnHide') {
      const keepContent = routed ? null : getKeepContent(start, value, false, context);
      if (keepContent) {
        result.attributes.push(keepContent);
      }
    } else if (input.name === 'hidden') {
      result.hiddenExpression = value.trim();
    } else if (!(input.type === BindingType.Class && LEGACY_ITEM_CLASSES.has(input.name))) {
      result.dropped.push(getSourceText(input));
    }
  }

  for (const output of item.outputs) {
    addOutputTodo(output, context, result, todos);
  }

  if (logicalId) {
    result.attributes.push(logicalId);
  }
  if (domId) {
    const source = getSourceText(domId);
    if (logicalId) {
      addTodo(context.hostTodos, {
        code: 'tabset.ids',
        message: `${quoteSource(source)} was removed because the tab id is also its DOM id. ${IDS_TODO_MESSAGE}`
      });
    } else {
      result.attributes.push({
        start: domId.sourceSpan.start.offset,
        text: renameAttributeSource(source, 'domId', 'id')
      });
    }
  }

  return result;
}

function addReferences(references: TmplAstReference[], result: ItemAttributes, todos: MigrationTodo[]) {
  for (const reference of references) {
    if (reference.value === 'ngbNavItem') {
      result.attributes.push({ start: reference.sourceSpan.start.offset, text: `#${reference.name}` });
      addTodo(todos, {
        code: 'tabset.programmatic-api',
        message: `Template reference #${reference.name} now points to the new tab. Replace NgbNavItem APIs, for example active with isSelected().`
      });
    } else {
      result.dropped.push(getSourceText(reference));
    }
  }
}

function addOutputTodo(
  output: TmplAstBoundEvent,
  context: TabsetItemContext,
  result: ItemAttributes,
  todos: MigrationTodo[]
) {
  if (isRedundantLinkHandler(output, context)) {
    return;
  }
  if (
    output.name === 'click' ||
    output.name === 'shown' ||
    output.name === 'hidden' ||
    KEYBOARD_EVENT_PATTERN.test(output.name)
  ) {
    addTodo(todos, {
      code: 'tabset.selection-events',
      message: `${quoteSource(getSourceText(output))} was removed. Move this logic to (selectedChange) or [canSelect] on the tabset.`
    });
    return;
  }
  result.dropped.push(getSourceText(output));
}

function getLocalLinkAttributes(
  parts: TabItemParts,
  context: TabsetItemContext,
  itemAttributes: ItemAttributes,
  todos: MigrationTodo[]
): RenderedAttribute[] {
  const { link } = parts;
  const attributes: RenderedAttribute[] = [];
  const overlays: string[] = [];
  const itemIsDisabled = hasAttributeOrInput(parts.info.element, 'disabled');

  for (const attribute of link.attributes) {
    const start = attribute.sourceSpan.start.offset;
    if (IGNORED_LINK_ATTRIBUTES.has(attribute.name)) {
      continue;
    }
    if (attribute.name === 'aria-label') {
      attributes.push({ start, text: getSourceText(attribute) }, ...getI18nAttributeMarkers(link, ['aria-label']));
    } else if (attribute.name === 'aria-describedby') {
      attributes.push({ start, text: getSourceText(attribute) });
    } else if (attribute.name === 'disabled' && !itemIsDisabled) {
      attributes.push({ start, text: 'disabled' });
    } else if (attribute.name === 'class') {
      const customClasses = getCustomClasses(attribute);
      if (customClasses.length > 0) {
        itemAttributes.dropped.push(`class="${customClasses.join(' ')}"`);
      }
    } else if (isOverlayDirective(attribute.name)) {
      overlays.push(getSourceText(attribute));
    } else {
      itemAttributes.dropped.push(getSourceText(attribute));
    }
  }

  for (const input of link.inputs) {
    const start = input.sourceSpan.start.offset;
    const source = getSourceText(input);
    if (isIgnoredLinkInput(input)) {
      continue;
    }
    if (input.name === 'disabled' && !itemIsDisabled) {
      attributes.push({ start, text: source });
    } else if (
      input.type === BindingType.Attribute &&
      (input.name === 'aria-label' || input.name === 'aria-describedby')
    ) {
      attributes.push({ start, text: renameAttributeSource(source, `attr.${input.name}`, input.name) });
    } else if (isOverlayDirective(input.name)) {
      overlays.push(source);
    } else {
      itemAttributes.dropped.push(source);
    }
  }

  for (const output of link.outputs) {
    addOutputTodo(output, context, itemAttributes, todos);
  }
  itemAttributes.dropped.push(...link.references.map(getSourceText));

  if (overlays.length > 0) {
    addTodo(todos, {
      code: 'tabset.interactive-label',
      marker: 'human',
      message: `Tooltip, popover or dropdown directives were removed from the tab link: ${overlays.map(quoteSource).join(', ')}. The new tab renders its own button; redesign this interaction.`
    });
  }

  return attributes;
}

function isIgnoredLinkInput(input: TmplAstBoundAttribute): boolean {
  return (
    input.name === 'routerLinkActive' ||
    (input.type === BindingType.Attribute && input.name === 'data-text') ||
    (input.type === BindingType.Class && LEGACY_ITEM_CLASSES.has(input.name))
  );
}

function getRoutedLinkAttributes(
  parts: TabItemParts,
  context: TabsetItemContext,
  todos: MigrationTodo[]
): RenderedAttribute[] {
  const { link } = parts;
  const attributes: RenderedAttribute[] = [];

  for (const attribute of link.attributes) {
    const start = attribute.sourceSpan.start.offset;
    if (attribute.name === 'class') {
      const customClasses = getCustomClasses(attribute);
      if (customClasses.length > 0) {
        attributes.push({ start, text: `class="${customClasses.join(' ')}"` });
      }
    } else if (!IGNORED_LINK_ATTRIBUTES.has(attribute.name)) {
      attributes.push({ start, text: getSourceText(attribute) });
    }
  }

  for (const input of link.inputs) {
    if (!isIgnoredLinkInput(input)) {
      attributes.push({ start: input.sourceSpan.start.offset, text: getSourceText(input) });
    }
  }

  for (const output of link.outputs) {
    if (output.name === 'isActiveChange') {
      addTodo(todos, {
        code: 'tabset.routed',
        message: `${quoteSource(getSourceText(output))} was removed because dfTabLink applies routerLinkActive itself and does not expose isActiveChange; move this logic to router events.`
      });
    } else if (!isRedundantLinkHandler(output, context)) {
      attributes.push({ start: output.sourceSpan.start.offset, text: getSourceText(output) });
    }
  }

  for (const reference of link.references) {
    attributes.push({ start: reference.sourceSpan.start.offset, text: getSourceText(reference) });
  }
  attributes.push(...getI18nAttributeMarkers(link));

  return attributes;
}

function isCloseControl(element: TmplAstElement): boolean {
  const classes = element.attributes.find((attribute) => attribute.name === 'class')?.value ?? '';
  const ariaLabel = element.attributes.find((attribute) => attribute.name === 'aria-label')?.value ?? '';
  return (
    /close|times|xmark/i.test(classes) ||
    CLOSE_PATTERN.test(ariaLabel) ||
    element.outputs.some((output) => CLOSE_PATTERN.test(getEventHandlerText(output)))
  );
}

function isInteractiveElement(element: TmplAstElement): boolean {
  return (
    INTERACTIVE_ELEMENTS.has(element.name) ||
    element.outputs.length > 0 ||
    [...element.attributes, ...element.inputs].some((attribute) => isOverlayDirective(attribute.name))
  );
}

function addLabelTodos(link: TmplAstElement, todos: MigrationTodo[], routed: boolean) {
  visitTemplateNodes(link.children, (node) => {
    if (!(node instanceof TmplAstElement) || !isInteractiveElement(node)) {
      return;
    }
    if (isCloseControl(node)) {
      addTodo(todos, {
        code: 'tabset.closable',
        message: `The label contains a close control. Remove it and use closable with (closeRequested) on the ${routed ? 'link' : 'tab'}, calling the same close logic.`
      });
    } else {
      addTodo(todos, {
        code: 'tabset.interactive-label',
        marker: 'human',
        message: 'The label contains interactive content, which is not supported inside the new tab. Redesign it.'
      });
    }
  });
}

function renderLabel(parts: TabItemParts): { attribute?: string; template?: string } {
  const { link } = parts;
  const inner = getElementInnerSource(link);
  const trimmed = inner.trim();
  const i18n = getRawStartTagAttributeText(link, 'i18n');
  const children = getSignificantChildren(link.children);

  if (!trimmed) {
    return {};
  }
  if (i18n) {
    return {
      template: `<ng-template dfTabLabel><ng-container ${i18n}>${trimmed}</ng-container></ng-template>`
    };
  }
  const text = children.every((child) => child instanceof TmplAstText) ? trimmed.replace(/\s+/g, ' ') : undefined;
  const textValue = text === undefined ? undefined : quoteAttributeValue(text);
  if (textValue) {
    return { attribute: `label=${textValue}` };
  }

  const interpolation = /^\{\{([\s\S]*)\}\}$/.exec(trimmed)?.[1];
  if (
    children.length === 1 &&
    children[0] instanceof TmplAstBoundText &&
    interpolation &&
    !interpolation.includes('{{')
  ) {
    const expression = quoteAttributeValue(interpolation.trim());
    if (expression) {
      return { attribute: `[label]=${expression}` };
    }
  }

  return { template: `<ng-template dfTabLabel>${inner}</ng-template>` };
}

function quoteAttributeValue(value: string): string | null {
  if (!value.includes('"')) {
    return `"${value}"`;
  }
  return value.includes("'") ? null : `'${value}'`;
}

function addDroppedAttributesTodo(dropped: string[], todos: MigrationTodo[]) {
  if (dropped.length > 0) {
    addTodo(todos, {
      code: 'tabset.tab-attributes',
      marker: 'human',
      message: `Legacy tab attributes were removed: ${dropped.map(quoteSource).join(', ')}. The new tab renders its own button; move test hooks, styles or behavior elsewhere if they are still needed.`
    });
  }
}

/** Wraps the migrated item when it was hidden or carried a structural directive that must stay on a container. */
function getItemWrappers(info: TemplateElementInfo, hiddenExpression: string | null) {
  const structural = getStructuralDirectiveSource(info);
  if (!hiddenExpression) {
    return { structural, before: '', after: '' };
  }

  const indent = getLineIndent(info.element.sourceSpan.start.file.content, info.element.sourceSpan.start.offset);
  const negated = /^!\s*([\w.]+)$/.exec(hiddenExpression)?.[1];
  const inverted = /^[\w.]+$/.test(hiddenExpression) ? `!${hiddenExpression}` : `!(${hiddenExpression})`;
  const condition = `@if (${negated ?? inverted}) {`;
  return structural
    ? {
        structural: null,
        before: `<ng-container ${structural}>\n${indent}${condition}\n${indent}`,
        after: `\n${indent}}\n${indent}</ng-container>`
      }
    : { structural: null, before: `${condition}\n${indent}`, after: `\n${indent}}` };
}

function getStructuralAttribute(info: TemplateElementInfo, structural: string | null): RenderedAttribute[] {
  if (!structural) {
    return [];
  }
  const startTag = info.element.startSourceSpan;
  return [{ start: startTag.start.offset + getSpanText(startTag).indexOf(structural), text: structural }];
}

export function migrateLocalTabItem(parts: TabItemParts, context: TabsetItemContext): TabItemResult {
  const { element: item } = parts.info;
  const todos: MigrationTodo[] = [];
  const edits: TemplateEdit[] = [];
  const itemAttributes = getItemAttributes(parts, false, context, todos);
  const linkAttributes = getLocalLinkAttributes(parts, context, itemAttributes, todos);
  const label = renderLabel(parts);
  const wrappers = getItemWrappers(parts.info, itemAttributes.hiddenExpression);
  const end = item.startSourceSpan.end.offset;

  addLabelTodos(parts.link, todos, false);
  addDroppedAttributesTodo(itemAttributes.dropped, todos);

  const attributes = [
    ...getStructuralAttribute(parts.info, wrappers.structural),
    ...itemAttributes.attributes,
    ...linkAttributes,
    ...(label.attribute ? [{ start: end, text: label.attribute }] : [])
  ];
  edits.push({
    start: item.startSourceSpan.start.offset,
    end,
    text: `${wrappers.before}${renderStartTag('df-tab', attributes)}`
  });
  edits.push(replaceElement(parts.link, label.template ?? ''));

  if (parts.content) {
    const contentAttribute = parts.content.attributes[0];
    edits.push({
      start: contentAttribute.sourceSpan.start.offset,
      end: contentAttribute.sourceSpan.end.offset,
      text: 'dfTabContent'
    });
    if (parts.content.variables.length > 0) {
      addTodo(todos, {
        code: 'tabset.selection-events',
        message: `The content template variable ${parts.content.variables.map(getSourceText).map(quoteSource).join(', ')} is no longer provided. Derive the active state from the bound selected model or a #tab reference with isSelected().`
      });
    }
  }

  edits.push({
    start: item.endSourceSpan!.start.offset,
    end: item.endSourceSpan!.end.offset,
    text: `</df-tab>${wrappers.after}`
  });

  return { edits, todos, usesLabelTemplate: !!label.template };
}

export function migrateRoutedTabItem(parts: TabItemParts, context: TabsetItemContext): TabItemResult {
  const todos: MigrationTodo[] = [];
  const itemAttributes = getItemAttributes(parts, true, context, todos);
  const wrappers = getItemWrappers(parts.info, itemAttributes.hiddenExpression);
  const attributes = [
    ...getStructuralAttribute(parts.info, wrappers.structural),
    ...itemAttributes.attributes,
    ...getRoutedLinkAttributes(parts, context, todos)
  ];

  addLabelTodos(parts.link, todos, true);
  addDroppedAttributesTodo(itemAttributes.dropped, todos);

  const anchor = `${renderStartTag('a dfTabLink', attributes)}${getElementInnerSource(parts.link).trim()}</a>`;
  return {
    edits: [replaceElement(parts.info.element, `${wrappers.before}${anchor}${wrappers.after}`)],
    todos,
    usesLabelTemplate: false
  };
}
